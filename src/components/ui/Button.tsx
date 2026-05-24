// Button — primary | ghost | soft × sm | default | lg.
// Composes the .btn-* classes from styles/components.css to preserve the
// prototype's exact visuals while exposing a typed React API.
//
// For navigation, use `<Link className={buttonClass({...})}>` from react-router
// rather than overloading this component with polymorphism.

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export type ButtonVariant = 'primary' | 'ghost' | 'soft';
export type ButtonSize = 'sm' | 'default' | 'lg';

export type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const buttonClass = ({
  variant = 'primary',
  size = 'default',
}: ButtonStyleProps = {}): string => {
  const sizeClass = size === 'default' ? '' : ` btn-${size}`;
  return `btn btn-${variant}${sizeClass}`;
};

type BaseProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleProps;

type WithIconOnly =
  | {
      iconOnly: true;
      icon: IconName;
      'aria-label': string;
      iconRight?: never;
      children?: never;
    }
  | {
      iconOnly?: false;
      icon?: IconName;
      iconRight?: IconName;
      children: ReactNode;
      'aria-label'?: string;
    };

export type ButtonProps = BaseProps & WithIconOnly;

const iconSizeFor = (size: ButtonSize): number =>
  size === 'sm' ? 12 : size === 'lg' ? 16 : 14;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'default',
    icon,
    iconRight,
    iconOnly,
    children,
    className,
    style,
    type = 'button',
    ...rest
  },
  ref,
) {
  const iconSize = iconSizeFor(size);
  const cls = `${buttonClass({ variant, size })}${className ? ` ${className}` : ''}`;

  // Icon-only buttons keep ≥44×44 hit area regardless of visual size.
  const iconOnlyStyle = iconOnly
    ? { minWidth: 44, minHeight: 44, padding: 0, ...style }
    : style;

  return (
    <button ref={ref} type={type} className={cls} style={iconOnlyStyle} {...rest}>
      {icon && <Icon name={icon} size={iconSize} />}
      {!iconOnly && children}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </button>
  );
});
