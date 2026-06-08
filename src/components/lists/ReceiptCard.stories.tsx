import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReceiptCard } from './ReceiptCard';
import { Chip } from '@/components/ui';

const meta: Meta<typeof ReceiptCard> = {
  title: 'Molecules/ReceiptCard',
  component: ReceiptCard,
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof ReceiptCard>;

export const Default: Story = {
  args: {
    header: (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="brand-mark" style={{ width: 38, height: 38 }}>
            <img src="/zambales-seal.png" alt="" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>Zambales Rx</div>
            <div className="tiny">DOH Region III · Consultation Network</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="eyebrow">Receipt No.</div>
          <div className="mono" style={{ fontWeight: 700, color: 'var(--teal-800)' }}>
            RX-184321
          </div>
        </div>
      </div>
    ),
    children: (
      <div style={{ padding: '24px 30px' }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          Diagnoses
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
          <Chip>
            <span className="mono">I10</span> Hypertension
          </Chip>
        </div>
        <span className="serif" style={{ fontSize: 56, lineHeight: 1, color: 'var(--teal-700)' }}>
          ℞
        </span>
        <p style={{ marginTop: 16, lineHeight: 1.6, color: 'var(--ink-700)' }}>
          Receipt body lands in Phase 3 — numbered medications, sig lines, refill auto-flags.
        </p>
      </div>
    ),
    footer: (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            Physician signature
          </div>
          <div
            className="serif"
            style={{
              fontStyle: 'italic',
              fontSize: 26,
              color: 'var(--teal-800)',
              borderBottom: '1px solid var(--ink-300)',
              display: 'inline-block',
              padding: '0 30px 4px 0',
            }}
          >
            M. Aquino
          </div>
          <div className="tiny" style={{ marginTop: 6 }}>
            Dr. Maricel Aquino-Dela Cruz, MD ·{' '}
            <span className="mono">PRC 0098451</span>
          </div>
        </div>
        <div className="tiny" style={{ textAlign: 'right', color: 'var(--ink-400)' }}>
          Generated digitally · 23 May 2026
        </div>
      </div>
    ),
  },
};
