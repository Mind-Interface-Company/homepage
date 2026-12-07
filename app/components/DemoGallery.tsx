"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Demo = {
  src: string;
  poster: string;
  label: string;
  title: string;
  body: string;
  meta?: string;
};

const DRAG_THRESHOLD = 6; // px a mouse must move before a press counts as a drag

export default function DemoGallery({ demos }: { demos: Demo[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  // ---- Row: mouse drag to scroll (touch swipes natively) ----
  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    const el = rowRef.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = rowRef.current;
    const d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
      d.moved = true;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const el = rowRef.current;
    const d = drag.current;
    drag.current = null;
    if (!el || !d) return;
    if (d.moved) {
      el.style.cursor = "";
      el.style.scrollSnapType = "";
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      // Swallow the click that follows a drag so it doesn't open the modal.
      const stop = (ev: MouseEvent) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      el.addEventListener("click", stop, { capture: true, once: true });
    }
  }

  // ---- Modal ----
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + demos.length) % demos.length)),
    [demos.length]
  );

  useEffect(() => {
    if (open === null) {
      openerRef.current?.focus();
      return;
    }
    // Focus whichever Close button is visible (phone or desktop layout).
    const closeBtn = Array.from(dialogRef.current?.querySelectorAll<HTMLButtonElement>("[data-close]") ?? []).find(
      (b) => b.offsetParent !== null
    );
    closeBtn?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const d = open === null ? null : demos[open];

  return (
    <>
      <div
        ref={rowRef}
        className="no-scrollbar -mx-5 flex cursor-grab snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 md:mx-0 md:scroll-pl-0 md:gap-6 md:px-0"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
      >
        {demos.map((demo, i) => (
          <button
            key={demo.src}
            type="button"
            aria-label={`${demo.title}. Open video and details`}
            onClick={(e) => {
              openerRef.current = e.currentTarget;
              setOpen(i);
            }}
            className="block flex-none snap-start rounded-xl p-0 text-left"
          >
            <video
              src={demo.src}
              poster={demo.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none block h-[400px] w-auto max-w-[85vw] rounded-xl bg-raised object-contain md:h-[520px]"
            />
          </button>
        ))}
      </div>

      {d && open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-stretch justify-center bg-ink/90 md:items-center md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            className="flex h-full w-full flex-col bg-white md:h-auto md:max-h-[90vh] md:w-[min(1200px,94vw)] md:flex-row md:gap-8 md:rounded-xl md:p-6"
          >
            {/* Phone: top bar */}
            <div className="flex items-center justify-between px-5 py-1 md:hidden">
              <span className="font-mono text-[13px] text-muted">
                {open + 1} / {demos.length}
              </span>
              <button data-close type="button" onClick={close} className="min-h-12 px-2 text-base font-bold">
                Close
              </button>
            </div>

            <div className="flex flex-none items-center justify-center bg-raised md:min-w-0 md:flex-1 md:rounded-lg">
            <video
              key={d.src}
              src={d.src}
              poster={d.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              aria-label={d.label}
              className="block h-[55vh] w-full object-contain md:h-auto md:max-h-[80vh] md:w-auto md:max-w-full md:rounded-lg"
            />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto p-5 md:w-[340px] md:flex-none md:gap-4 md:p-1">
              <div className="hidden justify-end md:flex">
                <button data-close type="button" onClick={close} className="min-h-12 px-3 text-base font-bold">
                  Close
                </button>
              </div>
              <h2 id="demo-title" className="text-[22px] font-bold leading-7 tracking-[-0.01em] md:text-[26px] md:leading-8">
                {d.title}
              </h2>
              <p className="text-base leading-[25px] md:text-[17px] md:leading-[27px]">{d.body}</p>
              {d.meta && <p className="text-sm leading-[22px] text-muted md:text-[15px] md:leading-6">{d.meta}</p>}

              <div className="mt-auto flex items-center justify-between border-t border-line pt-1 md:pt-3">
                <button type="button" onClick={() => step(-1)} className="min-h-12 whitespace-nowrap px-2 text-base">
                  ← Previous
                </button>
                <span className="hidden whitespace-nowrap font-mono text-[13px] text-muted md:inline">
                  {open + 1} / {demos.length}
                </span>
                <button type="button" onClick={() => step(1)} className="min-h-12 whitespace-nowrap px-2 text-base">
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
