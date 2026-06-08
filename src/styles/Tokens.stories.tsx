import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta = {
  title: 'Design tokens/Overview',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

const Swatch = ({ name, label }: { name: string; label?: string }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      padding: 12,
      borderRadius: 12,
      border: '1px solid var(--line)',
      background: 'var(--surface)',
    }}
  >
    <div
      style={{
        height: 56,
        borderRadius: 8,
        background: `var(${name})`,
        border: '1px solid var(--line-soft)',
      }}
    />
    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-700)' }}>
      {name}
    </div>
    {label && (
      <div className="tiny" style={{ marginTop: -4 }}>
        {label}
      </div>
    )}
  </div>
);

const GROUPS: Array<{ title: string; names: string[] }> = [
  {
    title: 'Brand — MediBlue',
    names: ['--teal-900', '--teal-800', '--teal-700', '--teal-600', '--teal-500', '--teal-100', '--teal-50'],
  },
  {
    title: 'Semantic',
    names: ['--coral-600', '--coral-100', '--sun-700', '--sun-500', '--leaf-700', '--leaf-50'],
  },
  {
    title: 'Ink (text)',
    names: ['--ink-900', '--ink-700', '--ink-500', '--ink-400', '--ink-300'],
  },
  {
    title: 'Surface',
    names: ['--paper', '--surface', '--surface-2', '--line', '--line-soft'],
  },
  {
    title: 'Role accents',
    names: ['--acc-physician', '--acc-facility', '--acc-pharm', '--acc-bhw', '--acc-gov', '--acc-patient'],
  },
];

export const Colors: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 32 }}>
      {GROUPS.map((g) => (
        <div key={g.title}>
          <h3 className="h3" style={{ marginBottom: 12 }}>
            {g.title}
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 12,
            }}
          >
            {g.names.map((n) => (
              <Swatch key={n} name={n} />
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 720 }}>
      <div>
        <div className="eyebrow">h1 · Poppins 700, clamp 36→60</div>
        <h1 className="h1" style={{ margin: '8px 0 0' }}>
          One <em style={{ fontStyle: 'italic', color: 'var(--teal-700)' }}>receipt</em>,
          every consultation.
        </h1>
      </div>
      <div>
        <div className="eyebrow">h2 · Poppins 700, clamp 26→40</div>
        <h2 className="h2" style={{ margin: '8px 0 0' }}>
          Good day, Dr. Maricel.
        </h2>
      </div>
      <div>
        <div className="eyebrow">h3 · Poppins 700, 18</div>
        <h3 className="h3" style={{ margin: '8px 0 0' }}>
          Today's Consultations
        </h3>
      </div>
      <div>
        <div className="eyebrow">Body · Poppins 400, 15</div>
        <p style={{ margin: '6px 0 0', lineHeight: 1.6 }}>
          The quick brown sigaboy jumps over the lazy aso ng barangay. PhilHealth ID{' '}
          <span className="mono">12-345678901-2</span> · PIN{' '}
          <span className="mono tabular">0429-8821-013</span>.
        </p>
      </div>
      <div>
        <div className="eyebrow">Display · Instrument Serif italic</div>
        <div
          className="serif"
          style={{ marginTop: 6, fontSize: 48, fontStyle: 'italic', color: 'var(--teal-800)' }}
        >
          ℞ 152/94 mmHg
        </div>
      </div>
      <div>
        <div className="eyebrow">Mono / tabular · JetBrains Mono</div>
        <div className="mono tabular" style={{ marginTop: 6, fontSize: 18 }}>
          0429-8821-013 · PRC 0098451 · 152/94
        </div>
      </div>
    </div>
  ),
};

export const Radii: Story = {
  render: () => (
    <div style={{ padding: 32, display: 'flex', gap: 24, alignItems: 'flex-end' }}>
      {['--r-sm', '--r-md', '--r-lg', '--r-xl', '--r-full'].map((r) => (
        <div key={r} style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 96,
              height: 96,
              background: 'var(--teal-100)',
              border: '1px solid var(--teal-600)',
              borderRadius: `var(${r})`,
            }}
          />
          <div className="mono tiny" style={{ marginTop: 6 }}>
            {r}
          </div>
        </div>
      ))}
    </div>
  ),
};
