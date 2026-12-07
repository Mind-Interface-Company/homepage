"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Real EEG scrolls past like a chart recorder. Two modes:
//  - Thought to text: imagined phonemes (public data, LaRocco et al. 2023)
//  - Thought to action: imagined left/right hand movement (our own recording)
// Cued imagery windows are shaded and the imagined item lights up on the right.
// Loops; static under prefers-reduced-motion.

type Strip = {
  sfreq: number;
  duration_s: number;
  channels: Record<string, number[]>;
  events: { t: number; label: string }[];
};

type Mode = {
  id: "text" | "action";
  tab: string;
  src: string;
  items: { key: string; glyph: string; name: string }[];
  windowLabel: (key: string) => string;
  note: React.ReactNode;
  aria: string;
};

const MODES: Mode[] = [
  {
    id: "text",
    tab: "Thought to text",
    src: "/data/speech-strip.json",
    items: [
      { key: "tʃ", glyph: "/tʃ/", name: "ch" },
      { key: "z", glyph: "/z/", name: "z" },
    ],
    windowLabel: (k) => `imagining /${k}/`,
    note: (
      <>
        Someone silently imagines saying a sound: /tʃ/ as in &ldquo;chair&rdquo;, then /z/ as in &ldquo;zoo&rdquo;. English
        is built from 44 of these sounds, so decoding them is a route to open-vocabulary text. Frontal and temporal
        channels, 4–45 Hz. Data from{" "}
        <a
          className="underline underline-offset-2"
          href="https://doi.org/10.3389/fninf.2023.1306277"
          target="_blank"
          rel="noreferrer"
        >
          LaRocco et al., 2023
        </a>
        , the 44-phoneme study we are replicating; two trials shown back to back.
      </>
    ),
    aria: "A real EEG recording from channels Fp1, F3 and T3 scrolling past, with the periods where the person imagined saying a sound shaded",
  },
  {
    id: "action",
    tab: "Thought to action",
    src: "/data/mi-strip.json",
    items: [
      { key: "left", glyph: "←", name: "left" },
      { key: "right", glyph: "→", name: "right" },
    ],
    windowLabel: (k) => `imagining ${k}`,
    note: (
      <>
        Imagining a left or right hand movement changes the rhythms over the motor areas. 16 seconds from one of our
        sessions: three channels over the motor cortex, filtered to 8–30 Hz.
      </>
    ),
    aria: "A real EEG recording from channels C3, Cz and C4 scrolling past, with the periods where the person imagined moving left or right shaded",
  },
];

// Layout in SVG units; phones get a narrower view.
const WIDE = { W: 1000, WINDOW_S: 4, ROW_H: 60, LABEL_W: 44, FONT: 13 };
const NARROW = { W: 420, WINDOW_S: 2.5, ROW_H: 64, LABEL_W: 34, FONT: 13 };

export default function SignalStrip() {
  const [modeId, setModeId] = useState<Mode["id"]>("text");
  const mode = MODES.find((m) => m.id === modeId)!;
  const [cache, setCache] = useState<Record<string, Strip>>({});
  const data = cache[mode.src] ?? null;
  const [t, setT] = useState(0);
  const raf = useRef<number>();
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (cache[mode.src]) return;
    fetch(mode.src)
      .then((r) => r.json())
      .then((d: Strip) => setCache((c) => ({ ...c, [mode.src]: d })))
      .catch(() => {});
  }, [mode.src, cache]);

  const keys = useMemo(() => mode.items.map((i) => i.key), [mode]);

  // Imagery windows: from a cue to the following trial_end.
  const windows = useMemo(() => {
    if (!data) return [];
    const out: { from: number; to: number; key: string }[] = [];
    data.events.forEach((e, i) => {
      if (keys.includes(e.label)) {
        const end = data.events.slice(i + 1).find((x) => x.label === "trial_end")?.t ?? e.t + 2;
        out.push({ from: e.t, to: end, key: e.label });
      }
    });
    return out;
  }, [data, keys]);

  const joins = useMemo(() => (data ? data.events.filter((e) => e.label === "join").map((e) => e.t) : []), [data]);

  // Amplitude scale per channel so every trace fills its row; large spikes are softly compressed to stay in the row.
  const amp = useMemo(() => {
    const out: Record<string, number> = {};
    if (!data) return out;
    for (const [c, vals] of Object.entries(data.channels)) {
      const a = vals.map(Math.abs).sort((x, y) => x - y);
      out[c] = a[Math.floor(a.length * 0.98)] || 1;
    }
    return out;
  }, [data]);

  useEffect(() => {
    if (!data) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setT((windows[0]?.from ?? 0) + 1.5);
      return;
    }
    let start: number | null = null;
    const loop = (now: number) => {
      if (start === null) start = now;
      setT(((now - start) / 1000) % data.duration_s);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [data, windows]);

  const { W, WINDOW_S, ROW_H, LABEL_W, FONT } = narrow ? NARROW : WIDE;
  const active = windows.find((w) => t >= w.from && t <= w.to);

  const tabs = (
    <div role="tablist" aria-label="Signal" className="mb-4 flex gap-6 border-b border-line">
      {MODES.map((m) => (
        <button
          key={m.id}
          role="tab"
          aria-selected={m.id === modeId}
          onClick={() => setModeId(m.id)}
          className={`-mb-px border-b-2 pb-3 text-[15px] font-semibold ${
            m.id === modeId ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {m.tab}
        </button>
      ))}
    </div>
  );

  const note = <p className="mb-5 max-w-[720px] text-sm leading-[22px] text-muted">{mode.note}</p>;

  if (!data) {
    return (
      <div>
        {tabs}
        {note}
        <div className="h-[260px] rounded-xl bg-ink" aria-hidden="true" />
      </div>
    );
  }

  const names = Object.keys(data.channels);
  const H = names.length * ROW_H + 24;
  const sf = data.sfreq;
  // Visible span ends at the playhead "now" = t; the trace scrolls in from the right.
  const tStart = t - WINDOW_S;
  const xOf = (sec: number) => LABEL_W + ((sec - tStart) / WINDOW_S) * (W - LABEL_W);

  function pathFor(vals: number[], row: number, scale: number) {
    const half = ROW_H / 2 - 2;
    const y0 = 12 + row * ROW_H + ROW_H / 2;
    const i0 = Math.max(0, Math.floor(tStart * sf));
    const i1 = Math.min(vals.length - 1, Math.ceil(t * sf));
    let d = "";
    for (let i = i0; i <= i1; i++) {
      const x = xOf(i / sf);
      const y = y0 - half * Math.tanh((vals[i] * scale) / half);
      d += (i === i0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }

  return (
    <div>
      {tabs}
      {note}
      <div className="flex flex-col overflow-hidden rounded-xl bg-ink md:flex-row">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full md:min-w-0 md:flex-1" role="img" aria-label={mode.aria}>
          {windows.map((w) => {
            const x1 = Math.max(LABEL_W, xOf(w.from));
            const x2 = Math.min(W, xOf(w.to));
            if (x2 <= LABEL_W || x1 >= W) return null;
            return (
              <g key={w.from}>
                <rect x={x1} y={0} width={x2 - x1} height={H} fill="#232527" />
                <text x={x1 + 8} y={H - 8} fill="#ff6a26" fontSize={FONT} fontFamily="var(--font-mono), monospace">
                  {mode.windowLabel(w.key)}
                </text>
              </g>
            );
          })}
          {joins.map((j) => {
            const x = xOf(j);
            if (x <= LABEL_W || x >= W) return null;
            return <line key={j} x1={x} x2={x} y1={0} y2={H} stroke="#4a4e51" strokeDasharray="3 4" />;
          })}
          {names.map((c, row) => (
            <g key={c}>
              <text
                x={8}
                y={12 + row * ROW_H + ROW_H / 2 + 4}
                fill="#9aa0a4"
                fontSize={FONT}
                fontFamily="var(--font-mono), monospace"
              >
                {c}
              </text>
              <path d={pathFor(data.channels[c], row, (ROW_H * 0.36) / (amp[c] || 1))} fill="none" stroke="#7fbfb4" strokeWidth="1.25" />
            </g>
          ))}
        </svg>

        <div className="flex items-center justify-between gap-6 border-t border-[#34373a] px-5 py-4 md:w-[200px] md:flex-none md:flex-col md:justify-center md:border-l md:border-t-0">
          <span className="font-mono text-[13px] text-grey-500">imagined</span>
          <div className="flex items-center gap-4" aria-live="polite">
            {mode.items.map((it) => (
              <span
                key={it.key}
                className={`font-mono leading-none ${mode.id === "text" ? "text-[34px]" : "text-[44px]"} ${
                  active?.key === it.key ? "text-[#ff6a26]" : "text-[#4a4e51]"
                }`}
                aria-label={active?.key === it.key ? it.name : undefined}
              >
                {it.glyph}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
