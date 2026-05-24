import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Atoms/Avatar',
  component: Avatar,
};
export default meta;

type Story = StoryObj<typeof Avatar>;

export const Emoji: Story = { args: { emoji: '👵🏽', size: 64 } };
export const Initials: Story = { args: { initials: 'MA', hue: 200, size: 48 } };
export const Selected: Story = { args: { initials: 'JP', hue: 280, size: 48, ring: true } };

export const Gallery: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, padding: 24, alignItems: 'center' }}>
      <Avatar emoji="👵🏽" size={28} />
      <Avatar emoji="👨🏽‍🦳" size={40} />
      <Avatar emoji="👧🏻" size={52} />
      <Avatar initials="MA" hue={180} size={40} />
      <Avatar initials="LB" hue={260} size={48} ring />
      <Avatar initials="RS" hue={220} size={64} />
    </div>
  ),
};
