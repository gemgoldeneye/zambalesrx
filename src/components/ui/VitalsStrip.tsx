// VitalsStrip — 5-column BP / HR / Temp / Wt / Ht display.
// Flags values out of range with --sun-700.

import type { Vitals } from '@/mocks/types';

export type VitalsStripProps = {
  vitals: Vitals;
};

type Item = { label: string; value: string | number; unit: string; high: boolean };

const items = (v: Vitals): Item[] => [
  { label: 'BP', value: v.bp, unit: 'mmHg', high: parseInt(v.bp, 10) >= 140 },
  { label: 'HR', value: v.hr, unit: 'bpm', high: v.hr >= 100 },
  { label: 'Temp', value: v.temp, unit: '°C', high: v.temp >= 38 },
  { label: 'Wt', value: v.wt, unit: 'kg', high: false },
  { label: 'Ht', value: v.ht, unit: 'cm', high: false },
];

export function VitalsStrip({ vitals }: VitalsStripProps) {
  const xs = items(vitals);
  return (
    <div
      role="group"
      aria-label="Vital signs"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: 0,
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid var(--line)',
      }}
    >
      {xs.map((it, i) => (
        <div
          key={it.label}
          style={{
            padding: '12px 14px',
            borderRight: i < xs.length - 1 ? '1px solid var(--line)' : 'none',
            background: 'var(--surface)',
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: 'var(--ink-500)',
            }}
          >
            {it.label}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 4,
              marginTop: 4,
            }}
          >
            <span
              className="tabular"
              aria-label={`${it.label} ${it.value} ${it.unit}${it.high ? ' (elevated)' : ''}`}
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: it.high ? 'var(--sun-700)' : 'var(--ink-900)',
                letterSpacing: '-.01em',
              }}
            >
              {it.value}
            </span>
            <span style={{ fontSize: 11, color: 'var(--ink-400)' }}>{it.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
