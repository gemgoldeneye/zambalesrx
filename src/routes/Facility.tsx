import { useState } from 'react';
import { Avatar, Button, Card, Chip, EmptyState, StatusPill } from '@/components/ui';
import { QRScanModal } from '@/components/prescribe';
import { REFILL_ALERTS, findPatient, findMed } from '@/mocks/data';
import { useT } from '@/i18n';
import type { RefillStatus } from '@/mocks/types';

type FilterKey = 'all' | RefillStatus;

export default function Facility() {
  const t = useT();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [dispensed, setDispensed] = useState<Set<string>>(new Set());
  const [scanning, setScanning] = useState(false);

  const sorted = [...REFILL_ALERTS].sort((a, b) => a.diff - b.diff);
  const counts: Record<RefillStatus, number> = {
    overdue: sorted.filter((q) => q.status === 'overdue').length,
    due: sorted.filter((q) => q.status === 'due').length,
    soon: sorted.filter((q) => q.status === 'soon').length,
    ok: sorted.filter((q) => q.status === 'ok').length,
  };
  const filtered = filter === 'all' ? sorted : sorted.filter((q) => q.status === filter);

  const dispense = (key: string) => {
    setDispensed((s) => new Set(s).add(key));
  };

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div style={{ flex: '1 1 360px', minWidth: 0 }}>
          <div className="eyebrow" style={{ color: 'var(--acc-pharm)' }}>
            {t.facility.eyebrowFacility}
          </div>
          <h1 className="h2" style={{ margin: '8px 0 0', fontSize: 32 }}>
            {t.facility.title}
          </h1>
          <div className="tiny" style={{ marginTop: 6 }}>
            {t.facility.subtitle(sorted.length)}
          </div>
        </div>
        <Button variant="soft" icon="qr" onClick={() => setScanning(true)}>
          {t.facility.scanCta}
        </Button>
      </div>

      <QRScanModal open={scanning} onClose={() => setScanning(false)} />

      <Card flush>
        <div
          className="facility-filter-row"
          style={{
            padding: '12px 18px',
            borderBottom: '1px solid var(--line-soft)',
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <div
            role="radiogroup"
            aria-label={t.facility.filterAriaLabel}
            style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              style={{ all: 'unset', cursor: 'pointer' }}
              role="radio"
              aria-checked={filter === 'all'}
            >
              <Chip
                style={
                  filter === 'all'
                    ? { background: 'var(--ink-900)', color: '#fff', borderColor: 'var(--ink-900)' }
                    : undefined
                }
              >
                {t.facility.filterAll(sorted.length)}
              </Chip>
            </button>
            <button
              type="button"
              onClick={() => setFilter('overdue')}
              style={{ all: 'unset', cursor: 'pointer' }}
              role="radio"
              aria-checked={filter === 'overdue'}
            >
              <Chip variant="danger">{t.facility.filterOverdue(counts.overdue)}</Chip>
            </button>
            <button
              type="button"
              onClick={() => setFilter('due')}
              style={{ all: 'unset', cursor: 'pointer' }}
              role="radio"
              aria-checked={filter === 'due'}
            >
              <Chip variant="warn">{t.facility.filterDue(counts.due)}</Chip>
            </button>
            <button
              type="button"
              onClick={() => setFilter('soon')}
              style={{ all: 'unset', cursor: 'pointer' }}
              role="radio"
              aria-checked={filter === 'soon'}
            >
              <Chip variant="muted">{t.facility.filterSoon(counts.soon)}</Chip>
            </button>
          </div>
          <div style={{ flex: 1 }} />
          <div className="tiny">{t.facility.sortNote}</div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            inline
            icon="check"
            iconColor="var(--leaf-700)"
            headline={t.facility.emptyHeadline}
            description={t.facility.emptyDescription}
          />
        ) : (
          filtered.map((a, i) => {
            const p = findPatient(a.patientId);
            const m = findMed(a.medId);
            if (!p || !m) return null;
            const key = `${a.patientId}-${a.medId}`;
            const done = dispensed.has(key);

            return (
              <div
                key={key}
                className="facility-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr 1fr auto auto',
                  gap: 16,
                  alignItems: 'center',
                  padding: '16px 22px',
                  borderTop: i > 0 ? '1px solid var(--line-soft)' : 'none',
                  opacity: done ? 0.55 : 1,
                  background: done ? 'var(--surface-2)' : 'transparent',
                  transition: 'all .25s ease',
                }}
              >
                <Avatar emoji={p.photo} size={44} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {p.firstName} {p.lastName}
                    <span className="muted" style={{ fontWeight: 400, marginLeft: 8, fontSize: 13 }}>
                      · {p.age}/{p.sex}
                    </span>
                  </div>
                  <div className="tiny mono" style={{ marginTop: 2 }}>
                    PIN {p.pin} · {p.barangay}, {p.city}
                  </div>
                </div>
                <div className="row-meds">
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {m.generic} {m.dose}
                  </div>
                  <div className="tiny" style={{ marginTop: 2 }}>
                    <span className="tabular">
                      {a.rx.tablets} {t.facility.rowFormSuffix(m.form)}
                    </span>{' '}
                    · <span className="tabular">{a.rx.perDay}{t.facility.rowPerDaySuffix}</span> ·{' '}
                    <span className="tabular">{a.rx.days}{t.facility.rowDaysSuffix}</span>
                  </div>
                </div>
                <div className="row-status">
                  <StatusPill status={a.status} days={a.diff} />
                </div>
                <div className="row-action">
                  {done ? (
                    <span className="chip-slide-in" style={{ display: 'inline-flex' }}>
                      <Chip variant="ok" icon="check">
                        {t.facility.dispensed}
                      </Chip>
                    </span>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      iconRight="arrowRight"
                      onClick={() => dispense(key)}
                    >
                      {t.facility.dispense}
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </Card>
    </div>
  );
}
