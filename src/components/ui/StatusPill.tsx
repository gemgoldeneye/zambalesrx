// StatusPill — refill traffic-light primitive.
// The single visual representation of `RefillStatus` across the app.

import { useT } from '@/i18n';
import type { RefillStatus } from '@/mocks/types';

export type StatusPillProps = {
  status: RefillStatus;
  /** Optional days delta for the tabular sublabel ("3d late", "Today", "5d left"). */
  days?: number;
  /** Compact label-only render. */
  compact?: boolean;
  /** Caps-style label for field readability (BHW view). */
  uppercase?: boolean;
};

type ColorStyle = { bg: string; fg: string; border: string };

// Derived from token vars via color-mix so the pills follow the active palette
// and the dark theme without hardcoded hex.
const STYLES: Record<RefillStatus, ColorStyle> = {
  overdue: {
    bg: 'color-mix(in srgb, var(--coral-600) 12%, var(--surface))',
    fg: 'var(--coral-600)',
    border: 'color-mix(in srgb, var(--coral-600) 28%, transparent)',
  },
  due: {
    bg: 'color-mix(in srgb, var(--sun-700) 12%, var(--surface))',
    fg: 'var(--sun-700)',
    border: 'color-mix(in srgb, var(--sun-700) 28%, transparent)',
  },
  soon: { bg: 'var(--surface-2)', fg: 'var(--ink-500)', border: 'var(--line)' },
  ok: {
    bg: 'color-mix(in srgb, var(--leaf-700) 12%, var(--surface))',
    fg: 'var(--leaf-700)',
    border: 'color-mix(in srgb, var(--leaf-700) 28%, transparent)',
  },
};

export function StatusPill({
  status,
  days,
  compact = false,
  uppercase = false,
}: StatusPillProps) {
  const t = useT();
  const s = STYLES[status];
  const baseLabel = t.status.labels[status];
  const label = uppercase ? baseLabel.toUpperCase() : baseLabel;

  const daysSpoken = (d: number): string =>
    d < 0 ? t.status.daysLate(Math.abs(d)) : d === 0 ? t.status.today : t.status.daysLeft(d);

  const daysShort = (d: number): string => {
    const txt = daysSpoken(d);
    // Compact visual: "3d late" / "Today" / "5d left"
    if (d === 0) return t.bhw.today;
    return txt;
  };

  const ariaLabel =
    days != null
      ? `${t.status.refillPrefix} ${baseLabel.toLowerCase()}, ${daysSpoken(days)}`
      : `${t.status.refillPrefix} ${baseLabel.toLowerCase()}`;

  return (
    <span
      role="status"
      aria-label={ariaLabel}
      style={{
        display: 'inline-flex',
        flexDirection: compact ? 'row' : 'column',
        alignItems: compact ? 'center' : 'flex-end',
        gap: compact ? 6 : 2,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          padding: '2px 10px',
          borderRadius: 999,
          background: s.bg,
          color: s.fg,
          border: `1px solid ${s.border}`,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: uppercase ? '.08em' : '.005em',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      {days != null && (
        <span
          aria-hidden="true"
          className="tiny tabular"
          style={{
            color: 'var(--ink-500)',
            whiteSpace: 'nowrap',
          }}
        >
          {daysShort(days)}
        </span>
      )}
    </span>
  );
}
