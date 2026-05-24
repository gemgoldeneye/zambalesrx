import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Button, buttonClass } from '@/components/ui';
import {
  PrescribeContextBar,
  StepIndicator,
  type Step,
} from '@/components/lists';
import {
  DiagnosisStep,
  DosageStep,
  MedicineStep,
  ReviewStep,
} from '@/components/prescribe';
import { findPatient } from '@/mocks/data';
import { tabletsFor, usePrescribe } from '@/lib/prescribe';
import { useSession } from '@/lib/store';
import { Link } from 'react-router';
import { useT } from '@/i18n';

export default function PrescribeFlow() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const t = useT();
  const p = findPatient(patientId);

  const STEPS: Step[] = useMemo(
    () => [
      { id: 'diagnosis', label: t.prescribe.steps.diagnosis.label, hint: t.prescribe.steps.diagnosis.hint },
      { id: 'medicine', label: t.prescribe.steps.medicine.label, hint: t.prescribe.steps.medicine.hint },
      { id: 'dosage', label: t.prescribe.steps.dosage.label, hint: t.prescribe.steps.dosage.hint },
      { id: 'review', label: t.prescribe.steps.review.label, hint: t.prescribe.steps.review.hint },
    ],
    [t],
  );

  const [step, setStep] = useState(0);
  const prevStep = useRef(0);
  const direction = step >= prevStep.current ? 'fwd' : 'back';
  useEffect(() => {
    prevStep.current = step;
  }, [step]);
  const draft = usePrescribe((s) => s.draft);
  const startDraft = usePrescribe((s) => s.startDraft);
  const submit = usePrescribe((s) => s.submit);
  const doctorId = useSession((s) => s.doctorId);

  useEffect(() => {
    if (!patientId) return;
    if (draft.patientId !== patientId) {
      startDraft(patientId);
    }
  }, [patientId, draft.patientId, startDraft]);

  if (!p) {
    return (
      <div className="card in" style={{ textAlign: 'center', padding: 48 }}>
        <h3 className="h3">{t.patient.notFound.headline}</h3>
        <Link
          to="/home"
          className={buttonClass({ variant: 'primary' })}
          style={{ marginTop: 16, display: 'inline-flex' }}
        >
          {t.patient.notFound.back}
        </Link>
      </div>
    );
  }

  const canAdvance = (() => {
    if (step === 0) return draft.diagnoses.length > 0;
    if (step === 1) return draft.items.length > 0;
    if (step === 2) return draft.items.every((i) => i.perDay > 0 && i.days > 0);
    return true;
  })();

  const totalUnits = draft.items.reduce(
    (sum, it) => sum + tabletsFor(it.perDay, it.days),
    0,
  );

  const onGenerate = () => {
    if (!doctorId) return;
    const generated = submit(doctorId);
    if (generated) {
      navigate(`/rx/${generated.rxNumber}`);
    }
  };

  const current = STEPS[step]!;

  return (
    <div className="in" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <PrescribeContextBar patient={p} />

      {/* Full stepper at md+ */}
      <div className="prescribe-stepper-full">
        <StepIndicator
          steps={STEPS}
          current={step}
          onSelect={(i) => i <= step && setStep(i)}
        />
      </div>
      {/* Compact stepper on mobile */}
      <div
        className="prescribe-stepper-compact"
        role="progressbar"
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-label={`${current.label}`}
        style={{
          flexDirection: 'column',
          gap: 8,
          padding: '4px 0',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="eyebrow" style={{ color: 'var(--teal-800)' }}>
            {t.prescribe.stepOf(step + 1, STEPS.length)}
          </div>
          <div className="tiny">{current.label}</div>
        </div>
        <div
          aria-hidden="true"
          style={{
            height: 4,
            borderRadius: 4,
            background: 'var(--surface-2)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${((step + 1) / STEPS.length) * 100}%`,
              height: '100%',
              background: 'var(--teal-700)',
              transition: 'width .22s cubic-bezier(.2,.7,.2,1)',
            }}
          />
        </div>
      </div>

      <div style={{ minHeight: 360 }}>
        <div className="eyebrow" style={{ marginBottom: 6 }}>
          {t.prescribe.stepOf(step + 1, STEPS.length)}
        </div>
        <h1 className="h2" style={{ fontSize: 28, margin: '0 0 6px' }}>
          {current.label}
        </h1>
        <div className="muted" style={{ marginBottom: 22 }}>
          {current.hint}
        </div>

        <div key={step} className={direction === 'fwd' ? 'step-enter' : 'step-enter-back'}>
          {step === 0 && <DiagnosisStep />}
          {step === 1 && <MedicineStep />}
          {step === 2 && <DosageStep />}
          {step === 3 && <ReviewStep />}
        </div>
      </div>

      <div
        className="prescribe-action-bar"
        style={{
          position: 'sticky',
          bottom: 0,
          marginTop: 12,
          background: 'color-mix(in srgb, var(--paper) 90%, transparent)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          padding: '16px 0',
          borderTop: '1px solid var(--line)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div className="tiny">
          {draft.diagnoses.length > 0 && (
            <span>
              <b style={{ color: 'var(--ink-700)' }}>
                {t.prescribe.actionBar.dxCount(draft.diagnoses.length)}
              </b>
              {' · '}
            </span>
          )}
          {draft.items.length > 0 && (
            <span>
              <b style={{ color: 'var(--ink-700)' }}>
                {t.prescribe.actionBar.medsCount(draft.items.length)}
              </b>
              {' · '}
            </span>
          )}
          {draft.items.length > 0 && (
            <span className="tabular">{t.prescribe.actionBar.totalUnits(totalUnits)}</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {step > 0 && (
            <Button variant="ghost" icon="arrowLeft" onClick={() => setStep((s) => s - 1)}>
              {t.prescribe.actionBar.back}
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button
              variant="primary"
              iconRight="arrowRight"
              disabled={!canAdvance}
              onClick={() => setStep((s) => s + 1)}
            >
              {t.prescribe.actionBar.continue}
            </Button>
          ) : (
            <Button variant="primary" icon="receipt" onClick={onGenerate}>
              {t.prescribe.actionBar.generate}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
