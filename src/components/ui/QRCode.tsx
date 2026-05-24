// QRCode — wraps qrcode.react with our token palette.
// Default foreground is --ink-900, background --surface, so it inverts cleanly
// in dark mode.

import { QRCodeSVG } from 'qrcode.react';
import type { CSSProperties } from 'react';

export type QRCodeProps = {
  value: string;
  size?: number;
  /** Foreground CSS color (resolves token vars). Defaults to ink-900. */
  fg?: string;
  /** Background CSS color. Defaults to surface. */
  bg?: string;
  /** Accessible label describing the payload. */
  label?: string;
  className?: string;
  style?: CSSProperties;
};

export function QRCode({
  value,
  size = 160,
  fg,
  bg,
  label = 'QR code',
  className,
  style,
}: QRCodeProps) {
  // Resolve tokens at render. Falls back to safe defaults when running in tests.
  const resolveVar = (name: string, fallback: string): string => {
    if (typeof window === 'undefined') return fallback;
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    return v || fallback;
  };
  const foreground = fg ?? resolveVar('--ink-900', '#14201d');
  const background = bg ?? resolveVar('--surface', '#ffffff');

  return (
    <div
      role="img"
      aria-label={label}
      className={className}
      style={{ display: 'inline-block', lineHeight: 0, ...style }}
    >
      <QRCodeSVG
        value={value}
        size={size}
        fgColor={foreground}
        bgColor={background}
        level="M"
        marginSize={0}
      />
    </div>
  );
}
