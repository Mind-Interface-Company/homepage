"use client";

import { useRef, useState } from "react";

// Before/after slider: the research cap underneath, the everyday headset on top.
// Drag left to see more of the new headset, right to see more of the research cap.
export default function HeadsetCompare() {
  const [pos, setPos] = useState(50); // % from the left where the divider sits
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const moveTo = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      className="relative aspect-[3/2] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl bg-raised"
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); moveTo(e.clientX); }}
      onPointerMove={(e) => { if (dragging.current) moveTo(e.clientX); }}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/headset-research.jpg"
        alt="The research headset: a 3D-printed cap of electrodes and wires"
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/headset-photo.jpg"
        alt="The everyday headset: an orange helmet with sensors behind the ear"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        draggable={false}
      />

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[12px] text-ink">Research cap</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[12px] text-ink">Everyday headset</span>

      {/* divider and handle */}
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_6px_rgba(0,0,0,0.35)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full bg-white text-ink shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
          <svg aria-hidden="true" width="8" height="12" viewBox="0 0 8 12"><path d="M6 1 1 6l5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          <svg aria-hidden="true" width="8" height="12" viewBox="0 0 8 12"><path d="m2 1 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </div>
      </div>

      {/* keyboard and screen-reader control; pointer dragging is handled on the box */}
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare the research cap with the everyday headset"
        className="peer absolute bottom-0 left-0 h-px w-px opacity-0"
      />
    </div>
  );
}
