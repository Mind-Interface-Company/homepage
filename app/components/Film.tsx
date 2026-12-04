"use client";

import Image from "next/image";
import { useState } from "react";

/** A poster that swaps to a YouTube player only when asked, so nothing loads from YouTube until then. */
export default function Film({ id, title, poster, alt }: { id: string; title: string; poster: string; alt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative aspect-[3/2] bg-inverse">
      {open ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <Image src={poster} alt={alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="photo object-cover" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="absolute bottom-4 left-4 inline-flex min-h-target items-center gap-3 rounded-full bg-surface px-5 font-bold text-ink"
          >
            <svg viewBox="0 0 12 14" className="h-3.5 w-3" aria-hidden="true">
              <path d="M0 0l12 7-12 7z" fill="currentColor" />
            </svg>
            Watch the film
          </button>
        </>
      )}
    </div>
  );
}
