// Part 1 of 3 (Week 12 contract): VALIDATION. Turns what the student typed into numbers,
// or says why it cannot. It knows nothing about bookings, rooms or the booking rules.

export interface RawInput {
  start: string; // "HH:MM"
  durationMinutes: string; // a whole number of minutes, typed as text on purpose
  now: string; // "HH:MM"
}

export interface ParsedInput {
  startMinutes: number;
  durationMinutes: number;
  nowMinutes: number;
}

export type Validation = { ok: true; value: ParsedInput } | { ok: false; message: string };

const CLOCK = /^([01]\d|2[0-3]):([0-5]\d)$/;
const WHOLE_NUMBER = /^-?\d{1,6}$/;

// "HH:MM" (00:00-23:59) -> minutes after midnight, or null when it is not that shape.
export function parseClock(text: string): number | null {
  const m = CLOCK.exec(text.trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// A whole number of minutes, or null. "abc", "1.5", "" and "<img ...>" are all null.
export function parseDuration(text: string): number | null {
  const t = text.trim();
  return WHOLE_NUMBER.test(t) ? Number(t) : null;
}

export const DURATION_MESSAGE = 'Enter a duration from 1 to 120 minutes.';
export const CLOCK_MESSAGE = 'Enter the time as HH:MM, for example 11:30.';

// Every problem here becomes the reason code invalid_time. A duration of 0 or less is also
// caught here, so the message can say what to type; a duration over 120 is NOT: that is the
// booking rule too_long, decided in booking.ts.
export function validateInputs(raw: RawInput): Validation {
  const startMinutes = parseClock(raw.start);
  const nowMinutes = parseClock(raw.now);
  if (startMinutes === null || nowMinutes === null) return { ok: false, message: CLOCK_MESSAGE };
  const durationMinutes = parseDuration(raw.durationMinutes);
  if (durationMinutes === null || durationMinutes <= 0) return { ok: false, message: DURATION_MESSAGE };
  return { ok: true, value: { startMinutes, durationMinutes, nowMinutes } };
}
