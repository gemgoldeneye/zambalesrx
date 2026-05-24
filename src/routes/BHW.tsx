import { useState } from 'react';
import { Avatar, Button, Chip, EmptyState } from '@/components/ui';
import { BarangayGroupCard } from '@/components/lists';
import { REFILL_ALERTS, findPatient, findMed } from '@/mocks/data';
import { useT } from '@/i18n';
import type { Medicine, Patient, RefillAlert } from '@/mocks/types';

type Row = { alert: RefillAlert; p: Patient; m: Medicine };

export default function BHW() {
  const t = useT();
  const allRows: Row[] = REFILL_ALERTS.flatMap((a) => {
    const p = findPatient(a.patientId);
    const m = findMed(a.medId);
    if (!p || !m) return [];
    return [{ alert: a, p, m }];
  }).sort((a, b) => a.alert.diff - b.alert.diff);

  const allBarangays = [...new Set(allRows.map((r) => r.p.barangay))].sort();
  const [barangayFilter, setBarangayFilter] = useState<string>('All');

  const rows =
    barangayFilter === 'All' ? allRows : allRows.filter((r) => r.p.barangay === barangayFilter);

  const grouped = rows.reduce<Record<string, Row[]>>((acc, row) => {
    const key = `${row.p.barangay}, ${row.p.city}`;
    (acc[key] ??= []).push(row);
    return acc;
  }, {});

  const statusLabel = (s: RefillAlert['status']): string =>
    s === 'overdue'
      ? t.bhw.statusLabel.overdue
      : s === 'due'
        ? t.bhw.statusLabel.due
        : t.bhw.statusLabel.soon;

  const statusColor = (s: RefillAlert['status']): string =>
    s === 'overdue' ? 'var(--coral-600)' : s === 'due' ? 'var(--sun-700)' : 'var(--ink-500)';

  const daysText = (diff: number): string =>
    diff < 0 ? t.bhw.daysLate(Math.abs(diff)) : diff === 0 ? t.bhw.today : t.bhw.daysLeft(diff);

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <div className="eyebrow" style={{ color: 'var(--acc-bhw)' }}>
          {t.bhw.eyebrowField}
        </div>
        <h1 className="h2" style={{ margin: '8px 0 0', fontSize: 32 }}>
          {t.bhw.title}
        </h1>
        <div className="tiny" style={{ marginTop: 6 }}>
          {t.bhw.subtitle}
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label={t.bhw.filterAriaLabel}
        className="bhw-filter-strip"
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
      >
        <button
          type="button"
          onClick={() => setBarangayFilter('All')}
          style={{ all: 'unset', cursor: 'pointer' }}
          role="radio"
          aria-checked={barangayFilter === 'All'}
        >
          <Chip
            style={
              barangayFilter === 'All'
                ? { background: 'var(--ink-900)', color: '#fff', borderColor: 'var(--ink-900)' }
                : undefined
            }
          >
            {t.bhw.filterAll}
          </Chip>
        </button>
        {allBarangays.map((b) => (
          <button
            key={b}
            type="button"
            onClick={() => setBarangayFilter(b)}
            style={{ all: 'unset', cursor: 'pointer' }}
            role="radio"
            aria-checked={barangayFilter === b}
          >
            <Chip
              style={
                barangayFilter === b
                  ? {
                      background: 'var(--acc-bhw)',
                      color: '#fff',
                      borderColor: 'var(--acc-bhw)',
                    }
                  : undefined
              }
            >
              {b}
            </Chip>
          </button>
        ))}
      </div>

      {Object.entries(grouped).map(([barangay, list]) => (
        <BarangayGroupCard
          key={barangay}
          barangay={barangay}
          count={list.length}
          action={
            <Button variant="soft" size="sm" icon="qr">
              {t.bhw.scanDuringVisit}
            </Button>
          }
        >
          {list.map(({ alert, p, m }, i) => (
            <div
              key={`${p.id}-${m.id}`}
              className="bhw-resident-row"
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr 1fr auto',
                gap: 16,
                alignItems: 'center',
                padding: '14px 22px',
                borderTop: i > 0 ? '1px solid var(--line-soft)' : undefined,
              }}
            >
              <Avatar emoji={p.photo} size={44} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>
                  {p.honorific !== '—' ? `${p.honorific} ` : ''}
                  {p.firstName} {p.lastName}
                </div>
                <div className="tiny" style={{ marginTop: 2 }}>
                  {p.age}/{p.sex} · <span className="mono">{p.contact}</span>
                </div>
              </div>
              <div className="row-meds">
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                  {m.generic} {m.dose}
                </div>
                <div className="tiny" style={{ marginTop: 2 }}>
                  <span className="tabular">
                    {alert.rx.perDay}× / {alert.rx.days}d
                  </span>
                </div>
              </div>
              <div
                className="row-status"
                role="status"
                aria-label={`${statusLabel(alert.status)} — ${daysText(alert.diff)}`}
                style={{ textAlign: 'right', minWidth: 110 }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    letterSpacing: '.08em',
                    color: statusColor(alert.status),
                  }}
                  aria-hidden="true"
                >
                  {statusLabel(alert.status)}
                </div>
                <div className="tiny tabular" style={{ marginTop: 2 }} aria-hidden="true">
                  {daysText(alert.diff)}
                </div>
              </div>
            </div>
          ))}
        </BarangayGroupCard>
      ))}

      {Object.keys(grouped).length === 0 && (
        <EmptyState
          icon="check"
          iconColor="var(--leaf-700)"
          headline={t.bhw.emptyHeadline}
          description={t.bhw.emptyDescription}
        />
      )}
    </div>
  );
}
