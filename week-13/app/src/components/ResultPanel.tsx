import type { CheckOutput } from '../checker';

interface Props {
  result: CheckOutput | null;
}

// Shows isAvailable, reasonCode and message. The message is put in as plain text (React escapes
// it), never as HTML, so what the student typed cannot become markup.
export default function ResultPanel({ result }: Props) {
  if (!result) {
    return (
      <section className="card result result-empty" aria-live="polite">
        <p className="muted">Enter a start and a duration, then press “Check availability”.</p>
      </section>
    );
  }

  return (
    <section className={`card result ${result.isAvailable ? 'result-ok' : 'result-bad'}`} aria-live="polite" data-is-available={String(result.isAvailable)}>
      <p className="decision">{result.isAvailable ? 'Available' : 'Unavailable'}</p>
      <p className="reason-code">
        reasonCode: <code>{result.reasonCode}</code>
      </p>
      <p className="message">{result.message}</p>
    </section>
  );
}
