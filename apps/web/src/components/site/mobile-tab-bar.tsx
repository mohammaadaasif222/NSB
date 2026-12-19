"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { jakarta } from "@/lib/fonts";
import { Icon } from "./nsb-home/bits";
import { HOME_ICON } from "./nsb-home/content";
import "./mobile-tab-bar.css";

/**
 * The phone's floating bar (NSB_Home_new.html): Home, Advertise and, when set up in Admin ›
 * Settings, WhatsApp. Hidden on vendor and project pages, which have their own Enquire bar.
 */
export function MobileTabBar({ whatsappHref }: { whatsappHref: string | null }) {
  const path = usePathname();
  const parts = path.split("/").filter(Boolean);
  // /wedding/wedding-venues/some-vendor and /real-estate/some-project have their own bottom bar.
  if (parts.length >= 3 || (parts[0] === "real-estate" && parts.length === 2)) return null;

  const advertise = "/partner-with-us";
  return (
    <nav className={`mtb ${jakarta.variable}`} aria-label="Quick navigation">
      <Link href="/" className={path === "/" ? "on" : undefined} aria-current={path === "/" ? "page" : undefined}>
        <i>
          <Icon d={HOME_ICON.home} size={22} stroke={1.8} />
        </i>
        Home
      </Link>
      <Link href={advertise} className={path === advertise ? "on" : undefined} aria-current={path === advertise ? "page" : undefined}>
        <i>
          <Icon d={HOME_ICON.megaphone} size={22} stroke={1.8} />
        </i>
        Advertise
      </Link>
      {whatsappHref && (
        <a href={whatsappHref} className="wa" target="_blank" rel="noopener noreferrer">
          <i>
            <Icon d={HOME_ICON.chat} size={22} stroke={1.8} />
          </i>
          WhatsApp
        </a>
      )}
    </nav>
  );
}
