import { memo } from 'react';

export interface ShotSignal {
  id: number;
  text: string;
}

export const SignalFeed = memo(function SignalFeed({ signals }: { signals: ShotSignal[] }) {
  if (signals.length === 0) return null;
  return (
    <div className="arena-signals" aria-live="polite">
      {signals.map((signal) => (
        <p key={signal.id} className="arena-signal">
          {signal.text}
        </p>
      ))}
    </div>
  );
});
