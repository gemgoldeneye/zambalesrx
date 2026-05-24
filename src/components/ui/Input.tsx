// Input — text field with optional leading icon + trailing slot.
// Composes the `.field-input` class from styles/components.css.

import {
  forwardRef,
  useId,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Icon, type IconName } from './Icon';

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'children'
> & {
  /** Visible text label. Required for accessibility unless `aria-label` is set. */
  label?: string;
  leadingIcon?: IconName;
  /** Trailing content — typically a `<Button iconOnly>` for clear / submit. */
  trailing?: ReactNode;
  /** Optional helper text below the field. */
  help?: ReactNode;
  /** Visual height. */
  height?: number;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    leadingIcon,
    trailing,
    help,
    height,
    id: idProp,
    className,
    style,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const fieldStyle: CSSProperties = {
    paddingLeft: leadingIcon ? 44 : undefined,
    paddingRight: trailing ? 56 : undefined,
    height,
    ...style,
  };

  return (
    <div style={{ width: '100%' }}>
      {label && (
        <label
          htmlFor={id}
          className="eyebrow"
          style={{ display: 'block', marginBottom: 6 }}
        >
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {leadingIcon && (
          <Icon
            name={leadingIcon}
            size={18}
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-400)',
              pointerEvents: 'none',
            }}
          />
        )}
        <input
          ref={ref}
          id={id}
          className={`field-input${className ? ` ${className}` : ''}`}
          style={fieldStyle}
          {...rest}
        />
        {trailing && (
          <div
            style={{
              position: 'absolute',
              right: 6,
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            {trailing}
          </div>
        )}
      </div>
      {help && (
        <div className="tiny" style={{ marginTop: 6 }}>
          {help}
        </div>
      )}
    </div>
  );
});
