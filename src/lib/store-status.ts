// Single source of truth for temporary holiday sales pause.
// Automatically re-enables orders and payments on Monday 4th January 2027 at 09:00 GMT.
export const STORE_REOPEN_TIMESTAMP = Date.UTC(2027, 0, 4, 9, 0, 0);
export const STORE_REOPEN_LABEL = 'Monday 4th January 2027 (9:00am GMT)';

export function isStorePaused(now: number = Date.now()): boolean {
  return now < STORE_REOPEN_TIMESTAMP;
}
