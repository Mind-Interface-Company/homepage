"use client";

import { useEffect, useRef, useState } from "react";

// Embeds the interactive D-1 3D explainer (public/d1-explainer) and sizes the
// frame to its content. The 3D page only loads once the section is near view.
export default function D1Explainer3D() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(760);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      const h = Number(e.data?.d1ExplainerHeight);
      if (h > 200 && h < 4000) setHeight(Math.ceil(h));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  return (
    <iframe
      ref={frame}
      src="/d1-explainer/index.html"
      title="D-1 in 3D: drag to turn the chair, pick a part, and run the safety cases"
      loading="lazy"
      className="block w-full border-0"
      style={{ height }}
    />
  );
}
