"use client";

import { getImageProps } from "next/image";
import { useRef } from "react";
import { HomeLink, Icon } from "./bits";
import { ICON } from "./content";

/** An image slide is one link; a slide without an image shows its text beside a tinted panel. */
export interface HeroSlide {
  key: string;
  image: string | null;
  /** Shown instead of `image` on phones, when set. */
  mobileImage: string | null;
  heading: string;
  text: string | null;
  cta: string | null;
  link: string;
}

/** A slide's width at each screen size, so the browser picks a file that fits. */
const SLIDE_SIZES = "(max-width: 820px) 100vw, 620px";

/** An optimized slide photo. <picture> downloads only the one for this screen; the first loads first. */
function SlideImage({ desktop, mobile, alt, first }: { desktop: string; mobile: string | null; alt: string; first: boolean }) {
  const common = { alt, fill: true, loading: first ? "eager" : "lazy", fetchPriority: first ? "high" : "auto" } as const;
  const { props } = getImageProps({ ...common, src: desktop, sizes: SLIDE_SIZES });
  const phone = mobile && mobile !== desktop ? getImageProps({ ...common, src: mobile, sizes: "100vw" }).props.srcSet : null;
  return (
    <picture>
      {phone && <source media="(max-width: 820px)" srcSet={phone} sizes="100vw" />}
      <img {...props} alt={alt} />
    </picture>
  );
}

/** The banner row: swipe or scroll it; on wide screens with a mouse, arrows show on hover. */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const track = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const slide = el?.firstElementChild;
    if (!el || !(slide instanceof HTMLElement)) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const width = slide.offsetWidth + gap;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const left = dir === 1 && atEnd ? 0 : el.scrollLeft + dir * width;
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <div className="hero">
      <div className="slider" ref={track} aria-label="Featured banners">
        {slides.map((s, i) =>
          s.image ? (
            <HomeLink key={s.key} className="slide-img" href={s.link} aria-label={s.heading}>
              <SlideImage desktop={s.image} mobile={s.mobileImage} alt={s.heading} first={i === 0} />
            </HomeLink>
          ) : (
            <div key={s.key} className="slide">
              <div className="slide-t">
                <h2>{s.heading}</h2>
                {s.text && <p>{s.text}</p>}
                {s.cta && (
                  <HomeLink className="btn" href={s.link}>
                    {s.cta}
                  </HomeLink>
                )}
              </div>
              <span className="slot" aria-hidden />
            </div>
          ),
        )}
      </div>
      {slides.length > 1 && (
        <>
          <button type="button" className="sl-nav prev" aria-label="Previous banner" onClick={() => step(-1)}>
            <Icon d={ICON.chevronLeft} size={18} />
          </button>
          <button type="button" className="sl-nav next" aria-label="Next banner" onClick={() => step(1)}>
            <Icon d={ICON.chevronRight} size={18} />
          </button>
        </>
      )}
    </div>
  );
}
