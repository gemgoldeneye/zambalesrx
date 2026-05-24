// HeartButton — toggleable favorite affordance.
// Coral when active, ink-400 when inactive. Hover scales 1.08.

import { useState, type CSSProperties } from 'react';

export type HeartButtonProps = {
  active?: boolean;
  defaultActive?: boolean;
  onToggle?: (next: boolean) => void;
  size?: number;
  /** Required for screen readers. */
  label?: string;
};

export function HeartButton({
  active,
  defaultActive = false,
  onToggle,
  size = 32,
  label = 'Favorite',
}: HeartButtonProps) {
  const [internal, setInternal] = useState(defaultActive);
  const isControlled = active != null;
  const isActive = isControlled ? active : internal;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isActive;
    if (!isControlled) setInternal(next);
    onToggle?.(next);
  };

  const buttonStyle: CSSProperties = {
    all: 'unset',
    cursor: 'pointer',
    width: size,
    height: size,
    borderRadius: '50%',
    background: isActive ? 'var(--coral-100)' : 'var(--surface-2)',
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    transition: 'transform .15s ease, background .15s ease',
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      style={buttonStyle}
      aria-pressed={isActive}
      aria-label={`${label}${isActive ? ' (favorited)' : ''}`}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width={size * 0.5}
        height={size * 0.5}
        fill={isActive ? 'var(--coral-600)' : 'none'}
        stroke={isActive ? 'var(--coral-600)' : 'var(--ink-400)'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />
      </svg>
    </button>
  );
}
