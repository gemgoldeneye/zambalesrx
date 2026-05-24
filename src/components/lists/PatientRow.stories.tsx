import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import { PatientRow } from './PatientRow';
import { HeartButton, StatusPill } from '@/components/ui';
import { PATIENTS } from '@/mocks/data';

const meta: Meta<typeof PatientRow> = {
  title: 'Molecules/PatientRow',
  component: PatientRow,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ width: 520, padding: 16, background: 'var(--surface)' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof PatientRow>;

export const Default: Story = {
  args: { patient: PATIENTS[0]! },
};

export const Highlighted: Story = {
  args: { patient: PATIENTS[0]!, highlighted: true },
};

export const WithStatusPill: Story = {
  args: {
    patient: PATIENTS[1]!,
    right: <StatusPill status="due" days={2} compact />,
    hideChevron: true,
  },
};

export const WithFavorite: Story = {
  args: {
    patient: PATIENTS[2]!,
    right: <HeartButton defaultActive label="Favorite" />,
    hideChevron: true,
  },
};

export const Stack: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {PATIENTS.slice(0, 5).map((p, i) => (
        <PatientRow key={p.id} patient={p} highlighted={i === 0} />
      ))}
    </div>
  ),
};
