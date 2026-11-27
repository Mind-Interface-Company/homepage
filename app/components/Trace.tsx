import { signalPath } from "./signal";

const CHANNELS = ["O1", "Oz", "O2", "C3", "C4"];

/** A well of EEG channels with the decoded command. Synthetic signal for illustration. */
export default function Trace({ decoded = "Select" }: { decoded?: string }) {
  return (
    <figure
      className="rounded-md bg-raised px-6 py-4"
      aria-label={`Illustration: five EEG channels, decoded command "${decoded}"`}
    >
      <div className="grid gap-1" aria-hidden="true">
        {CHANNELS.map((ch, i) => (
          <div key={ch} className="grid grid-cols-[44px_1fr] items-center gap-3">
            <span className="font-mono text-data text-muted">{ch}</span>
            <svg viewBox="0 0 400 30" preserveAspectRatio="none" className="block h-[30px] w-full">
              <path
                d={signalPath(7 + i * 31, 400, 15, 9, 3)}
                fill="none"
                stroke="#2e5f5b"
                strokeWidth={1.25}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 flex items-center justify-between border-t border-line pt-3">
        <span className="inline-flex items-center gap-2 text-small text-muted">
          <span className="h-[9px] w-[9px] rounded-full bg-accent" aria-hidden="true" />
          Live
        </span>
        <span className="text-h2 text-accent-ink">{decoded}</span>
      </figcaption>
    </figure>
  );
}
