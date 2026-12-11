import { useState } from 'react';
import {
  explainAvailability,
  mockAdapter,
  mockFailingAdapter,
  mockHangingAdapter,
  type ExplainAdapter,
  type ExplainInput,
  type ExplainResult,
} from '../explain';

// The adapters the page can use. All of them are mocks: no network, no key.
const ADAPTERS: Record<string, { label: string; adapter: ExplainAdapter }> = {
  ok: { label: 'Mock adapter (works)', adapter: mockAdapter },
  fail: { label: 'Simulate API failure', adapter: mockFailingAdapter },
  hang: { label: 'Simulate timeout (no answer)', adapter: mockHangingAdapter },
};

interface Props {
  // What the checker decided. The panel only reads it: it never computes or changes availability.
  context: ExplainInput;
}

const FALLBACK_WHY = {
  timeout: 'the explanation service did not answer in time',
  error: 'the explanation service failed',
  invalid_output: 'the generated text was rejected by the checks',
} as const;

export default function ExplainPanel({ context }: Props) {
  const [adapterKey, setAdapterKey] = useState('ok');
  const [busy, setBusy] = useState(false);
  const [explained, setExplained] = useState<ExplainResult | null>(null);

  async function handleExplain() {
    setBusy(true);
    setExplained(await explainAvailability(context, ADAPTERS[adapterKey].adapter));
    setBusy(false);
  }

  return (
    <section className="card explain" aria-live="polite">
      <div className="explain-controls">
        <button type="button" onClick={handleExplain} disabled={busy}>
          {busy ? 'Explaining…' : 'Explain availability'}
        </button>
        <label className="sr-only" htmlFor="adapter">
          Explanation source
        </label>
        <select id="adapter" value={adapterKey} onChange={(e) => setAdapterKey(e.target.value)} disabled={busy}>
          {Object.entries(ADAPTERS).map(([key, a]) => (
            <option key={key} value={key}>
              {a.label}
            </option>
          ))}
        </select>
      </div>

      {explained?.status === 'rejected' && (
        <p className="explain-error" role="alert">
          The explanation could not be requested: {explained.problems.join('; ')}.
        </p>
      )}

      {explained?.status === 'explained' && (
        <div className={`explain-box ${explained.source === 'fallback' ? 'explain-fallback' : ''}`}>
          <p className="explain-label">
            {explained.source === 'adapter'
              ? 'Generated explanation (mock), not a booking decision'
              : `Standard message instead of a generated explanation (${FALLBACK_WHY[explained.fallbackReason!]}), not a booking decision`}
          </p>
          <p className="explain-text">{explained.explanation}</p>
        </div>
      )}
    </section>
  );
}
