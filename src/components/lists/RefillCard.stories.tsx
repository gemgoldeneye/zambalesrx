import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import { RefillCard } from './RefillCard';
import { Button } from '@/components/ui';
import { REFILL_ALERTS, findPatient, findMed } from '@/mocks/data';

const sample = REFILL_ALERTS[0]!;
const samplePatient = findPatient(sample.patientId)!;
const sampleMed = findMed(sample.medId)!;

const meta: Meta<typeof RefillCard> = {
  title: 'Molecules/RefillCard',
  component: RefillCard,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ width: 480, padding: 16 }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof RefillCard>;

export const Overdue: Story = {
  args: { alert: sample, patient: samplePatient, medicine: sampleMed },
};

export const Dense: Story = {
  args: {
    alert: sample,
    patient: samplePatient,
    medicine: sampleMed,
    dense: true,
  },
};

export const FacilityRow: Story = {
  args: {
    alert: sample,
    patient: samplePatient,
    medicine: sampleMed,
    right: (
      <Button variant="primary" size="sm" iconRight="arrowRight">
        Dispense
      </Button>
    ),
    hideBar: true,
  },
};

export const Stack: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {REFILL_ALERTS.slice(0, 5).map((a) => {
        const p = findPatient(a.patientId);
        const m = findMed(a.medId);
        if (!p || !m) return null;
        return <RefillCard key={a.patientId + a.medId} alert={a} patient={p} medicine={m} dense />;
      })}
    </div>
  ),
};
