import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeartButton } from './HeartButton';

const meta: Meta<typeof HeartButton> = {
  title: 'Atoms/HeartButton',
  component: HeartButton,
};
export default meta;

type Story = StoryObj<typeof HeartButton>;

export const Inactive: Story = { args: { defaultActive: false, label: 'Favorite patient' } };
export const Active: Story = { args: { defaultActive: true, label: 'Favorite patient' } };

export const Row: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, padding: 24, alignItems: 'center' }}>
      <HeartButton defaultActive={false} label="Mrs. Norma" />
      <HeartButton defaultActive label="Grandma Felicidad" />
      <HeartButton size={40} label="Mr. Crispin" />
    </div>
  ),
};
