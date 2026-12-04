"use client";

import { useEffect, useRef, useState } from "react";

/** Looping demo clip. Autoplays muted unless the visitor prefers reduced motion; always pausable. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) v.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure>
      <div className="relative">
      <video
        ref={ref}
        className="block aspect-[464/454] w-full bg-raised object-cover"
        poster="/video/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Jackie wearing a 16-channel EEG headset, moving a dot on a laptop screen to a target on the left or right by imagining moving the left or right hand"
      >
        <source src="/video/hero.webm" type="video/webm" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 inline-flex min-h-target items-center rounded-full bg-inverse px-4 text-small font-bold text-ink-inverse"
      >
        {playing ? "Pause" : "Play"}
      </button>
      </div>
      <figcaption className="mt-3 max-w-md text-small text-muted">
        A Saturday night at home. The dot goes left or right when Jackie imagines moving a left
        or right hand. It lands about 73% of the time.
      </figcaption>
    </figure>
  );
}
