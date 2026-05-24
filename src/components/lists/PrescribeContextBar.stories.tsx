import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import { PrescribeContextBar } from './PrescribeContextBar';
import { PATIENTS } from '@/mocks/data';

const meta: Meta<typeof PrescribeContextBar> = {
  title: 'Molecules/PrescribeContextBar',
  component: PrescribeContextBar,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ width: 880, padding: 16 }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof PrescribeContextBar>;

export const Default: Story = {
  args: { patient: PATIENTS[0]! },
};

export const PediatricPatient: Story = {
  args: { patient: PATIENTS[5]! },
};
