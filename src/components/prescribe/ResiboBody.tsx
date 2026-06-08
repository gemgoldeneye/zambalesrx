// ResiboBody — receipt content rendered inside <ReceiptCard>.
// Three named exports compose the header, body, and footer.

import { Chip, Icon } from '@/components/ui';
import { useFmtDate, useFmtDateLong, useT } from '@/i18n';
import type { GeneratedRx } from '@/mocks/types';

export function ResiboHeader({ rx }: { rx: GeneratedRx }) {
  const t = useT();
  const fmtDateLong = useFmtDateLong();
  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-mark" style={{ width: 38, height: 38 }}>
            <img src="/zambales-seal.png" alt="" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-.005em' }}>
              {t.resibo.brand}
            </div>
            <div className="tiny" style={{ lineHeight: 1.1 }}>
              {t.resibo.network}
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="eyebrow">{t.resibo.number}</div>
          <div
            className="mono"
            style={{ fontSize: 16, fontWeight: 700, color: 'var(--teal-800)' }}
          >
            {rx.rxNumber}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <div className="eyebrow">{t.resibo.patient}</div>
          <div style={{ fontWeight: 700, marginTop: 4 }}>
            {rx.patient.honorific !== '—' ? `${rx.patient.honorific} ` : ''}
            {rx.patient.firstName} {rx.patient.lastName}
          </div>
          <div className="tiny mono" style={{ marginTop: 2 }}>
            PIN {rx.patient.pin}
          </div>
          <div className="tiny" style={{ marginTop: 2 }}>
            {rx.patient.age}/{rx.patient.sex} · {rx.patient.barangay}, {rx.patient.city}
          </div>
        </div>
        <div>
          <div className="eyebrow">{t.resibo.prescribedBy}</div>
          <div style={{ fontWeight: 700, marginTop: 4 }}>
            {rx.doctor.title} {rx.doctor.name}
          </div>
          <div className="tiny mono" style={{ marginTop: 2 }}>
            {rx.doctor.license}
          </div>
          <div className="tiny" style={{ marginTop: 2 }}>
            {rx.doctor.facility} · {fmtDateLong(rx.startDate)}
          </div>
        </div>
      </div>
    </>
  );
}

export function ResiboBody({ rx }: { rx: GeneratedRx }) {
  const t = useT();
  const fmtDate = useFmtDate();
  const totalUnits = rx.items.reduce((s, i) => s + i.tablets, 0);
  return (
    <>
      <div style={{ padding: '18px 30px 8px' }}>
        <div className="eyebrow">{t.resibo.diagnoses}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          {rx.diagnoses.map((dx) => (
            <Chip key={dx.id}>
              <span className="mono">{dx.code}</span>&nbsp;{dx.name}
            </Chip>
          ))}
          {rx.diagnoses.length === 0 && (
            <span className="tiny muted">{t.resibo.noDiagnoses}</span>
          )}
        </div>
      </div>

      <div
        style={{
          padding: '20px 30px 6px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <span
          className="serif"
          style={{ fontSize: 56, lineHeight: 1, color: 'var(--teal-700)' }}
          aria-hidden="true"
        >
          ℞
        </span>
        <div>
          <div className="eyebrow">{t.resibo.medicationsDispensed}</div>
          <div className="tiny" style={{ marginTop: 4 }}>
            {t.resibo.itemSummary(rx.items.length, totalUnits)}
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 30px' }}>
        {rx.items.map((it, i) => {
          const perDayKey = (it.perDay as 1 | 2 | 3 | 4 | 5 | 6) || 1;
          return (
            <div
              key={it.medId}
              style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr auto',
                gap: 14,
                padding: '16px 0',
                borderTop:
                  i > 0 ? '1px solid var(--line-soft)' : '1px dashed var(--line)',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 7,
                  background: 'var(--ink-900)',
                  color: '#fff',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--f-mono)',
                  fontWeight: 700,
                  fontSize: 12,
                }}
              >
                {i + 1}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>
                  {it.med.generic}{' '}
                  <span style={{ fontWeight: 400, color: 'var(--ink-500)' }}>
                    {it.med.dose}
                  </span>
                </div>
                <div className="tiny" style={{ marginTop: 4 }}>
                  <span className="tabular" style={{ color: 'var(--ink-700)' }}>
                    {it.perDay} {it.med.form}
                    {it.perDay > 1 ? 's' : ''} {t.prescribe.dosage.perDayAbbr[perDayKey]} ×{' '}
                    {it.days} days
                  </span>
                  {it.instructions && <span> · {it.instructions}</span>}
                </div>
                <div className="tiny" style={{ marginTop: 6, color: 'var(--sun-700)' }}>
                  <Icon
                    name="bell"
                    size={11}
                    style={{ verticalAlign: '-1px', marginRight: 4 }}
                  />
                  {t.resibo.refillOpens(fmtDate(it.refillDue, { year: true }))}
                </div>
              </div>
              <div style={{ textAlign: 'right', minWidth: 80 }}>
                <div
                  className="serif tabular"
                  style={{ fontSize: 28, color: 'var(--teal-800)', lineHeight: 1 }}
                >
                  {it.tablets}
                </div>
                <div className="tiny">{it.med.form}s</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function ResiboFooter({ rx }: { rx: GeneratedRx }) {
  const t = useT();
  const fmtDateLong = useFmtDateLong();
  const surname = rx.doctor.name.split(' ').slice(-1)[0] ?? '';
  const initial = rx.doctor.name.charAt(0);
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 16,
        flexWrap: 'wrap',
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div className="eyebrow" style={{ marginBottom: 24 }}>
          {t.resibo.signature}
        </div>
        <div
          style={{
            fontFamily: 'var(--f-display)',
            fontStyle: 'italic',
            fontSize: 26,
            color: 'var(--teal-800)',
            borderBottom: '1px solid var(--ink-300)',
            padding: '0 30px 4px 0',
            display: 'inline-block',
            whiteSpace: 'nowrap',
          }}
        >
          {initial}. {surname}
        </div>
        <div className="tiny" style={{ marginTop: 6 }}>
          {rx.doctor.title} {rx.doctor.name}, {t.resibo.physicianSuffix} ·{' '}
          <span className="mono">{rx.doctor.license}</span>
        </div>
      </div>
      <div className="tiny" style={{ textAlign: 'right', color: 'var(--ink-400)' }}>
        {t.resibo.generatedDigitally(fmtDateLong(rx.startDate))}
        <br />
        {t.resibo.validFor}
      </div>
    </div>
  );
}
