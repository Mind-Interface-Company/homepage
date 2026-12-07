"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// A real motor-imagery recording (public/data/mi-strip.json) scrolls past like a
// chart recorder. Cued imagery windows are shaded, and the imagined direction
// lights up on the right. Loops; static under prefers-reduced-motion.

type Strip = {
  sfreq: number;
  duration_s: number;
  channels: Record<string, number[]>;
  events: { t: number; label: string }[];
};

// Layout in SVG units; phones get a narrower, taller-looking view.
const WIDE = { W: 1000, WINDOW_S: 4, ROW_H: 60, LABEL_W: 44, SCALE: 2.6, FONT: 13 };
const NARROW = { W: 420, WINDOW_S: 2.5, ROW_H: 64, LABEL_W: 34, SCALE: 2.4, FONT: 13 };

export default function SignalStrip() {
  const [data, setData] = useState<Strip | null>(null);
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
    fetch("/data/mi-strip.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  useEffect(() => {
    if (!data) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setT((data.events.find((e) => e.label === "right")?.t ?? 0) + 3);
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
  }, [data]);

  // Imagery windows: from a left/right cue to the following trial_end.
  const windows = useMemo(() => {
    if (!data) return [];
    const out: { from: number; to: number; dir: "left" | "right" }[] = [];
    data.events.forEach((e, i) => {
      if (e.label === "left" || e.label === "right") {
        const end = data.events.slice(i + 1).find((x) => x.label === "trial_end")?.t ?? e.t + 4;
        out.push({ from: e.t, to: end, dir: e.label });
      }
    });
    return out;
  }, [data]);

  if (!data) {
    return <div className="h-[260px] rounded-xl bg-ink" aria-hidden="true" />;
  }

  const { W, WINDOW_S, ROW_H, LABEL_W, SCALE, FONT } = narrow ? NARROW : WIDE;
  const names = Object.keys(data.channels);
  const H = names.length * ROW_H + 24;
  const sf = data.sfreq;
  // Visible span ends at the playhead "now" = t; the trace scrolls in from the right.
  const tStart = t - WINDOW_S;
  const xOf = (sec: number) => LABEL_W + ((sec - tStart) / WINDOW_S) * (W - LABEL_W);

  function pathFor(vals: number[], row: number) {
    const y0 = 12 + row * ROW_H + ROW_H / 2;
    const i0 = Math.max(0, Math.floor(tStart * sf));
    const i1 = Math.min(vals.length - 1, Math.ceil(t * sf));
    let d = "";
    for (let i = i0; i <= i1; i++) {
      const x = xOf(i / sf);
      const y = y0 - vals[i] * SCALE;
      d += (i === i0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }

  const active = windows.find((w) => t >= w.from && t <= w.to);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-ink md:flex-row">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full md:min-w-0 md:flex-1"
        role="img"
        aria-label="A real EEG recording from channels C3, Cz and C4 scrolling past, with the periods where the person imagined moving left or right shaded"
      >
        {windows.map((w) => {
          const x1 = Math.max(LABEL_W, xOf(w.from));
          const x2 = Math.min(W, xOf(w.to));
          if (x2 <= LABEL_W || x1 >= W) return null;
          return (
            <g key={w.from}>
              <rect x={x1} y={0} width={x2 - x1} height={H} fill="#232527" />
              <text x={x1 + 8} y={H - 8} fill="#ff6a26" fontSize={FONT} fontFamily="var(--font-mono), monospace">
                imagining {w.dir}
              </text>
            </g>
          );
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
            <path d={pathFor(data.channels[c], row)} fill="none" stroke="#7fbfb4" strokeWidth="1.25" />
          </g>
        ))}
      </svg>

      <div className="flex items-center justify-between gap-6 border-t border-[#34373a] px-5 py-4 md:w-[200px] md:flex-none md:flex-col md:justify-center md:border-l md:border-t-0">
        <span className="font-mono text-[13px] text-grey-500">imagined</span>
        <div className="flex items-center gap-4" aria-live="polite">
          <span
            className={`font-mono text-[44px] leading-none ${active?.dir === "left" ? "text-[#ff6a26]" : "text-[#4a4e51]"}`}
            aria-label={active?.dir === "left" ? "left" : undefined}
          >
            ←
          </span>
          <span
            className={`font-mono text-[44px] leading-none ${active?.dir === "right" ? "text-[#ff6a26]" : "text-[#4a4e51]"}`}
            aria-label={active?.dir === "right" ? "right" : undefined}
          >
            →
          </span>
        </div>
      </div>
    </div>
  );
}
