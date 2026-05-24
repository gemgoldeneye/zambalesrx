import type { Meta, StoryObj } from '@storybook/react-vite';
import { VitalsStrip } from './VitalsStrip';

const meta: Meta<typeof VitalsStrip> = {
  title: 'Atoms/VitalsStrip',
  component: VitalsStrip,
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof VitalsStrip>;

export const Normal: Story = {
  args: { vitals: { bp: '118/74', hr: 72, temp: 36.6, wt: 64, ht: 158 } },
  render: (args) => (
    <div style={{ width: 720 }}>
      <VitalsStrip {...args} />
    </div>
  ),
};

export const ElevatedBP: Story = {
  args: { vitals: { bp: '152/94', hr: 78, temp: 36.7, wt: 64, ht: 152 } },
  render: (args) => (
    <div style={{ width: 720 }}>
      <VitalsStrip {...args} />
    </div>
  ),
};

export const Febrile: Story = {
  args: { vitals: { bp: '98/62', hr: 110, temp: 38.4, wt: 19, ht: 112 } },
  render: (args) => (
    <div style={{ width: 720 }}>
      <VitalsStrip {...args} />
    </div>
  ),
};
