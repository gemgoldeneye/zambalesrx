import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Molecules/Skeleton',
  component: Skeleton,
  parameters: { layout: 'padded' },
  argTypes: {
    shape: {
      control: 'inline-radio',
      options: ['line', 'block', 'avatar', 'row'],
    },
    count: { control: { type: 'number', min: 1, max: 6 } },
  },
};
export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Line: Story = { args: { shape: 'line', width: 320 } };
export const Block: Story = { args: { shape: 'block', width: 400 } };
export const Avatar: Story = { args: { shape: 'avatar' } };
export const Row: Story = { args: { shape: 'row', width: 480 } };

export const PatientRowSkeleton: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '14px 16px',
        borderRadius: 16,
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        width: 480,
      }}
    >
      <Skeleton shape="avatar" />
      <div style={{ flex: 1 }}>
        <Skeleton width={180} height={14} />
        <div style={{ height: 6 }} />
        <Skeleton width={240} height={10} />
      </div>
      <Skeleton width={60} height={22} style={{ borderRadius: 999 }} />
    </div>
  ),
};

export const ListSkeleton: Story = {
  args: { shape: 'row', count: 4 },
  render: (args) => (
    <div style={{ width: 480 }}>
      <Skeleton {...args} />
    </div>
  ),
};
