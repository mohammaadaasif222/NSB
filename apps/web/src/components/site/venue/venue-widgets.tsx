"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { ListingVideo } from "@nsb/shared";
import { parseClips, thumb, VideoViewer } from "../listing/videos";

/** The about text, clipped to a few lines with Read more; the button shows only when the text overflows. */
export function VenueAbout({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || open) return;
    const measure = () => setLong(el.scrollHeight > el.clientHeight + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <>
      <div ref={box} id="venue-about" className={`vd-ab${long ? " is-long" : ""}${open ? " open" : ""}`}>
        {children}
      </div>
      {long && (
        <button className="vd-rm" type="button" aria-expanded={open} aria-controls="venue-about" onClick={() => setOpen(!open)}>
          {open ? "Read less" : "Read more"}
        </button>
      )}
    </>
  );
}

/** Video cards, two per row on desktop and a swipe row on phones; a tap opens the full-screen player. */
export function VenueVideos({ name, videos }: { name: string; videos: ListingVideo[] }) {
  const [viewing, setViewing] = useState<number | null>(null);
  const { clips } = parseClips(name, videos);
  let videoNo = 0;
  let shortNo = 0;

  return (
    <>
      <div className="vd-vids">
        {clips.map((clip, i) => {
          // Counted within its kind, so an unlabelled card reads "Video 2" or "Short 1".
          const n = clip.short ? ++shortNo : ++videoNo;
          return (
            <button key={`${clip.id}-${i}`} type="button" className="vd-vid" onClick={() => setViewing(i)} aria-label={`Play ${clip.title}`}>
              <Image src={thumb(clip.id)} alt="" fill sizes="(max-width: 900px) 78vw, 340px" />
              <span className="vd-tl">{clip.label ?? `${clip.short ? "Short" : "Video"} ${n}`}</span>
              <span className="vd-play" aria-hidden>
                ▶
              </span>
            </button>
          );
        })}
      </div>
      {viewing !== null && <VideoViewer clips={clips} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} name={name} />}
    </>
  );
}
