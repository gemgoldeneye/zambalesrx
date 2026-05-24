import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';
import { Button } from './Button';

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { label: 'Search', placeholder: 'Search…' },
  render: (args) => (
    <div style={{ width: 380 }}>
      <Input {...args} />
    </div>
  ),
};

export const WithLeadingIcon: Story = {
  args: {
    label: 'Search by PIN',
    leadingIcon: 'search',
    placeholder: 'PIN, name, or barangay…',
  },
  render: (args) => (
    <div style={{ width: 380 }}>
      <Input {...args} />
    </div>
  ),
};

export const WithTrailingButton: Story = {
  render: () => (
    <div style={{ width: 380 }}>
      <Input
        label="PIN"
        leadingIcon="pin"
        placeholder="0429-8821-013"
        trailing={
          <Button variant="primary" size="sm" iconRight="arrowRight">
            Open
          </Button>
        }
        help="Tabular numerals, mono PIN ready for keypad."
      />
    </div>
  ),
};
