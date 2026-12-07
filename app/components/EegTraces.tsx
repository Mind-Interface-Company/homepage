// Illustrative EEG traces (not a real recording).
const traces = [
  { ch: "C3", d: "M0 14 L20 11 L40 17 L60 8 L80 19 L100 12 L120 15 L140 5 L160 21 L180 13 L200 16 L220 9 L240 18 L260 11 L280 15 L300 7 L320 20 L340 12 L360 16 L380 10 L400 14" },
  { ch: "Cz", d: "M0 14 L20 17 L40 10 L60 16 L80 7 L100 18 L120 13 L140 15 L160 8 L180 20 L200 12 L220 16 L240 10 L260 17 L280 13 L300 19 L320 9 L340 15 L360 11 L380 18 L400 14" },
  { ch: "C4", d: "M0 14 L20 10 L40 15 L60 12 L80 21 L100 6 L120 16 L140 11 L160 17 L180 9 L200 15 L220 19 L240 8 L260 14 L280 11 L300 17 L320 13 L340 20 L360 7 L380 15 L400 14" },
];

export default function EegTraces() {
  return (
    <div role="img" aria-label="Illustrative EEG traces on three channels" className="flex flex-col gap-0.5 rounded-xl bg-white px-5 py-4">
      {traces.map((t) => (
        <div key={t.ch} className="grid grid-cols-[36px_1fr] items-center gap-2.5">
          <span className="font-mono text-[13px] text-muted">{t.ch}</span>
          <svg viewBox="0 0 400 28" preserveAspectRatio="none" className="block h-7 w-full" aria-hidden="true">
            <path d={t.d} fill="none" stroke="#2e5f5b" strokeWidth="1.25" />
          </svg>
        </div>
      ))}
    </div>
  );
}
