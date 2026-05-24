import { Button, Card, Icon, Input } from '@/components/ui';
import { findMed, TODAY } from '@/mocks/data';
import {
  computeRefillDate,
  tabletsFor,
  usePrescribe,
} from '@/lib/prescribe';
import { useFmtDate, useT } from '@/i18n';

const DAY_PRESETS = [3, 5, 7, 14, 30] as const;
const TODAY_ISO = TODAY.toISOString().slice(0, 10);

export function DosageStep() {
  const t = useT();
  const fmtDate = useFmtDate();
  const items = usePrescribe((s) => s.draft.items);
  const updateItem = usePrescribe((s) => s.updateItem);
  const removeMed = usePrescribe((s) => s.removeMed);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map((it) => {
        const m = findMed(it.medId);
        if (!m) return null;
        const refillDate = computeRefillDate(TODAY_ISO, it.days);
        const tablets = tabletsFor(it.perDay, it.days);
        const perDayKey = (it.perDay as 1 | 2 | 3 | 4 | 5 | 6) || 1;
        return (
          <Card key={it.medId}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>
                  {m.generic}{' '}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    {m.dose}
                  </span>
                </div>
                <div className="tiny" style={{ marginTop: 2 }}>
                  {m.class} · {m.form}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                icon="x"
                onClick={() => removeMed(it.medId)}
              >
                {t.prescribe.dosage.remove}
              </Button>
            </div>

            <div
              className="dosage-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1.2fr',
                gap: 14,
                alignItems: 'start',
              }}
            >
              <div>
                <div
                  className="eyebrow"
                  id={`per-day-label-${it.medId}`}
                  style={{ display: 'block', marginBottom: 6 }}
                >
                  {t.prescribe.dosage.timesPerDay}
                </div>
                <div
                  role="group"
                  aria-labelledby={`per-day-label-${it.medId}`}
                  style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon="x"
                    aria-label={t.prescribe.dosage.decrement}
                    onClick={() =>
                      updateItem(it.medId, { perDay: Math.max(1, it.perDay - 1) })
                    }
                    style={{ width: 32, minWidth: 32, padding: 0 }}
                  />
                  <div
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '8px 0',
                      border: '1px solid var(--line)',
                      borderRadius: 8,
                      fontWeight: 700,
                      fontSize: 18,
                    }}
                    className="tabular"
                    aria-live="polite"
                  >
                    {it.perDay}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon="plus"
                    aria-label={t.prescribe.dosage.increment}
                    onClick={() =>
                      updateItem(it.medId, { perDay: Math.min(6, it.perDay + 1) })
                    }
                    style={{ width: 32, minWidth: 32, padding: 0 }}
                  />
                </div>
                <div className="tiny" style={{ marginTop: 6 }}>
                  {t.prescribe.dosage.perDayLabels[perDayKey]}
                </div>
              </div>

              <div>
                <div
                  className="eyebrow"
                  id={`days-label-${it.medId}`}
                  style={{ display: 'block', marginBottom: 6 }}
                >
                  {t.prescribe.dosage.duration}
                </div>
                <div
                  role="radiogroup"
                  aria-labelledby={`days-label-${it.medId}`}
                  style={{ display: 'flex', gap: 4 }}
                >
                  {DAY_PRESETS.map((d) => {
                    const on = it.days === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => updateItem(it.medId, { days: d })}
                        className="btn btn-ghost btn-sm"
                        style={{
                          flex: 1,
                          padding: 0,
                          background: on ? 'var(--teal-700)' : undefined,
                          color: on ? '#fff' : undefined,
                          borderColor: on ? 'var(--teal-700)' : undefined,
                        }}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
                <div
                  className="tiny"
                  style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <span>or</span>
                  <input
                    type="number"
                    min={1}
                    max={365}
                    value={it.days}
                    onChange={(e) =>
                      updateItem(it.medId, {
                        days: Math.max(1, parseInt(e.target.value, 10) || 1),
                      })
                    }
                    aria-label={t.prescribe.dosage.duration}
                    className="field-input tabular"
                    style={{
                      width: 72,
                      height: 32,
                      padding: '0 10px',
                      borderRadius: 8,
                      fontSize: 13,
                      fontFamily: 'var(--f-mono)',
                    }}
                  />
                  <span>{t.prescribe.dosage.daysCustom}</span>
                </div>
              </div>

              <div
                style={{
                  background: 'var(--surface-2)',
                  borderRadius: 10,
                  padding: '10px 14px',
                }}
              >
                <div className="eyebrow" style={{ marginBottom: 4 }}>
                  {t.prescribe.dosage.govSupply}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 6,
                    flexWrap: 'nowrap',
                  }}
                >
                  <span
                    className="serif tabular"
                    style={{
                      fontSize: 32,
                      color: 'var(--teal-800)',
                      lineHeight: 1,
                    }}
                  >
                    {tablets}
                  </span>
                  <span className="tiny" style={{ whiteSpace: 'nowrap' }}>
                    {m.form}s
                  </span>
                </div>
                <div className="hr" style={{ margin: '8px 0' }} />
                <div className="tiny" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="bell" size={11} color="var(--sun-700)" />
                  <span>
                    {t.prescribe.dosage.refillAutoFlag}:{' '}
                    <b style={{ color: 'var(--ink-900)', fontWeight: 700 }}>
                      {fmtDate(refillDate, { year: true })}
                    </b>
                  </span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <Input
                label={t.prescribe.dosage.sigLabel}
                value={it.instructions}
                onChange={(e) => updateItem(it.medId, { instructions: e.target.value })}
                placeholder={t.prescribe.dosage.sigPlaceholder}
              />
            </div>
          </Card>
        );
      })}
    </div>
  );
}
