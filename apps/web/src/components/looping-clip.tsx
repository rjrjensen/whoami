"use client";

import { useEffect, useRef, useState } from "react";

// A short silent loop (made from a GIF by `npm run photos`) inside a photo plate. It starts on its own only when the
// visitor hasn't asked for reduced motion, and it always has a pause/play button, since it loops for more than five
// seconds (WCAG 2.2.2). Until it plays, the poster still shows.
export function LoopingClip({ src, poster, label, frameClass, position }: { src: string; poster: string; label: string; frameClass: string; position?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <div className={`relative overflow-hidden bg-surface-2 ${frameClass}`}>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: position ?? "50% 50%" }}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause clip" : "Play clip"}
        className="absolute -bottom-1 -right-1 grid size-11 place-items-center rounded-full border border-line bg-surface text-ink shadow-md transition-colors hover:border-accent hover:text-accent"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
          {playing ? <path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor" /> : <path d="M5.5 3.5v9l7-4.5z" fill="currentColor" />}
        </svg>
      </button>
    </>
  );
}
