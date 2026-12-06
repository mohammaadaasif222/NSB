"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { BuildingArt } from "./project-art";

/**
 * A project photo or plan (a `fill` image) that falls back to the skyline placeholder when it
 * fails to load, e.g. a deleted upload or the API being down, instead of a broken-image icon.
 */
export function ProjectImage(props: ImageProps & { fill: true }) {
  const src = typeof props.src === "string" ? props.src : null;
  const [failed, setFailed] = useState<string | null>(null);
  if (src !== null && failed === src) {
    return (
      <span className="absolute inset-0 flex items-end bg-[#eef0f5] text-[#2410d6] [&>svg]:h-full [&>svg]:w-full" aria-hidden>
        <BuildingArt />
      </span>
    );
  }
  return <Image {...props} alt={props.alt} onError={() => setFailed(src)} />;
}
