import { useMemo, useState } from 'react';
import RoomSelector from './components/RoomSelector';
import BookingList from './components/BookingList';
import AvailabilityForm from './components/AvailabilityForm';
import ResultPanel from './components/ResultPanel';
import ExplainPanel from './components/ExplainPanel';
import { ROOMS } from './data/rooms';
import { checkRequest, type CheckOutput } from './checker';
import { formatTime } from './utils/time';
import type { ExplainInput } from './explain';

// The campus clock of the contract (README 3.1): 09:00, an input on the page, not the real clock.
const DEFAULT_NOW = '09:00';

export default function App() {
  const [roomId, setRoomId] = useState(ROOMS[0].id);
  const [now, setNow] = useState(DEFAULT_NOW);
  const [start, setStart] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [blocked, setBlocked] = useState(ROOMS[0].blocked);
  const [result, setResult] = useState<CheckOutput | null>(null);
  // What the checker decided, kept for the Explain availability button. Set only in handleCheck.
  const [explainContext, setExplainContext] = useState<ExplainInput | null>(null);
  const [checkNumber, setCheckNumber] = useState(0);

  const room = useMemo(() => ROOMS.find((r) => r.id === roomId)!, [roomId]);

  function handleCheck() {
    // The decision comes from checkRequest (src/checker.ts, rules in src/booking.ts). The bookings are only read.
    const output = checkRequest({ start, durationMinutes, now, roomBlocked: blocked, bookings: room.bookings, roomCode: room.name.split(' ')[0] });
    setResult(output);
    // The explanation feature (Week 11) only receives what the checker decided, and only for a request it can describe.
    const r = output.request;
    setExplainContext(r && r.end <= 1440 ? { roomLabel: room.name, start: formatTime(r.start), end: formatTime(r.end), isAvailable: output.isAvailable, reasonCode: output.reasonCode } : null);
    setCheckNumber((c) => c + 1);
  }

  // Any edit makes the last decision outdated, so it is cleared until the user checks again.
  function edited<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setResult(null);
      setExplainContext(null);
    };
  }

  function handleRoomChange(id: string) {
    setRoomId(id);
    setBlocked(ROOMS.find((r) => r.id === id)!.blocked);
    setResult(null);
    setExplainContext(null);
  }

  return (
    <div className="app">
      <header>
        <h1>Smart Campus Room Availability</h1>
        <p className="muted">Check whether a room is free before you request it. Sample data only.</p>
      </header>
      <main className="layout">
        <div className="column">
          <div className="card">
            <RoomSelector rooms={ROOMS} selectedId={roomId} onChange={handleRoomChange} />
          </div>
          <AvailabilityForm
            now={now}
            start={start}
            durationMinutes={durationMinutes}
            blocked={blocked}
            onBlockedChange={edited(setBlocked)}
            onNowChange={edited(setNow)}
            onStartChange={edited(setStart)}
            onDurationChange={edited(setDurationMinutes)}
            onSubmit={handleCheck}
          />
          <ResultPanel result={result} />
          {explainContext && <ExplainPanel key={checkNumber} context={explainContext} />}
        </div>
        <div className="column">
          <BookingList room={room} />
        </div>
      </main>
    </div>
  );
}
