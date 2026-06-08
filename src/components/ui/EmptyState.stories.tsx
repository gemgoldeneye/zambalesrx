import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from './Button';

const meta: Meta<typeof EmptyState> = {
  title: 'Molecules/EmptyState',
  component: EmptyState,
  parameters: { layout: 'padded' },
  argTypes: {
    icon: { control: 'text' },
    inline: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof EmptyState>;

export const NoResults: Story = {
  args: {
    icon: 'search',
    iconColor: 'var(--ink-500)',
    headline: 'No patients match that PIN',
    description: 'Try a partial PIN, the patient\'s first name, or their barangay.',
  },
};

export const AllClear: Story = {
  args: {
    icon: 'check',
    iconColor: 'var(--leaf-700)',
    headline: 'No follow-ups due in this barangay',
    description: 'All residents are within their supply window.',
  },
};

export const WithCTA: Story = {
  args: {
    icon: 'plus',
    headline: 'No active prescriptions',
    description: 'Start a consultation to begin prescribing.',
    action: (
      <Button variant="primary" icon="plus">
        Start Consultation
      </Button>
    ),
  },
};

export const Inline: Story = {
  args: {
    inline: true,
    icon: 'sparkle',
    headline: 'Nothing in this bucket',
    description: 'Switch the filter or wait for a new receipt to come in.',
  },
};
