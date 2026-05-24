import type { Meta, StoryObj } from '@storybook/react-vite';
import { QRCode } from './QRCode';

const meta: Meta<typeof QRCode> = {
  title: 'Atoms/QRCode',
  component: QRCode,
  argTypes: {
    size: { control: { type: 'range', min: 80, max: 320, step: 8 } },
  },
};
export default meta;

type Story = StoryObj<typeof QRCode>;

export const Default: Story = {
  args: {
    value: JSON.stringify({
      rxNumber: 'RX-184321',
      patientPin: '0429-8821-013',
      date: '2026-05-23',
    }),
    size: 180,
    label: 'QR code for prescription RX-184321',
  },
};

export const Tinted: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, padding: 24, alignItems: 'center' }}>
      <QRCode value="default" size={140} />
      <QRCode
        value="teal-on-paper"
        size={140}
        fg="var(--teal-700)"
        bg="var(--teal-50)"
      />
      <QRCode value="coral" size={140} fg="var(--coral-600)" bg="#fff" />
    </div>
  ),
};
