// Single source of truth for store holiday status & closure warnings.
export const STORE_REOPEN_TIMESTAMP = Date.UTC(2027, 0, 4, 9, 0, 0);
export const STORE_REOPEN_LABEL = 'Monday 4th January 2027 (9:00am GMT)';

// Sales are LIVE. Set to true only if you want to hard-pause checkout again.
export const STORE_PAUSED = false;

// Maximum allowed order total per checkout (£ GBP). Set to null/Infinity when ready to lift.
export const MAX_ORDER_TOTAL_GBP = 200;

// Pending-approval products hidden from storefront, collections, sitemap, and checkout until approved.
export const DRAFT_PRODUCT_HANDLES = new Set<string>([
  'back-english-farmers-hoodie',
  'back-english-farmers-t-shirt',
  'back-english-farmers-cap',
  'back-english-farmers-mug',
  'back-english-farmers-leg-joggers',
  'back-english-farmers-cuffed-joggers',
  'free-speech-hoodie',
  'free-speech-t-shirt',
  'free-speech-cap',
  'free-speech-mug',
  'free-speech-leg-joggers',
  'free-speech-cuffed-joggers',
]);

export function isStorePaused(now: number = Date.now()): boolean {
  return STORE_PAUSED && now < STORE_REOPEN_TIMESTAMP;
}

/** True while supplier Christmas/New Year closure dates still apply (auto-hides on 4 Jan 2027 09:00 GMT). */
export function isHolidayScheduleActive(now: number = Date.now()): boolean {
  return now < STORE_REOPEN_TIMESTAMP;
}
