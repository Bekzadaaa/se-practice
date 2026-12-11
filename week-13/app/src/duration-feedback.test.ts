import { describe, test, expect } from 'vitest';
import { checkRequest } from './checker';
import { ROOMS } from './data/rooms';

// Week 13, Issue #16: pin the 121-minute message and the booking decisions around it.
// Fixed data (README 3.1): room A-101, B1 10:00-11:00, B2 14:00-15:00, now 09:00, not blocked.
const room = ROOMS[0];
const frozen = JSON.stringify(room.bookings);
const run = (start: string, durationMinutes: string, roomBlocked = false) =>
  checkRequest({ start, durationMinutes, now: '09:00', roomBlocked, bookings: room.bookings, roomCode: 'A-101' });

describe('Week 13 regression: the 121-minute feedback (C1-C7)', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const r = run('11:30', '121');
    expect(r.reasonCode).toBe('too_long');
    expect(r.isAvailable).toBe(false);
    expect(r.message).toContain('at most 120 minutes');
    expect(r.message).toContain('121 minutes');
    expect(r.message).toMatch(/Choose 120 minutes or less/);
  });
  test('C2: 120 minutes, the limit, is still available', () => {
    const r = run('11:30', '120');
    expect([r.isAvailable, r.reasonCode]).toEqual([true, 'available']);
  });
  test('C1: 0 minutes is still invalid_time with its own message', () => {
    const r = run('11:30', '0');
    expect(r.reasonCode).toBe('invalid_time');
    expect(r.message).toBe('Enter a duration from 1 to 120 minutes.');
  });
  test('C4-C6: overlap, blocked and the adjacent interval keep their reason codes', () => {
    expect(run('10:30', '60').reasonCode).toBe('overlap');
    expect(run('11:30', '60', true).reasonCode).toBe('room_blocked');
    expect(run('13:00', '60').reasonCode).toBe('available');
  });
  test('C7: after C1-C6 the bookings are still exactly B1 and B2', () => {
    for (const [s, d, b] of [['11:30', '0', false], ['11:30', '120', false], ['11:30', '121', false], ['10:30', '60', false], ['11:30', '60', true], ['13:00', '60', false]] as const) run(s, d, b);
    expect(JSON.stringify(room.bookings)).toBe(frozen);
    expect(room.bookings.map((b) => [b.id, b.start, b.end])).toEqual([['B1', 600, 660], ['B2', 840, 900]]);
  });
  test('C3 edge: 720 minutes names 720 and advises shorter bookings, never two', () => {
    const r = run('12:00', ' 720 ');
    expect(r.reasonCode).toBe('too_long');
    expect(r.message.startsWith('720 minutes is too long')).toBe(true);
    expect(r.message).toContain('shorter bookings');
    expect(r.message).not.toContain('two bookings');
  });
});
