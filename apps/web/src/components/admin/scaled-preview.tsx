"use client";

import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

/**
 * Shows `children` laid out at `width` px, as on the site, scaled down to fit a narrower box.
 * The site's cards switch layout by screen width, not by the box they sit in, so drawing one in
 * the admin's side column would squeeze it; scaling keeps it exactly as visitors see it.
 */
export function ScaledPreview({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 1, height: 0 });

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      const scale = Math.min(1, o.clientWidth / width);
      const height = i.offsetHeight * scale;
      setBox((b) => (b.scale === scale && b.height === height ? b : { scale, height }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(o);
    observer.observe(i);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="overflow-hidden" style={{ height: box.height || undefined }}>
      <div ref={inner} style={{ width, transform: `scale(${box.scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}
