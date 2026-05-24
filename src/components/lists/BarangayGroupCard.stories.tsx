import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarangayGroupCard } from './BarangayGroupCard';
import { Avatar, Button, StatusPill } from '@/components/ui';
import { REFILL_ALERTS, findPatient, findMed } from '@/mocks/data';

const meta: Meta<typeof BarangayGroupCard> = {
  title: 'Molecules/BarangayGroupCard',
  component: BarangayGroupCard,
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj<typeof BarangayGroupCard>;

const rows = REFILL_ALERTS.slice(0, 3)
  .map((a) => {
    const p = findPatient(a.patientId);
    const m = findMed(a.medId);
    return p && m ? { a, p, m } : null;
  })
  .filter((x): x is NonNullable<typeof x> => x != null);

export const Default: Story = {
  args: {
    barangay: 'Capandanan, Lingayen',
    count: rows.length,
    action: (
      <Button variant="soft" size="sm" icon="qr">
        Scan during visit
      </Button>
    ),
    children: (
      <>
        {rows.map(({ a, p, m }, i) => (
          <div
            key={p.id + m.id}
            style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr 1fr auto',
              gap: 16,
              alignItems: 'center',
              padding: '14px 22px',
              borderTop: i > 0 ? '1px solid var(--line-soft)' : undefined,
            }}
          >
            <Avatar emoji={p.photo} size={44} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                {p.firstName} {p.lastName}
              </div>
              <div className="tiny mono" style={{ marginTop: 2 }}>
                {p.contact}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                {m.generic} {m.dose}
              </div>
              <div className="tiny" style={{ marginTop: 2 }}>
                <span className="tabular">
                  {a.rx.perDay}×/day × {a.rx.days}d
                </span>
              </div>
            </div>
            <StatusPill status={a.status} days={a.diff} uppercase />
          </div>
        ))}
      </>
    ),
  },
};
