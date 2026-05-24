// Icon — 24 line icons hand-drawn for Pangasinan Rx.
// Ported 1:1 from the prototype's `common.jsx` Icon component.
// All icons use a 24×24 viewBox and 1.6-stroke for a unified line weight.

import type { CSSProperties, ReactNode } from 'react';

export type IconName =
  | 'search'
  | 'pin'
  | 'user'
  | 'pill'
  | 'bell'
  | 'arrowRight'
  | 'arrowLeft'
  | 'plus'
  | 'check'
  | 'x'
  | 'calendar'
  | 'clock'
  | 'location'
  | 'heart'
  | 'qr'
  | 'facility'
  | 'chevron'
  | 'chevronDown'
  | 'edit'
  | 'receipt'
  | 'download'
  | 'print'
  | 'sparkle'
  | 'activity'
  | 'home'
  | 'village';

export type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  /** Accessible label. Defaults to `aria-hidden` for decorative icons. */
  label?: string;
  style?: CSSProperties;
  className?: string;
};

// Inferred type — spreading into any SVG child (circle/rect/path) requires
// the shape to not commit to one element via SVGProps<T>.
const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const paths: Record<IconName, ReactNode> = {
  search: (
    <>
      <circle {...strokeProps} cx="11" cy="11" r="6.5" />
      <path {...strokeProps} d="M16 16l4.5 4.5" />
    </>
  ),
  pin: (
    <>
      <rect {...strokeProps} x="4" y="9" width="16" height="11" rx="2" />
      <path {...strokeProps} d="M8 9V6a4 4 0 018 0v3" />
      <circle {...strokeProps} cx="12" cy="14.5" r="1.2" fill="currentColor" />
    </>
  ),
  user: (
    <>
      <circle {...strokeProps} cx="12" cy="8" r="4" />
      <path {...strokeProps} d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </>
  ),
  pill: (
    <>
      <rect
        {...strokeProps}
        x="3"
        y="9"
        width="18"
        height="6"
        rx="3"
        transform="rotate(-30 12 12)"
      />
      <path {...strokeProps} d="M9.4 6.6l5.2 9" />
    </>
  ),
  bell: (
    <>
      <path {...strokeProps} d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6z" />
      <path {...strokeProps} d="M10 19a2 2 0 004 0" />
    </>
  ),
  arrowRight: <path {...strokeProps} d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path {...strokeProps} d="M19 12H5M11 6l-6 6 6 6" />,
  plus: <path {...strokeProps} d="M12 5v14M5 12h14" />,
  check: <path {...strokeProps} d="M5 12.5l4.5 4.5L19 7" />,
  x: <path {...strokeProps} d="M6 6l12 12M18 6L6 18" />,
  calendar: (
    <>
      <rect {...strokeProps} x="4" y="5" width="16" height="15" rx="2" />
      <path {...strokeProps} d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  clock: (
    <>
      <circle {...strokeProps} cx="12" cy="12" r="8" />
      <path {...strokeProps} d="M12 8v4l3 2" />
    </>
  ),
  location: (
    <>
      <path {...strokeProps} d="M12 21s7-7.5 7-12a7 7 0 10-14 0c0 4.5 7 12 7 12z" />
      <circle {...strokeProps} cx="12" cy="9" r="2.5" />
    </>
  ),
  heart: (
    <path
      {...strokeProps}
      d="M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z"
    />
  ),
  qr: (
    <>
      <rect {...strokeProps} x="3" y="3" width="7" height="7" rx="1" />
      <rect {...strokeProps} x="14" y="3" width="7" height="7" rx="1" />
      <rect {...strokeProps} x="3" y="14" width="7" height="7" rx="1" />
      <path
        {...strokeProps}
        d="M14 14h3v3M20 14v3M14 17v4M17 20h4M20 17v4"
      />
    </>
  ),
  facility: (
    <>
      <path {...strokeProps} d="M4 21V8l8-5 8 5v13" />
      <path {...strokeProps} d="M10 21v-6h4v6" />
      <path {...strokeProps} d="M12 9v4M10 11h4" />
    </>
  ),
  chevron: <path {...strokeProps} d="M9 6l6 6-6 6" />,
  chevronDown: <path {...strokeProps} d="M6 9l6 6 6-6" />,
  edit: <path {...strokeProps} d="M14 4l6 6L9 21H3v-6L14 4z" />,
  receipt: (
    <>
      <path {...strokeProps} d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z" />
      <path {...strokeProps} d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  download: <path {...strokeProps} d="M12 4v12M7 11l5 5 5-5M4 20h16" />,
  print: (
    <>
      <path {...strokeProps} d="M6 9V3h12v6" />
      <rect {...strokeProps} x="3" y="9" width="18" height="9" rx="2" />
      <path {...strokeProps} d="M6 14h12v6H6z" />
    </>
  ),
  sparkle: (
    <path
      {...strokeProps}
      d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z"
    />
  ),
  activity: <path {...strokeProps} d="M3 12h4l3-8 4 16 3-8h4" />,
  home: <path {...strokeProps} d="M3 12l9-8 9 8M5 10v10h14V10" />,
  village: (
    <>
      <path {...strokeProps} d="M3 21V11l5-4 5 4v10M13 21V13l4-3 4 3v8" />
      <path {...strokeProps} d="M3 21h18" />
    </>
  ),
};

export function Icon({
  name,
  size = 18,
  color = 'currentColor',
  label,
  style,
  className,
}: IconProps) {
  const decorative = !label;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ color, flexShrink: 0, ...style }}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={label}
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
