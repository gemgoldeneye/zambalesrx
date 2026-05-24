import { Link, useNavigate, useParams } from 'react-router';
import {
  Avatar,
  Button,
  Card,
  Chip,
  EmptyState,
  Icon,
  StatusPill,
  VitalsStrip,
  buttonClass,
} from '@/components/ui';
import { daysFromNow, findMed, findPatient } from '@/mocks/data';
import { refillStatus } from '@/lib/refill';
import { usePrescribe } from '@/lib/prescribe';
import { useFmtDate, useT } from '@/i18n';

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = useT();
  const fmtDate = useFmtDate();
  const startDraft = usePrescribe((s) => s.startDraft);
  const p = findPatient(id);

  if (!p) {
    return (
      <EmptyState
        icon="user"
        iconColor="var(--ink-500)"
        headline={t.patient.notFound.headline}
        description={
          <span className="mono">{t.patient.notFound.description(id ?? '')}</span>
        }
        action={
          <Link
            to="/home"
            className={buttonClass({ variant: 'primary' })}
            style={{ display: 'inline-flex' }}
          >
            {t.patient.notFound.back}
          </Link>
        }
      />
    );
  }

  const hasContinuable = p.activeRx.some((rx) => daysFromNow(rx.refillDue) <= 7);
  const startKonsulta = (fromLastVisit: boolean) => {
    startDraft(p.id, { fromLastVisit });
    navigate(`/prescribe/${p.id}`);
  };

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <Link
        to="/home"
        className={buttonClass({ variant: 'ghost', size: 'sm' })}
        style={{ alignSelf: 'flex-start', display: 'inline-flex' }}
      >
        <Icon name="arrowLeft" size={14} /> {t.patient.back}
      </Link>

      <Card className="patient-header-card" style={{ display: 'flex', gap: 22, alignItems: 'flex-start' }}>
        <Avatar emoji={p.photo} size={88} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="eyebrow">{t.patient.eyebrow}</div>
          <h1 className="h2" style={{ margin: '6px 0 8px', fontSize: 32 }}>
            {p.honorific !== '—' ? `${p.honorific} ` : ''}
            {p.firstName} <em style={{ fontStyle: 'italic' }}>{p.middleName}</em>{' '}
            {p.lastName}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <Chip dot>{t.patient.chips.ageSex(p.age, p.sex === 'F')}</Chip>
            <Chip variant="muted" icon="location">
              {p.barangay}, {p.city}
            </Chip>
            <Chip variant="muted">
              PhilHealth{' '}
              <span className="mono" style={{ marginLeft: 4 }}>
                {p.philhealth}
              </span>
            </Chip>
            {p.allergies.length > 0 && (
              <Chip variant="danger">
                {t.patient.chips.allergy(p.allergies.join(', '))}
              </Chip>
            )}
          </div>
          <div className="tiny patient-meta-row" style={{ marginTop: 12, display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            <span>
              <b style={{ color: 'var(--ink-700)' }}>{t.patient.fields.pin}</b>{' '}
              <span className="mono">{p.pin}</span>
            </span>
            <span>
              <b style={{ color: 'var(--ink-700)' }}>{t.patient.fields.contact}</b>{' '}
              <span className="mono">{p.contact}</span>
            </span>
            <span>
              <b style={{ color: 'var(--ink-700)' }}>{t.patient.fields.lastVisit}</b>{' '}
              {fmtDate(p.lastVisit, { year: true })}
            </span>
          </div>
        </div>
        <div className="patient-header-actions" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {hasContinuable && (
            <Button variant="soft" icon="sparkle" onClick={() => startKonsulta(true)}>
              {t.patient.actions.continueFromLast}
            </Button>
          )}
          <Button variant="primary" icon="plus" onClick={() => startKonsulta(false)}>
            {t.patient.actions.startKonsulta}
          </Button>
        </div>
      </Card>

      <div>
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          {t.patient.sections.vitalsEyebrow}
        </div>
        <VitalsStrip vitals={p.vitals} />
      </div>

      <div className="stack-md" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: 20 }}>
        <Card>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <h3 className="h3" style={{ fontSize: 16 }}>
              {t.patient.sections.findings}
            </h3>
            <Button variant="ghost" size="sm" icon="edit">
              {t.patient.sections.edit}
            </Button>
          </div>
          <p style={{ margin: 0, lineHeight: 1.65, color: 'var(--ink-700)', fontSize: 14 }}>
            {p.findings}
          </p>
          {p.conditions.length > 0 && (
            <>
              <div className="hr" style={{ margin: '18px 0' }} />
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                {t.patient.sections.conditions}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {p.conditions.map((c) => (
                  <Chip key={c} variant="muted">
                    {c}
                  </Chip>
                ))}
              </div>
            </>
          )}
        </Card>

        <Card>
          <h3 className="h3" style={{ fontSize: 16, marginBottom: 12 }}>
            {t.patient.sections.activeRx}
          </h3>
          {p.activeRx.length === 0 ? (
            <EmptyState
              inline
              icon="pill"
              iconColor="var(--ink-500)"
              headline={t.patient.sections.noActiveRx}
              description={t.patient.sections.noActiveRxHint}
            />
          ) : (
            p.activeRx.map((rx, i) => {
              const m = findMed(rx.medId);
              if (!m) return null;
              const diff = daysFromNow(rx.refillDue);
              return (
                <div
                  key={`${rx.medId}-${i}`}
                  style={{
                    padding: '12px 0',
                    borderTop: i > 0 ? '1px solid var(--line-soft)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {m.generic}{' '}
                        <span className="muted" style={{ fontWeight: 400 }}>
                          {m.dose}
                        </span>
                      </div>
                      <div className="tiny" style={{ marginTop: 3 }}>
                        {t.patient.rxLine(rx.tablets, m.form, rx.perDay, rx.days)}
                      </div>
                    </div>
                    <StatusPill
                      status={refillStatus(rx.refillDue)}
                      days={diff}
                      compact
                    />
                  </div>
                </div>
              );
            })
          )}
        </Card>
      </div>

      <Card flush>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--line-soft)' }}>
          <h3 className="h3" style={{ fontSize: 16 }}>
            {t.patient.sections.history}
          </h3>
        </div>
        {p.history.length === 0 ? (
          <EmptyState
            inline
            icon="receipt"
            iconColor="var(--ink-500)"
            headline={t.patient.sections.noHistory}
            description={t.patient.sections.noHistoryHint}
          />
        ) : (
          p.history.map((h, i) => (
            <div
              key={`${h.date}-${i}`}
              className="patient-history-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '140px 1fr 220px',
                gap: 16,
                padding: '14px 22px',
                borderTop: i > 0 ? '1px solid var(--line-soft)' : 'none',
                alignItems: 'baseline',
              }}
            >
              <div className="mono tabular" style={{ fontSize: 13, color: 'var(--ink-500)' }}>
                {fmtDate(h.date, { year: true })}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{h.dx}</div>
                <div className="tiny" style={{ marginTop: 2 }}>
                  {h.rx}
                </div>
              </div>
              <div className="tiny" style={{ textAlign: 'right' }}>
                {h.doctor}
              </div>
            </div>
          ))
        )}
      </Card>
    </div>
  );
}
