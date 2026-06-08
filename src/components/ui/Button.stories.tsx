import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'ghost', 'soft'] },
    size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] },
    icon: { control: 'text' },
    iconRight: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: 'primary', children: 'Enter Consultation', iconRight: 'arrowRight' },
};

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Cancel', icon: 'x' },
};

export const Soft: Story = {
  args: { variant: 'soft', children: 'Scan Receipt QR', icon: 'qr' },
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, auto)',
        gap: 16,
        padding: 24,
        alignItems: 'center',
      }}
    >
      {(['primary', 'ghost', 'soft'] as const).flatMap((variant) =>
        (['sm', 'default', 'lg'] as const).map((size) => (
          <Button key={`${variant}-${size}`} variant={variant} size={size} icon="pill">
            {variant} / {size}
          </Button>
        )),
      )}
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 24, alignItems: 'flex-start' }}>
      <Button variant="primary">Default</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button variant="primary" icon="check">
        With leading icon
      </Button>
      <Button variant="primary" iconRight="arrowRight">
        With trailing icon
      </Button>
      <Button variant="ghost" iconOnly icon="x" aria-label="Close" />
    </div>
  ),
};
