// Part 2 of 3 (Week 12 contract): the AVAILABILITY CALCULATION. It joins validation.ts and the
// booking rules of booking.ts into the contract of README 3.2: isAvailable, reasonCode, message.
// No rule is written here: the rules (and their order) stay in booking.ts. It never changes the
// bookings it is given (SC5) and it knows nothing about the page.
import { availabilityReason, evaluateBooking, MAX_DURATION, type ReasonCode } from './booking';
import { validateInputs, type RawInput } from './validation';
import { formatTime } from './utils/time';
import type { Booking } from './types';

export interface CheckInput extends RawInput {
  roomBlocked: boolean;
  bookings: readonly Booking[];
  roomCode?: string; // for the messages, "A-101"
}

export interface CheckOutput {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
  // The request in minutes, when the input could be read. The page uses it for the explanation button.
  request: { start: number; end: number } | null;
}

export function checkRequest(input: CheckInput): CheckOutput {
  const room = input.roomCode ?? 'A-101';
  const parsed = validateInputs(input);
  if (!parsed.ok) return { isAvailable: false, reasonCode: 'invalid_time', message: parsed.message, request: null };

  const { startMinutes: start, durationMinutes, nowMinutes: now } = parsed.value;
  const end = start + durationMinutes;
  const bookingRequest = { start, end, now, blocked: input.roomBlocked, bookings: [...input.bookings] };
  const reasonCode = availabilityReason(bookingRequest);
  const request = { start, end };

  switch (reasonCode) {
    case 'invalid_time':
      return { isAvailable: false, reasonCode, message: 'The booking would end after 24:00. Choose an earlier start or a shorter duration.', request };
    case 'past_time':
      return { isAvailable: false, reasonCode, message: 'Choose a start time later than now.', request };
    case 'too_long':
      // Week 13: say what was entered, the limit and what to do. durationMinutes is the parsed whole
      // number from validation.ts, never the raw text, so nothing the student typed is echoed (SC6).
      return {
        isAvailable: false,
        reasonCode,
        message: `${durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION} minutes. Choose ${MAX_DURATION} minutes or less, or split it into shorter bookings.`,
        request,
      };
    case 'room_blocked':
      return { isAvailable: false, reasonCode, message: `Room ${room} is blocked.`, request };
    case 'overlap': {
      const [first] = evaluateBooking(bookingRequest).conflicts;
      return { isAvailable: false, reasonCode, message: `Overlaps the booking ${formatTime(first.start)}-${formatTime(first.end)}.`, request };
    }
    default:
      return { isAvailable: true, reasonCode, message: `Room ${room} is available ${formatTime(start)}-${formatTime(end)}.`, request };
  }
}
