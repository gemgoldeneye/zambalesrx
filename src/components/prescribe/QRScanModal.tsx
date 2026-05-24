// QRScanModal — overlay with dashed scan square and pulsing line.
// Focus-trapped, ESC-closeable, click-outside-to-close.

import { useEffect, useRef } from 'react';
import { Button, Icon } from '@/components/ui';
import { useT } from '@/i18n';

export type QRScanModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called when the (mock) scan completes — currently fires after 1.8 s for demo. */
  onScan?: (payload: string) => void;
};

export function QRScanModal({ open, onClose, onScan }: QRScanModalProps) {
  const t = useT();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocus.current = (document.activeElement as HTMLElement) ?? null;
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);

    // Demo "auto-scan" — fires once after the user has had a moment to see the modal.
    const scanTimer = onScan
      ? setTimeout(() => onScan('demo-scan-rx-184321'), 2200)
      : undefined;

    return () => {
      document.removeEventListener('keydown', onKey);
      if (scanTimer) clearTimeout(scanTimer);
      previousFocus.current?.focus();
    };
  }, [open, onClose, onScan]);

  if (!open) return null;

  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(20,32,29,0.5)',
        zIndex: 100,
        display: 'grid',
        placeItems: 'center',
        padding: 24,
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
        aria-describedby="qr-modal-desc"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="card"
        style={{
          width: 'min(360px, 100%)',
          padding: 22,
          textAlign: 'center',
          boxShadow: 'var(--sh-3)',
          outline: 'none',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            width: 56,
            height: 56,
            borderRadius: 14,
            background: 'var(--teal-50)',
            color: 'var(--teal-700)',
            placeItems: 'center',
          }}
        >
          <Icon name="qr" size={28} color="var(--teal-700)" label={t.qrModal.scannerLabel} />
        </div>
        <h3 className="h3" id="qr-modal-title" style={{ marginTop: 12 }}>
          {t.qrModal.title}
        </h3>
        <div className="tiny" id="qr-modal-desc" style={{ marginTop: 8 }}>
          {t.qrModal.description}
        </div>

        <div
          aria-hidden="true"
          style={{
            aspectRatio: '1',
            border: '2px dashed var(--teal-600)',
            borderRadius: 14,
            position: 'relative',
            overflow: 'hidden',
            margin: '18px 0',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,.4))',
            }}
          />
          <div
            className="scan-sweep"
            style={{
              position: 'absolute',
              left: 20,
              right: 20,
              top: 0,
              height: 2,
              background:
                'linear-gradient(90deg, transparent, var(--teal-500) 50%, transparent)',
              boxShadow: '0 0 18px var(--teal-500)',
              willChange: 'transform, opacity',
            }}
          />
        </div>

        <Button variant="ghost" onClick={onClose} style={{ width: '100%' }}>
          {t.qrModal.cancel}
        </Button>
      </div>
    </div>
  );
}
