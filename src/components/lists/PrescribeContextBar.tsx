// PrescribeContextBar — sticky patient summary that rides above the prescribe wizard.

import { useNavigate } from 'react-router';
import { Avatar, Button, Card } from '@/components/ui';
import { useSession } from '@/lib/store';
import { findDoc } from '@/mocks/data';
import { useT } from '@/i18n';
import type { Patient } from '@/mocks/types';

export type PrescribeContextBarProps = {
  patient: Patient;
  onCancel?: () => void;
};

export function PrescribeContextBar({ patient, onCancel }: PrescribeContextBarProps) {
  const navigate = useNavigate();
  const t = useT();
  const doctorId = useSession((s) => s.doctorId);
  const doc = findDoc(doctorId);

  const cancel = onCancel ?? (() => navigate(`/patient/${patient.id}`));

  return (
    <Card style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px' }}>
      <Avatar emoji={patient.photo} size={42} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>
          {patient.honorific !== '—' ? `${patient.honorific} ` : ''}
          {patient.firstName} {patient.lastName}
          <span className="muted" style={{ fontWeight: 400, marginLeft: 8, fontSize: 13 }}>
            · {patient.age}/{patient.sex} · {patient.barangay}
          </span>
        </div>
        <div className="tiny mono" style={{ marginTop: 2 }}>
          PIN {patient.pin}
        </div>
      </div>
      {doc && (
        <div className="tiny" style={{ textAlign: 'right' }}>
          <div>{t.prescribe.context.prescribingAs}</div>
          <div style={{ color: 'var(--ink-900)', fontWeight: 700, marginTop: 2 }}>
            {doc.title} {doc.name}
          </div>
        </div>
      )}
      <Button variant="ghost" size="sm" icon="x" onClick={cancel}>
        {t.prescribe.context.cancel}
      </Button>
    </Card>
  );
}
