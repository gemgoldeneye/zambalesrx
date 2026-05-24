import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusPill } from './StatusPill';

const meta: Meta<typeof StatusPill> = {
  title: 'Atoms/StatusPill',
  component: StatusPill,
  argTypes: {
    status: { control: 'inline-radio', options: ['overdue', 'due', 'soon', 'ok'] },
    days: { control: { type: 'number' } },
    compact: { control: 'boolean' },
    uppercase: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof StatusPill>;

export const Overdue: Story = { args: { status: 'overdue', days: -3 } };
export const Due: Story = { args: { status: 'due', days: 1 } };
export const Soon: Story = { args: { status: 'soon', days: 5 } };
export const OK: Story = { args: { status: 'ok', days: 12 } };

export const TrafficLight: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, auto)',
        gap: 32,
        padding: 24,
      }}
    >
      <StatusPill status="overdue" days={-5} />
      <StatusPill status="due" days={0} />
      <StatusPill status="soon" days={5} />
      <StatusPill status="ok" days={14} />
    </div>
  ),
};

export const Uppercase: Story = {
  args: { status: 'overdue', days: -2, uppercase: true },
};

export const Compact: Story = {
  args: { status: 'due', days: 2, compact: true },
};
