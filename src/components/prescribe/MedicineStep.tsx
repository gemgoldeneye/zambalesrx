import { useMemo, useState } from 'react';
import { Button, Chip, EmptyState, Icon } from '@/components/ui';
import { DIAGNOSES, MEDICINES, findDx } from '@/mocks/data';
import { usePrescribe } from '@/lib/prescribe';
import { useT } from '@/i18n';

export function MedicineStep() {
  const t = useT();
  const diagnoses = usePrescribe((s) => s.draft.diagnoses);
  const items = usePrescribe((s) => s.draft.items);
  const addMed = usePrescribe((s) => s.addMed);
  const removeMed = usePrescribe((s) => s.removeMed);

  const [showAll, setShowAll] = useState(false);

  const suggestedIds = useMemo(() => {
    const ids = new Set<string>();
    diagnoses.forEach((dxId) => {
      const dx = findDx(dxId);
      dx?.meds.forEach((m) => ids.add(m));
    });
    return ids;
  }, [diagnoses]);

  const hasSuggestions = suggestedIds.size > 0;
  const visible = showAll || !hasSuggestions
    ? MEDICINES
    : MEDICINES.filter((m) => suggestedIds.has(m.id));

  const stockChip = (stock: number) => {
    if (stock === 0) return { variant: 'danger' as const, label: t.prescribe.medicine.stock.oos };
    if (stock < 100) return { variant: 'warn' as const, label: t.prescribe.medicine.stock.low(stock) };
    return { variant: 'ok' as const, label: t.prescribe.medicine.stock.ok(stock) };
  };

  const headingLabel =
    !hasSuggestions || showAll
      ? t.prescribe.medicine.allEssentials
      : t.prescribe.medicine.suggestedFor(
          diagnoses
            .map((id) => DIAGNOSES.find((d) => d.id === id)?.name.split(',')[0])
            .filter(Boolean)
            .join(' + '),
        );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div className="eyebrow">{headingLabel}</div>
        {hasSuggestions && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll((s) => !s)}
          >
            {showAll ? t.prescribe.medicine.showSuggested : t.prescribe.medicine.showAll}
          </Button>
        )}
      </div>
      {visible.length === 0 ? (
        <EmptyState
          inline
          icon="pill"
          headline={t.prescribe.medicine.empty.headline}
          description={t.prescribe.medicine.empty.description}
          action={
            <Button variant="soft" onClick={() => setShowAll(true)}>
              {t.prescribe.medicine.empty.cta}
            </Button>
          }
        />
      ) : (
        <div
          role="group"
          aria-label={t.prescribe.medicine.ariaLabel}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 10,
          }}
        >
          {visible.map((m) => {
            const selected = items.some((i) => i.medId === m.id);
            const oos = m.stock === 0;
            const disabled = oos && !selected;
            const chip = stockChip(m.stock);
            return (
              <button
                key={m.id}
                type="button"
                role="checkbox"
                aria-checked={selected}
                aria-disabled={disabled || undefined}
                disabled={disabled}
                onClick={() => (selected ? removeMed(m.id) : addMed(m.id))}
                style={{
                  all: 'unset',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  padding: 14,
                  borderRadius: 12,
                  border: selected ? '1.5px solid var(--teal-700)' : '1px solid var(--line)',
                  background: disabled
                    ? 'var(--surface-2)'
                    : selected
                      ? 'var(--teal-50)'
                      : 'var(--surface)',
                  opacity: disabled ? 0.55 : 1,
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                  transition: 'all .15s ease',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 9,
                    background: selected ? 'var(--teal-700)' : 'var(--surface-2)',
                    color: selected ? '#fff' : 'var(--ink-500)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name="pill" size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {m.generic}{' '}
                    <span className="muted" style={{ fontWeight: 400 }}>
                      {m.dose}
                    </span>
                  </div>
                  <div className="tiny" style={{ marginTop: 2 }}>
                    {m.class} · {m.form}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      flexWrap: 'wrap',
                    }}
                  >
                    <Chip
                      variant={chip.variant}
                      style={{ height: 20, fontSize: 10, padding: '0 8px' }}
                    >
                      {chip.label}
                    </Chip>
                    <Chip
                      variant="muted"
                      style={{ height: 20, fontSize: 10, padding: '0 8px' }}
                    >
                      {t.prescribe.medicine.govSupplied}
                    </Chip>
                  </div>
                </div>
                {selected && <Icon name="check" size={16} color="var(--teal-700)" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
