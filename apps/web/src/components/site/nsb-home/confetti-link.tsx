"use client";

import Link from "next/link";
import { type ComponentProps, type PointerEvent, useEffect, useRef } from "react";

const SHAPES = ["♥", "✦", "▮", "●"];
const COLORS = ["#e00714", "#F5B301", "#ff6f91", "#1B0FD2"];

/** Throws `n` confetti pieces from (x, y) inside `box`; each removes itself when its animation ends. */
function burst(box: HTMLElement, x: number, y: number, n: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  for (let i = 0; i < n; i++) {
    const piece = document.createElement("i");
    piece.className = "cf";
    piece.ariaHidden = "true";
    piece.textContent = pick(SHAPES);
    piece.style.cssText = `left:${x}px;top:${y}px;font-size:${9 + Math.random() * 9}px;color:${pick(COLORS)};--x:${Math.random() * 110 - 55}px;--y:${Math.random() * 110 - 65}px;--r:${Math.random() * 360 - 180}deg`;
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    box.appendChild(piece);
  }
}

/** The Wedding category card: confetti follows the pointer, and bursts once on phones when it comes into view. */
export function ConfettiLink(props: ComponentProps<typeof Link>) {
  const ref = useRef<HTMLAnchorElement>(null);
  const last = useRef(0);

  useEffect(() => {
    const box = ref.current;
    if (!box || !matchMedia("(hover: none)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        burst(box, box.offsetWidth / 2, 50, 24);
        seen.disconnect();
      },
      { threshold: 0.8 },
    );
    seen.observe(box);
    return () => seen.disconnect();
  }, []);

  const at = (e: PointerEvent<HTMLAnchorElement>, n: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burst(e.currentTarget, e.clientX - rect.left, e.clientY - rect.top, n);
  };

  return (
    <Link
      {...props}
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || e.timeStamp - last.current < 90) return;
        last.current = e.timeStamp;
        at(e, 3);
      }}
      onPointerDown={(e) => at(e, 18)}
    />
  );
}
