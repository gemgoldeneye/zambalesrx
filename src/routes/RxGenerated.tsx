import { Link, useNavigate } from 'react-router';
import { Button, Card, EmptyState, Icon, QRCode, buttonClass } from '@/components/ui';
import { ReceiptCard } from '@/components/lists';
import { ResiboBody, ResiboFooter, ResiboHeader } from '@/components/prescribe/ResiboBody';
import { usePrescribe } from '@/lib/prescribe';
import { useT } from '@/i18n';

export default function RxGenerated() {
  const rx = usePrescribe((s) => s.generated);
  const navigate = useNavigate();
  const t = useT();

  if (!rx) {
    return (
      <EmptyState
        icon="receipt"
        headline={t.resibo.notGenerated.headline}
        description={t.resibo.notGenerated.description}
        action={
          <Button variant="primary" onClick={() => navigate('/home')}>
            {t.resibo.notGenerated.cta}
          </Button>
        }
      />
    );
  }

  const qrPayload = JSON.stringify({
    rxNumber: rx.rxNumber,
    patientPin: rx.patient.pin,
    date: rx.startDate,
  });
  const fullName = `${rx.patient.firstName} ${rx.patient.lastName}`;

  return (
    <div
      className="in rx-layout"
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 360px',
        gap: 28,
        alignItems: 'flex-start',
      }}
    >
      <h1 className="sr-only">{t.resibo.srHeading(rx.rxNumber, fullName)}</h1>
      <ReceiptCard
        header={<ResiboHeader rx={rx} />}
        footer={<ResiboFooter rx={rx} />}
      >
        <ResiboBody rx={rx} />
      </ReceiptCard>

      <div
        className="rx-side-panel"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          position: 'sticky',
          top: 90,
        }}
      >
        <Card style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>
            {t.resibo.scanCard.eyebrow}
          </div>
          <div
            style={{
              display: 'inline-block',
              padding: 14,
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 14,
            }}
          >
            <QRCode
              value={qrPayload}
              size={180}
              label={t.resibo.srHeading(rx.rxNumber, fullName)}
            />
          </div>
          <div
            className="mono"
            style={{
              fontSize: 12,
              color: 'var(--ink-500)',
              marginTop: 12,
              letterSpacing: '.05em',
            }}
          >
            {rx.rxNumber}
          </div>
          <div className="tiny" style={{ marginTop: 10, lineHeight: 1.5 }}>
            {t.resibo.scanCard.pharmacistLine}
            <br />
            {t.resibo.scanCard.bhwLine}
          </div>
        </Card>

        <Card style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button variant="primary" icon="print" onClick={() => window.print()}>
            {t.resibo.actions.print}
          </Button>
          <Button variant="soft" icon="download">
            {t.resibo.actions.pdf}
          </Button>
          <Link
            to="/facility"
            className={buttonClass({ variant: 'ghost' })}
            style={{ display: 'inline-flex', justifyContent: 'center' }}
          >
            {t.resibo.actions.sendToPharmacy} <Icon name="arrowRight" size={14} />
          </Link>
        </Card>

        <Card
          style={{
            background: 'var(--surface-2)',
            border: '1px dashed var(--line)',
          }}
        >
          <div className="eyebrow" style={{ marginBottom: 6, color: 'var(--teal-800)' }}>
            {t.resibo.explainer.eyebrow}
          </div>
          <ol
            style={{
              margin: 0,
              paddingLeft: 18,
              lineHeight: 1.6,
              fontSize: 13,
              color: 'var(--ink-700)',
            }}
          >
            {t.resibo.explainer.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Card>

        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="ghost" icon="home" onClick={() => navigate('/home')} style={{ flex: 1 }}>
            {t.resibo.actions.done}
          </Button>
          <Link
            to={`/patient/${rx.patient.id}`}
            className={buttonClass({ variant: 'ghost' })}
            style={{ flex: 1, justifyContent: 'center', display: 'inline-flex' }}
          >
            {t.resibo.actions.viewPatient}
          </Link>
        </div>
      </div>
    </div>
  );
}
