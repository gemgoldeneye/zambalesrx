import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Atoms/Card',
  component: Card,
  argTypes: { flush: { control: 'boolean' } },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ maxWidth: 380 }}>
      <div className="eyebrow">Pasyente</div>
      <h3 className="h3" style={{ marginTop: 6 }}>
        Aling Norma Bautista
      </h3>
      <p className="muted" style={{ marginTop: 6, fontSize: 14 }}>
        63 · F · Capandanan, Lingayen — hypertensive, refill due in 3 days.
      </p>
    </Card>
  ),
};

export const Flush: Story = {
  render: () => (
    <Card flush style={{ maxWidth: 380 }}>
      <div
        style={{
          padding: '16px 22px',
          borderBottom: '1px solid var(--line-soft)',
          background: 'linear-gradient(180deg, var(--surface-2), transparent)',
        }}
      >
        <div style={{ fontWeight: 700 }}>Barangay header</div>
        <div className="tiny" style={{ marginTop: 2 }}>
          Flush container — children own padding.
        </div>
      </div>
      <div style={{ padding: '14px 22px' }}>Row 1</div>
      <div style={{ padding: '14px 22px', borderTop: '1px solid var(--line-soft)' }}>
        Row 2
      </div>
    </Card>
  ),
};
