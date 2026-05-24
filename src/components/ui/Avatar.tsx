// Avatar — circular identity badge.
// Three modes: emoji (decorative), initials (gradient), photo (image).
// `ring` enables a teal selection ring (used in the doctor picker).

import type { CSSProperties } from 'react';

type Mode =
  | { emoji: string; initials?: never; photoUrl?: never }
  | { initials: string; emoji?: never; photoUrl?: never }
  | { photoUrl: string; emoji?: never; initials?: never };

export type AvatarProps = Mode & {
  size?: number;
  /** OKLCH hue for initials gradient. */
  hue?: number;
  /** Teal gradient selection ring. */
  ring?: boolean;
  /** Accessible alt text for photos. Defaults to "Avatar". */
  alt?: string;
  className?: string;
  style?: CSSProperties;
};

export function Avatar({
  size = 40,
  hue = 220,
  ring,
  alt = 'Avatar',
  className,
  style,
  ...mode
}: AvatarProps) {
  const isEmoji = 'emoji' in mode && mode.emoji != null;
  const isPhoto = 'photoUrl' in mode && mode.photoUrl != null;

  const gradient = `linear-gradient(135deg, oklch(0.78 0.12 ${hue}), oklch(0.55 0.18 ${hue}))`;

  const boxShadow = ring
    ? `0 0 0 3px var(--surface), 0 0 0 5px var(--teal-600), 0 6px 16px color-mix(in srgb, var(--teal-700) 22%, transparent)`
    : `0 2px 6px rgba(15,30,68,.10)`;

  const styles: CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    background: isEmoji || isPhoto ? 'var(--surface-2)' : gradient,
    color: '#fff',
    display: 'grid',
    placeItems: 'center',
    fontSize: isEmoji ? size * 0.6 : size * 0.36,
    fontWeight: 700,
    letterSpacing: '-0.02em',
    flexShrink: 0,
    overflow: 'hidden',
    boxShadow,
    position: 'relative',
    ...style,
  };

  if (isPhoto) {
    return (
      <div className={className} style={styles}>
        <img
          src={mode.photoUrl}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
      </div>
    );
  }

  if (isEmoji) {
    return (
      <div className={className} style={styles} aria-hidden="true">
        {mode.emoji}
      </div>
    );
  }

  return (
    <div className={className} style={styles} aria-label={alt} role="img">
      {mode.initials}
    </div>
  );
}
