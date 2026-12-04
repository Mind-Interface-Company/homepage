"use client";

import Image from "next/image";
import { useState } from "react";

type Slide = {
  image: string;
  alt: string;
  film?: string;
  text: string;
  quote?: boolean;
  back: string;
  name: string;
  detail: string;
};

const slides: Slide[] = [
  {
    image: "/images/kai-ming-superai.jpg",
    alt: "Kai Ming wearing an EEG headband beside the painting robot at SuperAI",
    film: "82kYwre3HnM",
    text: "It was the first time in a long time that I could participate directly in painting again",
    quote: true,
    back: "A paintbrush",
    name: "Kai Ming",
    detail: "Ehlers-Danlos syndrome · Painted live on stage in April 2026",
  },
  {
    image: "/images/sofia-painting.jpg",
    alt: "Sofia laughing in her wheelchair as a robot arm paints a swirl of colour on an easel",
    text: "A swirl of colour, chosen stroke by stroke and signed by Sofia",
    back: "A way to make art",
    name: "Sofia",
    detail: "H-ABC leukodystrophy · First painted in August 2026",
  },
  {
    image: "/images/rover.jpg",
    alt: "The rover on a table beside the EEG headset",
    text: "He wants to play Call of Duty. We started with a maze, steered by his eyes and his brain",
    back: "A game",
    name: "An MDAS member",
    detail: "Muscular dystrophy · Steered a maze in September 2026",
  },
];

export default function People() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const s = slides[i];
  const go = (d: number) => {
    setPlaying(false);
    setI((v) => (v + d + slides.length) % slides.length);
  };

  return (
    <div>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16" aria-live="polite">
        <div className="relative aspect-[16/10] bg-raised">
          {playing && s.film ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${s.film}?autoplay=1&rel=0`}
              title={`Film: ${s.name}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="photo object-cover" />
              {s.film && (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="absolute bottom-4 left-4 inline-flex min-h-target items-center gap-3 rounded-full bg-surface px-5 font-bold"
                >
                  <svg viewBox="0 0 12 14" className="h-3.5 w-3" aria-hidden="true">
                    <path d="M0 0l12 7-12 7z" fill="currentColor" />
                  </svg>
                  Watch the film
                </button>
              )}
            </>
          )}
        </div>
        <div>
          <h3 className="text-display">{s.back}</h3>
          <p className="mt-6 text-[clamp(1.25rem,2vw,1.625rem)] font-bold leading-[1.25] tracking-[-0.01em]">
            {s.quote ? `“${s.text}”` : s.text}
          </p>
          <p className="mt-8 font-bold">{s.name}</p>
          <p className="text-small text-muted">{s.detail}</p>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <p className="font-mono text-data text-muted">
          {i + 1} / {slides.length}
        </p>
        <div className="flex gap-2">
          {[
            [-1, "Previous person", "M8 1L2 7l6 6"],
            [1, "Next person", "M2 1l6 6-6 6"],
          ].map(([d, label, path]) => (
            <button
              key={label as string}
              type="button"
              onClick={() => go(d as number)}
              aria-label={label as string}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-line-strong hover:bg-raised"
            >
              <svg viewBox="0 0 10 14" className="h-3.5 w-2.5" aria-hidden="true">
                <path d={path as string} fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
