export interface Interval {
  start: number; // minutes after midnight, included
  end: number; // minutes after midnight, excluded
}

export interface BookingRequest<B extends Interval = Interval> {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: B[];
}

export const MAX_DURATION = 120;
export const DAY_END = 1440;

// One code per broken rule, in the order the reasons are shown on the page.
export type Violation =
  | 'outside-day' // AC1
  | 'end-not-after-start' // AC1
  | 'not-in-future' // AC1
  | 'too-long' // AC2
  | 'blocked' // AC3
  | 'overlap'; // AC4

export interface Evaluation<B extends Interval> {
  violations: Violation[];
  conflicts: B[];
}

// The only place the AC1–AC4 rules are written. Pure: reads the request, never changes it (AC5).
// The AC1 checks are "not (what must hold)", so a NaN time breaks a rule instead of slipping past it.
export function evaluateBooking<B extends Interval>({ start, end, now, blocked, bookings }: BookingRequest<B>): Evaluation<B> {
  const violations: Violation[] = [];
  if (!(0 <= start && end <= DAY_END)) violations.push('outside-day');
  if (!(start < end)) violations.push('end-not-after-start');
  if (!(start > now)) violations.push('not-in-future');
  if (end - start > MAX_DURATION) violations.push('too-long');
  if (blocked) violations.push('blocked');
  const conflicts = bookings.filter((b) => start < b.end && end > b.start);
  if (conflicts.length > 0) violations.push('overlap');
  return { violations, conflicts };
}

// The reason codes of the Week 11 "Explain availability" feature. They come from this file,
// never from a model: the checker decides, the model only explains.
export const REASON_CODES = ['available', 'invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap'] as const;
export type ReasonCode = (typeof REASON_CODES)[number];

// One reason code per request: the first broken rule, in the order of the acceptance contract
// (AC1 time, AC1 past, AC2 length, AC3 blocked, AC4 overlap), or 'available' when none is broken.
// It reads the same evaluateBooking() as canBook, so the rules are still written in one place.
export function availabilityReason(request: BookingRequest): ReasonCode {
  const { violations } = evaluateBooking(request);
  if (violations.includes('outside-day') || violations.includes('end-not-after-start')) return 'invalid_time';
  if (violations.includes('not-in-future')) return 'past_time';
  if (violations.includes('too-long')) return 'too_long';
  if (violations.includes('blocked')) return 'room_blocked';
  if (violations.includes('overlap')) return 'overlap';
  return 'available';
}

// Available exactly when no rule is broken.
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
