// Skeleton — stable layout while data loads.
// No spinners — they reset the user's spatial expectations.

import type { CSSProperties } from 'react';

export type SkeletonShape = 'line' | 'block' | 'avatar' | 'row';

export type SkeletonProps = {
  shape?: SkeletonShape;
  width?: number | string;
  height?: number | string;
  /** Number of repeating units (for shape="line" or "row"). */
  count?: number;
  className?: string;
  style?: CSSProperties;
};

const shimmerStyle: CSSProperties = {
  background:
    'linear-gradient(90deg, var(--surface-2) 0%, var(--line-soft) 50%, var(--surface-2) 100%)',
  backgroundSize: '200% 100%',
  animation: 'skeletonShimmer 1.6s ease-in-out infinite',
};

const shapeStyles: Record<SkeletonShape, CSSProperties> = {
  line: { height: 12, borderRadius: 4, width: '100%' },
  block: { height: 96, borderRadius: 12, width: '100%' },
  avatar: { width: 40, height: 40, borderRadius: '50%' },
  row: { height: 64, borderRadius: 12, width: '100%' },
};

export function Skeleton({
  shape = 'line',
  width,
  height,
  count = 1,
  className,
  style,
}: SkeletonProps) {
  const base = shapeStyles[shape];
  const merged: CSSProperties = {
    ...base,
    ...shimmerStyle,
    ...(width !== undefined ? { width } : null),
    ...(height !== undefined ? { height } : null),
    ...style,
  };

  if (count === 1) {
    return <div className={className} style={merged} aria-hidden="true" />;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={className} style={merged} />
      ))}
    </div>
  );
}
