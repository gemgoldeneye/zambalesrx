// EmptyState — centered icon + headline + supporting copy + optional CTA.
// One look, used everywhere — no surprise blank screens.

import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type EmptyStateProps = {
  icon?: IconName;
  iconColor?: string;
  headline: string;
  description?: ReactNode;
  action?: ReactNode;
  /** Render in a `.card` chrome by default. Pass `inline` to opt out. */
  inline?: boolean;
};

export function EmptyState({
  icon = 'sparkle',
  iconColor = 'var(--teal-700)',
  headline,
  description,
  action,
  inline = false,
}: EmptyStateProps) {
  const inner = (
    <div
      role="status"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        textAlign: 'center',
        padding: inline ? 0 : 40,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          background: 'var(--teal-50)',
          display: 'grid',
          placeItems: 'center',
          color: iconColor,
        }}
      >
        <Icon name={icon} size={24} color={iconColor} />
      </div>
      <h3 className="h3" style={{ marginTop: 4 }}>
        {headline}
      </h3>
      {description && (
        <div className="tiny" style={{ maxWidth: 360, lineHeight: 1.5 }}>
          {description}
        </div>
      )}
      {action && <div style={{ marginTop: 12 }}>{action}</div>}
    </div>
  );

  if (inline) return inner;
  return <div className="card">{inner}</div>;
}
