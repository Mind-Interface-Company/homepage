"use client";

import { useEffect, useRef, useState } from "react";

/** Edge-to-edge demo clip. Autoplays muted unless the visitor prefers reduced motion; always pausable. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative h-full min-h-[22rem]">
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover object-right"
        poster="/video/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Jackie wearing a 16-electrode EEG headset at home, moving a dot on a laptop screen left or right by imagining moving a hand"
      >
        <source src="/video/hero.webm" type="video/webm" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 right-4 inline-flex min-h-target items-center rounded-full bg-inverse px-4 text-small font-bold text-ink-inverse"
      >
        {playing ? "Pause motion" : "Play"}
      </button>
    </div>
  );
}
