import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, type IconName } from './Icon';

const ALL_ICONS: IconName[] = [
  'search', 'pin', 'user', 'pill', 'bell',
  'arrowRight', 'arrowLeft', 'plus', 'check', 'x',
  'calendar', 'clock', 'location', 'heart', 'qr',
  'facility', 'chevron', 'chevronDown', 'edit', 'receipt',
  'download', 'print', 'sparkle', 'activity', 'home', 'village',
];

const meta: Meta<typeof Icon> = {
  title: 'Atoms/Icon',
  component: Icon,
  argTypes: {
    name: { control: 'select', options: ALL_ICONS },
    size: { control: { type: 'range', min: 12, max: 48, step: 2 } },
    color: { control: 'color' },
  },
};
export default meta;

type Story = StoryObj<typeof Icon>;

export const Single: Story = {
  args: { name: 'pin', size: 24, color: 'var(--teal-700)' },
};

export const AllIcons: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: 16,
        padding: 24,
        maxWidth: 880,
      }}
    >
      {ALL_ICONS.map((name) => (
        <div
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            padding: 16,
            borderRadius: 12,
            border: '1px solid var(--line)',
            background: 'var(--surface)',
          }}
        >
          <Icon name={name} size={24} color="var(--teal-700)" label={name} />
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-500)' }}>
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 24 }}>
      {[12, 16, 20, 24, 32, 48].map((s) => (
        <div key={s} style={{ textAlign: 'center' }}>
          <Icon name="pill" size={s} color="var(--teal-700)" />
          <div className="tiny" style={{ marginTop: 4 }}>
            {s}
          </div>
        </div>
      ))}
    </div>
  ),
};
