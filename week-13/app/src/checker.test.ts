import { describe, test, expect } from 'vitest';
import { checkRequest, type CheckInput } from './checker';
import { parseClock, parseDuration, validateInputs } from './validation';
import { ROOMS } from './data/rooms';

// The fixed data of the Week 12 contract (README 3.1): room A-101, B1 10:00-11:00, B2 14:00-15:00,
// now 09:00, not blocked unless a case says yes. The bookings are the ones the page holds.
const room = ROOMS[0];
const frozen = JSON.stringify(room.bookings);

function run(start: string, durationMinutes: string, roomBlocked = false, now = '09:00') {
  const input: CheckInput = { start, durationMinutes, roomBlocked, now, bookings: room.bookings, roomCode: 'A-101' };
  return checkRequest(input);
}

describe('the eight cases T1-T8 of the contract (README 3.5)', () => {
  test('T1 valid free interval: 11:30, 60 min -> Available, available', () => {
    const r = run('11:30', '60');
    expect([r.isAvailable, r.reasonCode]).toEqual([true, 'available']);
    expect(r.message).toBe('Room A-101 is available 11:30-12:30.');
  });
  test('T2 overlap with an existing booking: 10:30, 60 min -> Unavailable, overlap', () => {
    const r = run('10:30', '60');
    expect([r.isAvailable, r.reasonCode]).toEqual([false, 'overlap']);
    expect(r.message).toBe('Overlaps the booking 10:00-11:00.');
  });
  test('T3 blocked room: 11:30, 60 min, blocked -> Unavailable, room_blocked', () => {
    const r = run('11:30', '60', true);
    expect([r.isAvailable, r.reasonCode]).toEqual([false, 'room_blocked']);
    expect(r.message).toBe('Room A-101 is blocked.');
  });
  test('T4 duration = 0: 11:30, 0 min -> invalid_time', () => {
    const r = run('11:30', '0');
    expect([r.isAvailable, r.reasonCode]).toEqual([false, 'invalid_time']);
    expect(r.message).toBe('Enter a duration from 1 to 120 minutes.');
  });
  test('T5 duration = 121: 11:30, 121 min -> too_long', () => {
    const r = run('11:30', '121');
    expect([r.isAvailable, r.reasonCode]).toEqual([false, 'too_long']);
    expect(r.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into shorter bookings.');
  });
  test('T6 past start time: 08:00, 30 min -> past_time', () => {
    const r = run('08:00', '30');
    expect([r.isAvailable, r.reasonCode]).toEqual([false, 'past_time']);
    expect(r.message).toBe('Choose a start time later than now.');
  });
  test('T7 adjacent, non-overlapping: 13:00, 60 min ends when B2 starts -> Available, available', () => {
    const r = run('13:00', '60');
    expect([r.isAvailable, r.reasonCode]).toEqual([true, 'available']);
  });
  test('T8 booking data unchanged: after T1-T7 the bookings are still exactly B1 and B2', () => {
    for (const [s, d, b] of [['11:30', '60', false], ['10:30', '60', false], ['11:30', '60', true], ['11:30', '0', false], ['11:30', '121', false], ['08:00', '30', false], ['13:00', '60', false]] as const) run(s, d, b);
    expect(JSON.stringify(room.bookings)).toBe(frozen);
    expect(room.bookings.map((b) => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
  });
});

describe('SC1-SC6 beyond the eight cases', () => {
  test('SC1: a start equal to now is past_time (start <= now)', () => {
    expect(run('09:00', '30').reasonCode).toBe('past_time');
    expect(run('09:01', '30').reasonCode).toBe('available');
  });
  test('SC2: 120 minutes is allowed, 121 is not; a negative or fractional duration is invalid_time', () => {
    expect(run('11:30', '120').reasonCode).toBe('available');
    expect(run('11:30', '-5').reasonCode).toBe('invalid_time');
    expect(run('11:30', '1.5').reasonCode).toBe('invalid_time');
  });
  test('SC2: an end after 24:00 is invalid_time, before too_long (the order of the contract)', () => {
    expect(run('23:30', '60').reasonCode).toBe('invalid_time');
    expect(run('23:00', '121').reasonCode).toBe('invalid_time');
    expect(run('22:00', '120').reasonCode).toBe('available');
  });
  test('SC3: touching bookings do not overlap, one minute inside does (both ends of B1 and B2)', () => {
    expect(run('11:00', '60').reasonCode).toBe('available'); // starts when B1 ends
    expect(run('09:30', '30').reasonCode).toBe('available'); // ends when B1 starts
    expect(run('09:30', '31').reasonCode).toBe('overlap');
    expect(run('14:59', '10').reasonCode).toBe('overlap'); // inside B2
    expect(run('15:00', '30').reasonCode).toBe('available'); // starts when B2 ends
  });
  test('SC4 and the order: a blocked room that is also in the past says past_time first', () => {
    expect(run('08:00', '30', true).reasonCode).toBe('past_time');
    expect(run('10:30', '60', true).reasonCode).toBe('room_blocked');
  });
  test('SC6: hostile or malformed input is invalid_time with a plain message, never an exception', () => {
    for (const bad of ['abc', '', ' ', '<img src=x onerror=alert(1)>', '1e3', '12abc', '0x10', 'NaN', '99999999']) {
      const r = run('11:30', bad);
      expect(r.reasonCode).toBe('invalid_time');
      expect(r.isAvailable).toBe(false);
      expect(r.message).not.toContain('<');
    }
    for (const badStart of ['25:00', '11:60', '1130', 'noon', '<b>']) expect(run(badStart, '60').reasonCode).toBe('invalid_time');
    expect(run('11:30', '60', false, 'late').reasonCode).toBe('invalid_time');
  });
  test('SC6: a message never contains what the student typed', () => {
    const payload = '<img src=x onerror=alert(1)>';
    expect(run('11:30', payload).message).not.toContain('img');
    expect(run(payload, '60').message).not.toContain('img');
  });
  test('the six reason codes are all reachable', () => {
    const seen = new Set([run('11:30', '60'), run('10:30', '60'), run('11:30', '60', true), run('11:30', '0'), run('11:30', '121'), run('08:00', '30')].map((r) => r.reasonCode));
    expect([...seen].sort()).toEqual(['available', 'invalid_time', 'overlap', 'past_time', 'room_blocked', 'too_long']);
  });
});

describe('validation.ts on its own', () => {
  test('parseClock accepts 00:00-23:59 only', () => {
    expect([parseClock('00:00'), parseClock('09:05'), parseClock('23:59')]).toEqual([0, 545, 1439]);
    expect([parseClock('24:00'), parseClock('9:05'), parseClock('09:5'), parseClock('')]).toEqual([null, null, null, null]);
  });
  test('parseDuration accepts whole numbers only', () => {
    expect([parseDuration('60'), parseDuration(' 7 '), parseDuration('-5'), parseDuration('0')]).toEqual([60, 7, -5, 0]);
    expect([parseDuration('1.5'), parseDuration('abc'), parseDuration('')]).toEqual([null, null, null]);
  });
  test('validateInputs does not judge a duration over 120: that is the rule too_long', () => {
    expect(validateInputs({ start: '11:30', durationMinutes: '121', now: '09:00' }).ok).toBe(true);
  });
});
