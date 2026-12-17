"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LISTING_AREAS } from "@nsb/shared/client";
import { locationLabel, type SiteLocation } from "@/lib/location";
import { useForgetOtherPageLocation, useSiteLocation } from "../location-picker";
import { Icon } from "./bits";
import { HOME_ICON } from "./content";

const CHOICES = [null, ...LISTING_AREAS] as const;

/** The location choices; null is "All locations". */
function Choices({ current, onChoose }: { current: SiteLocation | null; onChoose: (area: (typeof LISTING_AREAS)[number] | null) => void }) {
  return CHOICES.map((area) => {
    const on = (current?.area ?? null) === area;
    return (
      <button key={area ?? "all"} type="button" role="menuitemradio" aria-checked={on} className={`lo${on ? " on" : ""}`} onClick={() => onChoose(area)}>
        {area ?? locationLabel(null)}
      </button>
    );
  });
}

/**
 * The home header's location button: a pin that opens the list. The choice filters the page as
 * the site header's picker does. `inline` lists the choices without a button (the phone's account drawer).
 */
export function HomeLocation({ current, inline = false }: { current: SiteLocation | null; inline?: boolean }) {
  const { location, choose, pending } = useSiteLocation(current);
  useForgetOtherPageLocation();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const label = locationLabel(location);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (inline)
    return (
      <div className="dloc" role="menu" aria-label="Choose your location" aria-busy={pending || undefined}>
        <span className="dloc-h">
          <Icon d={HOME_ICON.pin} size={15} stroke={2} />
          Location
        </span>
        <Choices current={location} onChoose={(area) => choose(area ? { area } : null)} />
      </div>
    );

  return (
    <div ref={box} className={`lsel${pending ? " busy" : ""}`}>
      <button
        type="button"
        className="hi"
        title={`Location: ${label}`}
        aria-label={`Location: ${label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-busy={pending || undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon d={HOME_ICON.pin} size={21} stroke={1.8} />
      </button>
      {open && (
        <div id={menuId} role="menu" aria-label="Choose your location" className="lmenu">
          <Choices
            current={location}
            onChoose={(area) => {
              setOpen(false);
              choose(area ? { area } : null);
            }}
          />
        </div>
      )}
    </div>
  );
}
