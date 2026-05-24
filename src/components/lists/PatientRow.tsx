// PatientRow — compact list row.
// Used on Home (today's queue, search results), PatientDetail (history list will reuse),
// Facility (queue), BHW (residents).

import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { Avatar, Icon } from '@/components/ui';
import type { Patient } from '@/mocks/types';

export type PatientRowProps = {
  patient: Patient;
  /** Routing destination — defaults to /patient/:id. Pass null for non-link rows. */
  to?: string | null;
  /** Optional right-side slot (status pill, heart, dispense button, etc). */
  right?: ReactNode;
  /** Highlighted "next up" treatment. */
  highlighted?: boolean;
  /** Sub-label under the name — defaults to "PIN ${pin} · ${barangay}". */
  subline?: ReactNode;
  /** Hide the trailing chevron (e.g. on rows that have their own CTA). */
  hideChevron?: boolean;
  className?: string;
  style?: CSSProperties;
};

const formatName = (p: Patient): string =>
  `${p.honorific !== '—' ? `${p.honorific} ` : ''}${p.firstName} ${p.lastName}`;

export function PatientRow({
  patient,
  to,
  right,
  highlighted,
  subline,
  hideChevron,
  className,
  style,
}: PatientRowProps) {
  const inner = (
    <>
      <Avatar emoji={patient.photo} size={42} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink-900)' }}>
          {formatName(patient)}
          <span className="muted" style={{ fontWeight: 400, fontSize: 13, marginLeft: 8 }}>
            · {patient.age}/{patient.sex}
          </span>
        </div>
        <div className="tiny" style={{ marginTop: 2 }}>
          {subline ?? (
            <>
              <span className="mono">PIN {patient.pin}</span>
              <span style={{ color: 'var(--ink-300)', margin: '0 8px' }}>|</span>
              <span>
                {patient.barangay}, {patient.city}
              </span>
            </>
          )}
        </div>
      </div>
      {right}
      {!hideChevron && (
        <Icon name="chevron" size={16} color="var(--ink-400)" label="Open patient" />
      )}
    </>
  );

  const baseStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: 'var(--pad-row) 16px',
    borderRadius: 16,
    width: '100%',
    background: highlighted ? 'var(--teal-50)' : 'transparent',
    border: `1px solid ${highlighted ? 'var(--teal-100)' : 'transparent'}`,
    transition: 'background .15s ease',
    ...style,
  };

  if (to === null) {
    return (
      <div className={className} style={baseStyle}>
        {inner}
      </div>
    );
  }

  const target = to ?? `/patient/${patient.id}`;
  return (
    <Link
      to={target}
      className={`row-link${className ? ` ${className}` : ''}`}
      style={{
        ...baseStyle,
        textDecoration: 'none',
        color: 'inherit',
      }}
      aria-label={`Open ${formatName(patient)}`}
    >
      {inner}
    </Link>
  );
}
