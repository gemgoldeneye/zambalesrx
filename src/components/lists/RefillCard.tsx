// RefillCard — single refill alert row.
// Traffic-light left bar + status pill + countdown. Used on Home, Facility, BHW.

import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { Avatar, StatusPill } from '@/components/ui';
import type { Medicine, Patient, RefillAlert } from '@/mocks/types';

const STATUS_COLOR: Record<RefillAlert['status'], string> = {
  overdue: 'var(--coral-600)',
  due: 'var(--sun-700)',
  soon: 'var(--ink-500)',
  ok: 'var(--leaf-700)',
};

export type RefillCardProps = {
  alert: RefillAlert;
  patient: Patient;
  medicine: Medicine;
  /** Where to navigate when the row is clicked. Defaults to the patient detail page. */
  to?: string;
  /** Right slot — typically a `<Button>` (Dispense) or status pill (read-only). */
  right?: ReactNode;
  /** Hide the per-row left accent bar — useful inside cards that already have one. */
  hideBar?: boolean;
  /** Density override — denser for the Home sidebar, looser for Facility queue. */
  dense?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function RefillCard({
  alert,
  patient,
  medicine,
  to,
  right,
  hideBar,
  dense,
  className,
  style,
}: RefillCardProps) {
  const target = to ?? `/patient/${patient.id}`;
  const fg = STATUS_COLOR[alert.status];

  const inner = (
    <>
      {!hideBar && (
        <div
          aria-hidden="true"
          className={alert.status === 'overdue' ? 'pulse' : undefined}
          style={{
            width: 4,
            alignSelf: 'stretch',
            borderRadius: 2,
            background: fg,
            flexShrink: 0,
          }}
        />
      )}
      <Avatar emoji={patient.photo} size={dense ? 36 : 44} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: dense ? 13.5 : 14 }}>
          {patient.firstName} {patient.lastName}
          {!dense && (
            <span className="muted" style={{ fontWeight: 400, marginLeft: 8, fontSize: 13 }}>
              · {patient.age}/{patient.sex}
            </span>
          )}
        </div>
        <div className="tiny" style={{ marginTop: 2 }}>
          {medicine.generic} {medicine.dose} · {patient.barangay}
        </div>
      </div>
      {right ?? <StatusPill status={alert.status} days={alert.diff} />}
    </>
  );

  const baseStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: dense ? '10px 12px' : '14px 18px',
    borderRadius: 12,
    textDecoration: 'none',
    color: 'inherit',
    transition: 'background .15s ease',
    ...style,
  };

  return (
    <Link
      to={target}
      className={`row-link${className ? ` ${className}` : ''}`}
      style={baseStyle}
      aria-label={`${patient.firstName} ${patient.lastName} — ${medicine.generic} refill ${alert.status}`}
    >
      {inner}
    </Link>
  );
}
