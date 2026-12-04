const parts = [
  { name: "Headset", body: "Dry electrodes read brain signals from the scalp." },
  { name: "Decoder", body: "Software turns a look or an imagined movement into a command." },
  { name: "Output module", body: "Sends that command as a standard switch or drive signal." },
];

const devices = ["Call bell", "Home controls", "Speech device", "Power wheelchair"];

function Arrow() {
  return (
    <svg viewBox="0 0 40 12" className="mx-auto h-3 w-10 rotate-90 text-ink md:rotate-0" aria-hidden="true">
      <path d="M0 6h34M29 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Headset → decoder → output module → the equipment people already own. */
export default function SystemDiagram() {
  return (
    <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.1fr] md:items-center">
      {parts.map((p, i) => (
        <div key={p.name} className="contents">
          <div className={`rounded-md p-6 ${i === 0 ? "bg-accent" : "bg-raised"}`}>
            <p className="text-h2">{p.name}</p>
            <p className={`mt-2 text-small ${i === 0 ? "text-ink" : "text-muted"}`}>{p.body}</p>
          </div>
          <Arrow />
        </div>
      ))}
      <ul className="rounded-md border-[1.5px] border-line-strong">
        {devices.map((d, i) => (
          <li key={d} className={`px-5 py-3 font-bold ${i ? "border-t border-line" : ""}`}>
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}
