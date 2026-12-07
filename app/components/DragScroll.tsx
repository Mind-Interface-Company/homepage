"use client";

import { useRef } from "react";

// A horizontal scroll row that mouse users can click and drag.
// Touch devices already swipe natively, so only mouse pointers are handled.
export default function DragScroll({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: el.scrollLeft };
    el.style.scrollSnapType = "none"; // let the row follow the mouse freely
    el.style.cursor = "grabbing";
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !drag.current) return;
    el.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || !drag.current) return;
    drag.current = null;
    el.style.cursor = "";
    el.releasePointerCapture(e.pointerId);
    el.style.scrollSnapType = ""; // snap back to the nearest video
  }

  return (
    <div
      ref={ref}
      className={`cursor-grab select-none ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDragStart={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
