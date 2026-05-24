import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { StepIndicator, type Step } from './StepIndicator';

const STEPS: Step[] = [
  { id: 'dx', label: 'Diagnosis' },
  { id: 'med', label: 'Medicine' },
  { id: 'dose', label: 'Dosage & duration' },
  { id: 'review', label: 'Review & generate' },
];

const meta: Meta<typeof StepIndicator> = {
  title: 'Molecules/StepIndicator',
  component: StepIndicator,
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof StepIndicator>;

export const FirstStep: Story = { args: { steps: STEPS, current: 0 } };
export const MidFlow: Story = { args: { steps: STEPS, current: 2 } };
export const LastStep: Story = { args: { steps: STEPS, current: 3 } };

export const Interactive: Story = {
  render: () => {
    const [current, setCurrent] = useState(1);
    return (
      <div style={{ width: 720 }}>
        <StepIndicator steps={STEPS} current={current} onSelect={setCurrent} />
        <div className="muted tiny" style={{ marginTop: 12 }}>
          Click any past step to jump back. Future steps are disabled until reached.
        </div>
      </div>
    );
  },
};
