"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { SiteLocation } from "@/lib/location";
import { useMediaQuery } from "@/components/shared/use-media-query";
import { useModalBehaviour } from "../use-modal-behaviour";
import { Icon } from "./bits";
import { HOME_ICON } from "./content";
import { HomeLocation } from "./home-location";

/**
 * The account button and its "My Account" drawer. Login and the saved and enquiry lists are not
 * wired up yet, so those links stay in place as designed. On phones the location choice is here.
 */
export function HomeAccount({ location, whatsappHref }: { location: SiteLocation | null; whatsappHref: string | null }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialog = useModalBehaviour(close, { open });
  const phone = useMediaQuery("(max-width: 820px)");
  const panelId = useId();
  const titleId = useId();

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
              <Icon d={HOME_ICON.close} size={18} stroke={2} />
            </button>
          </div>
          {phone && open && <HomeLocation current={location} inline />}
          <a className="dl" href="#" onClick={close}>
            Saved
          </a>
          <a className="dl" href="#" onClick={close}>
            My Enquiries
          </a>
          <Link className="dl" href="/partner-with-us">
            List your Business
          </Link>
          {whatsappHref && (
            <a className="dl" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Help on WhatsApp
            </a>
          )}
          <Link className="dl" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="dl" href="/terms">
            Terms &amp; Conditions
          </Link>
          <a className="btn" href="#" onClick={close}>
            Login / Sign up
          </a>
        </nav>
      </div>
    </>
  );
}
