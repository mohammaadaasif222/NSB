import Image from "next/image";
import Link from "next/link";
import { getSearchCategories } from "@/lib/catalog";
import { jakarta } from "@/lib/fonts";
import type { SiteLocation } from "@/lib/location";
import { HeaderSearch } from "./header-search";
import { LocationPicker } from "./location-picker";
import { Icon } from "./nsb-home/bits";
import { HOME_ICON, HOME_LOGO } from "./nsb-home/content";
import { SiteAccount } from "./site-account";
import "./site-header.css";

/**
 * The site header on every page (NSB_Home_new.html): logo, search, then location, advertise and
 * the account menu. On phones the search drops to its own row, which stays at the top while the
 * logo row scrolls away; location moves into the account menu.
 */
export async function SiteHeader({ location, whatsappHref }: { location: SiteLocation | null; whatsappHref: string | null }) {
  const categories = await getSearchCategories();
  return (
    <header className={`nsb-hdr ${jakarta.variable}`}>
      <div className="hdr-in">
        <Link className="logo" href="/" aria-label="Noida Super Bazaar home">
          <Image className="logo-img" src={HOME_LOGO} alt="Noida Super Bazaar" width={106} height={58} priority />
        </Link>
        <HeaderSearch
          categories={categories}
          className="srch"
          placeholder="Search venues, makeup, builders, restaurants"
          phonePlaceholder="Search cafés, venues, builders"
          submitLabel="Search"
        />
        <div className="dsk">
          <LocationPicker current={location} />
          <Link className="hi ad" href="/partner-with-us" title="Advertise" aria-label="Advertise">
            <Icon d={HOME_ICON.megaphone} size={21} stroke={1.8} />
          </Link>
          <SiteAccount location={location} whatsappHref={whatsappHref} />
        </div>
      </div>
    </header>
  );
}
