import Image from "next/image";
import Link from "next/link";
import { getSearchCategories } from "@/lib/catalog";
import type { SiteLocation } from "@/lib/location";
import { HeaderSearch } from "../header-search";
import { Icon } from "./bits";
import { HOME_ICON, HOME_LOGO } from "./content";
import { HomeAccount } from "./home-account";
import { HomeLocation } from "./home-location";

/**
 * The home page's header (NSB_Home_new.html): logo, search, then location, advertise and account.
 * On phones the search drops to its own row, which stays at the top while the logo row scrolls away.
 * Other pages keep the site header.
 */
export async function HomeHeader({ location, whatsappHref }: { location: SiteLocation | null; whatsappHref: string | null }) {
  const categories = await getSearchCategories();
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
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
          <HomeLocation current={location} />
          <Link className="hi ad" href="/partner-with-us" title="Advertise" aria-label="Advertise">
            <Icon d={HOME_ICON.megaphone} size={21} stroke={1.8} />
          </Link>
          <HomeAccount location={location} whatsappHref={whatsappHref} />
        </div>
      </div>
    </header>
  );
}
