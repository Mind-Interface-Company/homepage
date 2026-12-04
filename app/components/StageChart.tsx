const stages = ["Early", "Middle", "Late"];

// How far through the disease each access method keeps working (0–3 stages).
const rows = [
  { name: "Communication board", needs: "Needs hand movement", span: 1 },
  { name: "Switches", needs: "Need a working muscle", span: 1.6 },
  { name: "Eye tracking", needs: "Needs steady gaze", span: 2.2 },
  { name: "Mind Interface", needs: "Needs no movement", span: 3, ours: true },
];

/** Which tools still work at each stage of ALS. */
export default function StageChart() {
  return (
    <figure aria-label="Chart: communication boards stop working early, switches and eye tracking by the late stage; Mind Interface works at every stage">
      <div className="grid grid-cols-[minmax(0,11rem)_1fr] gap-x-4 sm:grid-cols-[13rem_1fr]" aria-hidden="true">
        <span />
        <div className="grid grid-cols-3 border-b border-line-strong pb-2 font-mono text-data text-muted">
          {stages.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {rows.map((r) => (
          <div key={r.name} className="contents">
            <div className="border-b border-line py-4">
              <p className="font-bold leading-tight">{r.name}</p>
              <p className="text-small text-muted">{r.needs}</p>
            </div>
            <div className="relative border-b border-line py-4">
              <div className="absolute inset-0 grid grid-cols-3">
                <span className="border-l border-line" />
                <span className="border-l border-line" />
                <span className="border-l border-line" />
              </div>
              <div
                className={`relative h-6 ${r.ours ? "bg-data" : "bg-data-muted"}`}
                style={{ width: `${(r.span / 3) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
