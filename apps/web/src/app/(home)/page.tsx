import type { Metadata } from "next";
import { jakarta } from "@/lib/fonts";
import type { Banner, Category } from "@nsb/shared";
import { Analytics } from "@/components/site/analytics";
import { CookieBar } from "@/components/site/cookie-bar";
import { HERO_FALLBACK } from "@/components/site/nsb-home/content";
import { HomeFooter, HomeTabBar } from "@/components/site/nsb-home/home-footer";
import { HomeHeader } from "@/components/site/nsb-home/home-header";
import { type HeroSlide, HeroSlides } from "@/components/site/nsb-home/hero-slides";
import {
  AdStrip,
  BestDeals,
  Categories,
  Faqs,
  FoodCafes,
  Highlights,
  PartnerCta,
  PopularMarkets,
  PopularSearches,
  VerifiedListings,
  Wedding,
  WhatsNew,
} from "@/components/site/nsb-home/sections";
import { api } from "@/lib/api";
import { getListingCounts, getSiteLocation } from "@/lib/location-server";
import { getSiteSettings, whatsappHref } from "@/lib/site-settings";
import "./home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Active banners from Admin › Banners; the design's banners when there are none. */
function heroSlides(banners: Banner[]): HeroSlide[] {
  const active = banners.filter((b) => b.isActive);
  if (!active.length)
    return HERO_FALLBACK.map((s, i) => ({ key: `fallback-${i}`, image: s.image, mobileImage: null, heading: s.heading, text: null, cta: null, link: s.link }));
  return active.map((b) => ({
    key: b.id,
    image: b.imageUrl ?? b.mobileImageUrl,
    mobileImage: b.mobileImageUrl,
    heading: b.heading,
    text: b.subheading,
    cta: b.ctaLabel,
    link: b.ctaLink ?? "#",
  }));
}

/** The home page (NSB_Home_new.html), with its own header and footer. */
export default async function HomePage() {
  const location = await getSiteLocation();
  const [banners, categories, weddingCategories, { whatsapp, footer }, counts] = await Promise.all([
    // Without these the page still works, on its default slides and sections.
    api.get<Banner[]>("/banners").catch((): Banner[] => []),
    // Active top-level categories, in the order set in Admin › Home page.
    api.get<Category[]>("/categories").catch((): Category[] => []),
    api.get<Category[]>("/categories?parent=wedding").catch((): Category[] => []),
    getSiteSettings(),
    // Shown only with a location.
    location ? getListingCounts(location) : {},
  ]);
  const help = whatsapp ? whatsappHref(whatsapp) : null;

  return (
    <div className={`nsb-home ${jakarta.variable}`}>
      <HomeHeader location={location} whatsappHref={help} />
      <main>
        <HeroSlides slides={heroSlides(banners)} />
        <div className="wrap tlw">
          <PopularSearches />
        </div>
        <Categories categories={categories} counts={counts} location={location} notifyHref={help} />
        {weddingCategories.length > 0 && <Wedding subcategories={weddingCategories} />}
        <FoodCafes chat={whatsapp ? (place) => whatsappHref(whatsapp, place) : null} />
        <AdStrip />
        <VerifiedListings />
        <BestDeals />
        <PopularMarkets />
        <Highlights />
        <PartnerCta />
        <WhatsNew />
        <Faqs />
      </main>
      <HomeFooter categories={categories} footer={footer} />
      <CookieBar />
      <Analytics />
      <HomeTabBar whatsappHref={help} />
    </div>
  );
}
