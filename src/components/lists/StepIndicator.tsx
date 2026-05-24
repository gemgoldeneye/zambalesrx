// StepIndicator — horizontal stepper for multi-step flows (Prescribe wizard).
// Past steps clickable; current step highlighted; future steps disabled.

import { Fragment } from 'react';
import { Icon } from '@/components/ui';

export type Step = {
  id: string;
  label: string;
  hint?: string;
};

export type StepIndicatorProps = {
  steps: Step[];
  /** Zero-based index of the current step. */
  current: number;
  onSelect?: (index: number) => void;
};

export function StepIndicator({ steps, current, onSelect }: StepIndicatorProps) {
  return (
    <ol
      aria-label="Progress"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        padding: '0 4px',
        margin: 0,
        listStyle: 'none',
      }}
    >
      {steps.map((s, i) => {
        const past = i < current;
        const active = i === current;
        const future = i > current;
        const clickable = !future && onSelect != null && !active;

        return (
          <Fragment key={s.id}>
            <li
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px' }}
              aria-current={active ? 'step' : undefined}
            >
              <button
                type="button"
                disabled={!clickable}
                onClick={clickable ? () => onSelect?.(i) : undefined}
                aria-label={`Step ${i + 1}: ${s.label}${active ? ' (current)' : past ? ' (complete)' : ''}`}
                style={{
                  all: 'unset',
                  cursor: clickable ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: future ? 0.5 : 1,
                  transition: 'opacity .2s ease',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: past
                      ? 'var(--teal-700)'
                      : active
                        ? 'var(--teal-50)'
                        : 'var(--surface-2)',
                    color: past ? '#fff' : active ? 'var(--teal-800)' : 'var(--ink-500)',
                    border: active ? '1px solid var(--teal-600)' : '1px solid transparent',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    transition:
                      'background-color .22s ease, color .22s ease, border-color .22s ease',
                  }}
                >
                  {past ? (
                    <span className="chip-slide-in" style={{ display: 'inline-flex' }}>
                      <Icon name="check" size={12} />
                    </span>
                  ) : (
                    i + 1
                  )}
                </span>
                <div style={{ textAlign: 'left' }}>
                  <div
                    style={{
                      fontWeight: active ? 600 : 500,
                      fontSize: 13,
                      color: active ? 'var(--ink-900)' : 'var(--ink-500)',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </button>
            </li>
            {i < steps.length - 1 && (
              <div
                aria-hidden="true"
                style={{
                  flex: 1,
                  height: 1,
                  background: 'var(--line)',
                  margin: '0 4px',
                }}
              />
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
