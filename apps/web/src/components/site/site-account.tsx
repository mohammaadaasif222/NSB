"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import type { SiteLocation } from "@/lib/location";
import { LocationRow } from "./location-picker";
import { Icon } from "./nsb-home/bits";
import { HOME_ICON } from "./nsb-home/content";
import { useModalBehaviour } from "./use-modal-behaviour";

/**
 * The header's account button and its "My Account" drawer: the site menu on every page. On phones
 * it also holds the location row, which opens the "Choose location" sheet. Login and the saved and
 * enquiry lists are not wired up yet, so those links stay in place as designed. Styled by site-header.css.
 */
export function SiteAccount({ location, whatsappHref }: { location: SiteLocation | null; whatsappHref: string | null }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialog = useModalBehaviour(close, { open });
  const panelId = useId();
  const titleId = useId();

  // The header stays mounted between pages, so a link that changes the page closes the drawer.
  const path = usePathname();
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }

  const item = (label: string) => (
    <>
      <span className="dt">{label}</span>
      <ChevronRight size={20} aria-hidden />
    </>
  );

  return (
    <>
      <button type="button" className="hi pf" title="My account" aria-label="My account" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(true)}>
        <Icon d={HOME_ICON.user} size={21} stroke={1.8} />
      </button>
      <div ref={dialog} className={`acc${open ? " on" : ""}`} onClick={(e) => e.target === e.currentTarget && close()}>
        <nav id={panelId} className="drawer" role="dialog" aria-modal="true" aria-labelledby={titleId} aria-hidden={!open}>
          <div className="dr-h">
            <b id={titleId}>My Account</b>
            <button type="button" className="dr-x" aria-label="Close" onClick={close}>
              <X size={18} aria-hidden />
            </button>
          </div>
          <LocationRow current={location} onOpen={close} />
          <a className="dl" href="#" onClick={close}>
            {item("Saved")}
          </a>
          <a className="dl" href="#" onClick={close}>
            {item("My Enquiries")}
          </a>
          <Link className="dl" href="/partner-with-us" onClick={close}>
            {item("List your Business")}
          </Link>
          {whatsappHref && (
            <a className="dl" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              {item("Help on WhatsApp")}
            </a>
          )}
          <Link className="dl" href="/privacy" onClick={close}>
            {item("Privacy Policy")}
          </Link>
          <Link className="dl" href="/terms" onClick={close}>
            {item("Terms & Conditions")}
          </Link>
          <a className="btn" href="#" onClick={close}>
            Login / Sign up
          </a>
        </nav>
      </div>
    </>
  );
}
