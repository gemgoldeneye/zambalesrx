// Chip — small status / metadata pill.
// Variants ride the .chip / .chip.warn / .chip.danger / .chip.ok / .chip.muted
// classes from styles/components.css.

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type ChipVariant = 'default' | 'warn' | 'danger' | 'ok' | 'muted';

export type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: ChipVariant;
  /** Leading colored dot (uses currentColor). */
  dot?: boolean;
  /** Leading icon. */
  icon?: IconName;
  children: ReactNode;
};

const variantClass = (v: ChipVariant): string =>
  v === 'default' ? 'chip' : `chip ${v}`;

export function Chip({
  variant = 'default',
  dot,
  icon,
  children,
  className,
  style,
  ...rest
}: ChipProps) {
  const cls = `${variantClass(variant)}${className ? ` ${className}` : ''}`;
  const styles: CSSProperties = { ...style };
  return (
    <span className={cls} style={styles} {...rest}>
      {dot && <span className="chip-dot" aria-hidden />}
      {icon && <Icon name={icon} size={11} />}
      {children}
    </span>
  );
}
