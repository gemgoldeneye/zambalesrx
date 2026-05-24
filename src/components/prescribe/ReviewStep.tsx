import { Card, Chip } from '@/components/ui';
import { findDoc, findDx, findMed, findPatient, TODAY } from '@/mocks/data';
import { computeRefillDate, tabletsFor, usePrescribe } from '@/lib/prescribe';
import { useSession } from '@/lib/store';
import { useFmtDate, useT } from '@/i18n';

const TODAY_ISO = TODAY.toISOString().slice(0, 10);

export function ReviewStep() {
  const t = useT();
  const fmtDate = useFmtDate();
  const draft = usePrescribe((s) => s.draft);
  const doctorId = useSession((s) => s.doctorId);
  const p = findPatient(draft.patientId);
  const doc = findDoc(doctorId);

  if (!p || !doc) {
    return (
      <Card>
        <div className="muted">{t.prescribe.review.noMedications}</div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="eyebrow">{t.prescribe.review.title}</div>

      <div style={{ marginTop: 14, paddingBottom: 14, borderBottom: '1px dashed var(--line)' }}>
        <div className="eyebrow" style={{ marginBottom: 6 }}>
          {t.prescribe.review.diagnoses}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {draft.diagnoses.map((dxId) => {
            const dx = findDx(dxId);
            if (!dx) return null;
            return (
              <Chip key={dx.id}>
                <span className="mono">{dx.code}</span>&nbsp;{dx.name}
              </Chip>
            );
          })}
          {draft.diagnoses.length === 0 && (
            <span className="tiny muted">{t.prescribe.review.noDiagnoses}</span>
          )}
        </div>
      </div>

      <div style={{ paddingTop: 14 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          {t.prescribe.review.medications}
        </div>
        {draft.items.map((it, i) => {
          const m = findMed(it.medId);
          if (!m) return null;
          const refillDate = computeRefillDate(TODAY_ISO, it.days);
          const tablets = tabletsFor(it.perDay, it.days);
          const perDayKey = (it.perDay as 1 | 2 | 3 | 4 | 5 | 6) || 1;
          return (
            <div
              key={it.medId}
              style={{
                display: 'grid',
                gridTemplateColumns: '32px 1fr auto',
                gap: 14,
                padding: '12px 0',
                borderTop: i > 0 ? '1px solid var(--line-soft)' : 'none',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: 'var(--teal-50)',
                  color: 'var(--teal-800)',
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
                <div style={{ fontWeight: 700, fontSize: 15 }}>
                  {m.generic}{' '}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    {m.dose}
                  </span>{' '}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    · {m.form}
                  </span>
                </div>
                <div className="tiny" style={{ marginTop: 4 }}>
                  <span className="tabular">
                    {t.prescribe.review.sig}: {it.perDay} {m.form}
                    {it.perDay > 1 ? 's' : ''} {t.prescribe.dosage.perDayAbbr[perDayKey]} ×{' '}
                    {it.days} days
                  </span>
                  {it.instructions && <span> · {it.instructions}</span>}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  className="serif tabular"
                  style={{ fontSize: 22, color: 'var(--teal-800)', lineHeight: 1 }}
                >
                  {tablets}
                </div>
                <div className="tiny">
                  {t.prescribe.review.refill} {fmtDate(refillDate)}
                </div>
              </div>
            </div>
          );
        })}
        {draft.items.length === 0 && (
          <div className="tiny muted">{t.prescribe.review.noMedications}</div>
        )}
      </div>

      <div className="hr" style={{ margin: '16px 0' }} />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
          flexWrap: 'wrap',
        }}
      >
        <div className="tiny">
          {t.prescribe.review.prescribedBy}{' '}
          <b style={{ color: 'var(--ink-900)' }}>
            {doc.title} {doc.name}
          </b>
          <br />
          <span className="mono">{doc.license}</span> · {doc.facility}
        </div>
        <div className="tiny" style={{ textAlign: 'right' }}>
          {t.prescribe.review.patient}
          <br />
          <b style={{ color: 'var(--ink-900)' }}>
            {p.firstName} {p.lastName}
          </b>{' '}
          · <span className="mono">PIN {p.pin}</span>
        </div>
      </div>
    </Card>
  );
}
