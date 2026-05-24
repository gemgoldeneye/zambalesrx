// Single source of truth for refill status logic.
// If "due" definition ever changes, it changes here only.

import { daysFromNow } from '@/mocks/data';
import type { RefillStatus } from '@/mocks/types';

export const refillStatus = (refillDue: string): RefillStatus => {
  const diff = daysFromNow(refillDue);
  if (diff < 0) return 'overdue';
  if (diff <= 3) return 'due';
  if (diff <= 7) return 'soon';
  return 'ok';
};

export const refillDaysLabel = (diff: number): string => {
  if (diff < 0) return `${Math.abs(diff)} days overdue`;
  if (diff === 0) return 'Due today';
  return `Refill in ${diff} days`;
};

export const refillStatusLabel = (status: RefillStatus): string =>
  ({
    overdue: 'Overdue',
    due: 'Due',
    soon: 'Soon',
    ok: 'OK',
  })[status];
