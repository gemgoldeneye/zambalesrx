import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Atoms/Chip',
  component: Chip,
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['default', 'warn', 'danger', 'ok', 'muted'],
    },
    dot: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof Chip>;

export const Default: Story = {
  args: { variant: 'default', children: 'In stock: 612' },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: 24, maxWidth: 720 }}>
      <Chip>Default</Chip>
      <Chip variant="ok">In stock</Chip>
      <Chip variant="warn">Low: 64</Chip>
      <Chip variant="danger">Out of stock</Chip>
      <Chip variant="muted">63 years · Female</Chip>
      <Chip dot>With dot</Chip>
      <Chip icon="location">Capandanan, Lingayen</Chip>
      <Chip icon="bell" variant="warn">
        Refill due
      </Chip>
    </div>
  ),
};
