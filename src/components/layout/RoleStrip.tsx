// RoleStrip — 3px accent on the left edge that re-colors per active role.
// Reads from the session store so any role change anywhere updates instantly.

import { useSession } from '@/lib/store';
import type { Role } from '@/mocks/types';

const ROLE_ACCENTS: Record<Role, string> = {
  physician: 'var(--acc-physician)',
  facility: 'var(--acc-facility)',
  pharmacist: 'var(--acc-pharm)',
  bhw: 'var(--acc-bhw)',
  government: 'var(--acc-gov)',
  patient: 'var(--acc-patient)',
};

export const roleAccent = (role: Role): string => ROLE_ACCENTS[role];

export function RoleStrip() {
  const role = useSession((s) => s.role);
  return (
    <div
      className="role-strip"
      style={{ background: roleAccent(role) }}
      aria-hidden="true"
    />
  );
}
