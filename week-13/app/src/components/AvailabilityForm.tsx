import { FormEvent } from 'react';

// Part 3 of 3 (Week 12 contract): the UI. This form only collects the four inputs of the contract.
interface Props {
  now: string;
  start: string;
  durationMinutes: string;
  blocked: boolean;
  onBlockedChange: (v: boolean) => void;
  onNowChange: (v: string) => void;
  onStartChange: (v: string) => void;
  onDurationChange: (v: string) => void;
  onSubmit: () => void;
}

export default function AvailabilityForm(props: Props) {
  const { now, start, durationMinutes, blocked, onBlockedChange, onNowChange, onStartChange, onDurationChange, onSubmit } = props;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit();
  }

  // The fields are text inputs on purpose: the checker, not the browser, decides what is valid (SC6).
  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="now">Current time (HH:MM)</label>
        <input id="now" type="text" inputMode="numeric" autoComplete="off" value={now} onChange={(e) => onNowChange(e.target.value)} />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="start">Start (HH:MM)</label>
          <input id="start" type="text" inputMode="numeric" autoComplete="off" placeholder="11:30" value={start} onChange={(e) => onStartChange(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="duration">Duration (minutes)</label>
          <input id="duration" type="text" inputMode="numeric" autoComplete="off" placeholder="60" value={durationMinutes} onChange={(e) => onDurationChange(e.target.value)} />
        </div>
      </div>
      <label className="checkbox" htmlFor="blocked">
        <input id="blocked" type="checkbox" checked={blocked} onChange={(e) => onBlockedChange(e.target.checked)} />
        Room is blocked
      </label>
      <button type="submit">Check availability</button>
    </form>
  );
}
