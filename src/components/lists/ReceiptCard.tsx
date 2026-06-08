// ReceiptCard — the prescription receipt chrome.
// Perforated dashed top + bottom borders; header / body / footer slots.

import type { ReactNode } from 'react';

export type ReceiptCardProps = {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

export function ReceiptCard({ header, children, footer }: ReceiptCardProps) {
  return (
    <article
      aria-label="Prescription receipt"
      style={{
        background: 'var(--surface)',
        borderRadius: 14,
        border: '1px solid var(--line)',
        boxShadow: 'var(--sh-2)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '24px 30px 20px',
          background: 'linear-gradient(180deg, var(--teal-50), transparent)',
          borderBottom: '2px dashed var(--teal-100)',
        }}
      >
        {header}
      </div>

      <div>{children}</div>

      {footer && (
        <div
          style={{
            padding: '20px 30px',
            borderTop: '2px dashed var(--line)',
          }}
        >
          {footer}
        </div>
      )}
    </article>
  );
}
