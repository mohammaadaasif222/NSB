"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { sharePage, useSavedVendor } from "../listing/saved-vendors";

/** A photo that falls back to the grey placeholder when its file cannot be loaded. */
export function VenuePhoto({ src, alt, sizes, eager = false }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <span className="vd-noimg" role="img" aria-label={alt || "Photo unavailable"} />;
  return <Image src={src} alt={alt} fill sizes={sizes} fetchPriority={eager ? "high" : "auto"} onError={() => setBroken(true)} />;
}

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 15V3" />
    <path d="M8 7l4-4 4 4" />
    <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
  </svg>
);
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 20.5s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6.1-8 11-8 11z" />
  </svg>
);

/** Photos shown in the desktop collage; the rest are in the phone strip and Show all photos. */
const COLLAGE = 5;

/**
 * The venue's photos: a one-large, four-small collage on desktop and a full-width swipe strip with
 * a counter on phones. Any photo, or Show all photos, opens every photo in a dialog. Share and Save
 * sit over the top right corner.
 */
export function VenueGallery({ name, slug, images }: { name: string; slug: string; images: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  // The dialog's photos mount only while it is open, so they neither load nor lay out early.
  const [showAll, setShowAll] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const { saved, toggle } = useSavedVendor(slug);
  const count = images.length;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (showAll && !dialog.current?.open) dialog.current?.showModal();
  }, [showAll]);

  function say(message: string) {
    setToast(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2500);
  }

  async function share() {
    const result = await sharePage(name);
    if (result === "copied") say("Link copied");
    else if (result === "failed" && !navigator.share) say("Copy this page’s link from the address bar");
  }

  const openAll = () => setShowAll(true);
  const close = () => dialog.current?.close();

  return (
    <div className="vd-galw">
      <div className="vd-sav">
        <button type="button" onClick={share} aria-label="Share">
          <ShareIcon />
          <span>Share</span>
        </button>
        <button type="button" className={saved ? "on" : undefined} aria-pressed={saved} aria-label={saved ? "Saved" : "Save"} onClick={() => say(toggle() ? "Saved to your wishlist" : "Removed from your wishlist")}>
          <HeartIcon />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>
      </div>

      {count === 0 ? (
        <div className="vd-gal" data-n="1">
          <span className="vd-cell">
            <span className="vd-noimg" role="img" aria-label={`No photos of ${name} yet`} />
          </span>
        </div>
      ) : (
        <div className="vd-gal" data-n={Math.min(count, COLLAGE)} onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}>
          {images.map((src, i) => (
            <button key={src} type="button" className={`vd-cell${i >= COLLAGE ? " vd-mo" : ""}`} onClick={openAll} aria-label={`Open photo ${i + 1} of ${name}`}>
              <VenuePhoto src={src} alt={`${name}, photo ${i + 1}`} eager={i === 0} sizes={i === 0 ? "(max-width: 900px) 100vw, 540px" : "(max-width: 900px) 100vw, 270px"} />
            </button>
          ))}
        </div>
      )}

      {count > 0 && (
        <button className="vd-showall" type="button" onClick={openAll}>
          ⠿ Show all photos
        </button>
      )}
      {count > 1 && (
        <span className="vd-cnt" aria-hidden>
          {Math.min(slide, count - 1) + 1} / {count}
        </span>
      )}

      {count > 0 && (
        <dialog ref={dialog} className="vd-dlg" aria-label={`${name} photos`} onClose={() => setShowAll(false)} onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="vd-dh">
            <b>
              {name} · {count} {count === 1 ? "photo" : "photos"}
            </b>
            <button type="button" onClick={close}>
              ✕ Close
            </button>
          </div>
          {showAll && (
            <div className="vd-dg">
              {images.map((src, i) => (
                <div key={src} className="vd-dcell">
                  <VenuePhoto src={src} alt={`${name}, photo ${i + 1}`} sizes="(max-width: 900px) 100vw, 880px" />
                </div>
              ))}
            </div>
          )}
        </dialog>
      )}

      {toast && (
        <div className="vd-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
