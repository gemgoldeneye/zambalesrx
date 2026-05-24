// BarangayGroupCard — village header + count + action + list of children.
// Used on the BHW screen.

import type { ReactNode } from 'react';
import { Card, Icon } from '@/components/ui';

export type BarangayGroupCardProps = {
  /** "Capandanan, Lingayen" */
  barangay: string;
  /** Members count for the subline. */
  count: number;
  /** Right-side action — typically a `<Button>` (Scan during visit). */
  action?: ReactNode;
  children: ReactNode;
};

export function BarangayGroupCard({
  barangay,
  count,
  action,
  children,
}: BarangayGroupCardProps) {
  return (
    <Card flush>
      <div
        style={{
          padding: '14px 22px',
          borderBottom: '1px solid var(--line-soft)',
          background: 'linear-gradient(180deg, var(--surface-2), transparent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
          <Icon name="village" size={18} color="var(--acc-bhw)" />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3 }}>
              Barangay {barangay}
            </div>
            <div className="tiny" style={{ marginTop: 2 }}>
              {count} resident{count === 1 ? '' : 's'} on follow-up
            </div>
          </div>
        </div>
        {action}
      </div>
      <div>{children}</div>
    </Card>
  );
}
