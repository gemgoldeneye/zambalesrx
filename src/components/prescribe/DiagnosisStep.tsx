import { Icon } from '@/components/ui';
import { DIAGNOSES } from '@/mocks/data';
import { usePrescribe } from '@/lib/prescribe';
import { useT } from '@/i18n';

export function DiagnosisStep() {
  const t = useT();
  const selected = usePrescribe((s) => s.draft.diagnoses);
  const toggleDx = usePrescribe((s) => s.toggleDx);

  return (
    <div
      role="group"
      aria-label={t.prescribe.diagnosis.ariaLabel}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 10,
      }}
    >
      {DIAGNOSES.map((dx) => {
        const on = selected.includes(dx.id);
        return (
          <button
            key={dx.id}
            type="button"
            role="checkbox"
            aria-checked={on}
            onClick={() => toggleDx(dx.id)}
            style={{
              all: 'unset',
              cursor: 'pointer',
              padding: '14px 16px',
              borderRadius: 12,
              border: on ? '1.5px solid var(--teal-700)' : '1px solid var(--line)',
              background: on ? 'var(--teal-50)' : 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              transition: 'all .15s ease',
              boxShadow: on ? 'var(--sh-2)' : 'var(--sh-1)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                className="mono tiny"
                style={{ color: on ? 'var(--teal-800)' : 'var(--ink-400)' }}
              >
                {dx.code}
              </span>
              {on && <Icon name="check" size={14} color="var(--teal-700)" />}
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink-900)' }}>
              {dx.name}
            </div>
            <div
              className="tiny"
              style={{ color: on ? 'var(--teal-700)' : 'var(--ink-500)' }}
            >
              {dx.category}
            </div>
          </button>
        );
      })}
    </div>
  );
}
