import { type ListingDetail, listingFormFor, listingPlace, type ListingSection, parseService, type QuickInfoItem, sectionTitle, WEDDING_VENUES_SLUG } from "@nsb/shared";

/**
 * What the Wedding Venues detail page shows, worked out from the public listing. Kept apart from
 * the components so the rules are testable and the components only lay things out.
 */

export const VENUE_VERTICAL = "wedding";
export const VENUE_CATEGORY = WEDDING_VENUES_SLUG;

/** Wedding › Wedding Venues listings get the venue template; every other category keeps its own. */
export const isVenueCategory = (vertical: string, category: string) => vertical === VENUE_VERTICAL && category === VENUE_CATEGORY;

/** Headings when the admin has not set their own (sectionTitles still wins, as on every vendor page). */
const VENUE_HEADINGS: Partial<Record<ListingSection, string>> = {
  about: "About this venue",
  videos: "Venue Videos",
  services: "Services & facilities",
  faqs: "FAQs",
  reviews: "Guest Reviews",
  location: "Location",
};

export const venueHeading = (listing: Pick<ListingDetail, "sectionTitles">, section: ListingSection) =>
  listing.sectionTitles?.[section] || VENUE_HEADINGS[section] || sectionTitle(undefined, section);

/** "Non-Veg  price" → "non veg price", so labels compare regardless of case, hyphens and spacing. */
const normal = (label: string) => label.trim().toLowerCase().replace(/[-_]+/g, " ").replace(/\s+/g, " ");

/**
 * Structured listings get their quick info labelled from the venue form, so the form's labels find
 * each value. Older free-form listings use their own labels ("Veg", "Capacity"), matched as aliases.
 */
const FORM_FIELDS = listingFormFor(VENUE_CATEGORY, VENUE_VERTICAL)?.fields ?? [];
const labels = (key: string, ...aliases: string[]) => {
  const formLabel = FORM_FIELDS.find((f) => f.key === key)?.label;
  return new Set([...(formLabel ? [formLabel] : []), ...aliases].map(normal));
};

const LABELS = {
  startingPrice: labels("startingPrice", "starting price", "starting from", "price"),
  vegPrice: labels("vegPrice", "veg price", "veg", "veg per plate", "veg plate"),
  nonVegPrice: labels("nonVegPrice", "non veg price", "non veg", "nonveg", "non veg per plate", "non veg plate"),
  venueType: labels("venueType", "venue type"),
  minGuests: labels("minGuests", "min guests", "minimum guests"),
  maxGuests: labels("maxGuests", "max guests", "maximum guests"),
  /** Free-form capacity, often a range: "150–800 guests". */
  capacity: labels("", "capacity", "guests", "guest capacity"),
  years: labels("yearsInBusiness", "years in business", "experience"),
  events: labels("eventsCovered", "events covered", "events", "ideal for"),
};

export interface VenuePrice {
  label: string;
  /** e.g. ₹1,200 */
  amount: string;
  /** e.g. per plate; null when the price has no unit. */
  unit: string | null;
  diet: "veg" | "nonveg" | null;
}

export interface VenueView {
  venueType: string | null;
  /** Veg and non-veg plate prices, else the starting price. */
  prices: VenuePrice[];
  /** The fact cards under About: guests first, then the rest of the quick info in order. */
  facts: QuickInfoItem[];
  /** Yes/no answers that are "Yes", e.g. Parking available. */
  features: string[];
  /** "Ideal for" chips, from Events covered. */
  events: string[];
}

/** "₹1,200 per plate" → ₹1,200 and "per plate". */
export function splitPrice(value: string): { amount: string; unit: string | null } {
  const match = /^(₹\s?[\d,]+(?:\.\d+)?)\s*(.*)$/.exec(value.trim());
  if (!match) return { amount: value.trim(), unit: null };
  return { amount: match[1], unit: match[2] || null };
}

/** "per plate" → "/ plate", for the phone booking bar. */
export const shortUnit = (unit: string | null) => (unit ? unit.replace(/^per\s+/i, "/ ") : null);

const firstNumber = (value: string) => /\d[\d,]*/.exec(value)?.[0] ?? null;

function guestsFact(min: string | undefined, max: string | undefined, capacity: string | undefined): QuickInfoItem | null {
  const lo = min ? firstNumber(min) : null;
  const hi = max ? firstNumber(max) : null;
  if (lo && hi) return { label: "Guests", value: `${lo}–${hi}` };
  if (hi) return { label: "Guests", value: `Up to ${hi}` };
  if (lo) return { label: "Guests", value: `From ${lo}` };
  if (capacity) return { label: "Guests", value: capacity.replace(/\s*guests?$/i, "") };
  return null;
}

/** "Since 2022" reads as Since → 2022, as in the design; a count of years stays as it is. */
function yearsFact(item: QuickInfoItem): QuickInfoItem {
  const since = /^since\s+(\d{4})$/i.exec(item.value.trim());
  return since ? { label: "Since", value: since[1] } : { label: "Experience", value: item.value };
}

export function venueView(listing: Pick<ListingDetail, "quickInfo">): VenueView {
  const info = (listing.quickInfo ?? []).filter((i): i is QuickInfoItem => !!i && typeof i.label === "string" && typeof i.value === "string" && i.value.trim() !== "");
  /** The first value whose label is one of `names`. */
  const get = (names: Set<string>) => info.find((i) => names.has(normal(i.label)))?.value.trim();

  const price = (names: Set<string>, shown: string, diet: VenuePrice["diet"]): VenuePrice[] => {
    const value = get(names);
    return value ? [{ label: shown, diet, ...splitPrice(value) }] : [];
  };
  const plates = [...price(LABELS.vegPrice, "Veg", "veg"), ...price(LABELS.nonVegPrice, "Non-Veg", "nonveg")];
  const prices = plates.length ? plates : price(LABELS.startingPrice, "Starting price", null);

  // Shown elsewhere: prices in the enquiry card, guests in their own card, events as Ideal for.
  const placed = [LABELS.startingPrice, LABELS.vegPrice, LABELS.nonVegPrice, LABELS.minGuests, LABELS.maxGuests, LABELS.capacity, LABELS.events];
  const guests = guestsFact(get(LABELS.minGuests), get(LABELS.maxGuests), get(LABELS.capacity));
  const facts: QuickInfoItem[] = guests ? [guests] : [];
  const features: string[] = [];
  for (const item of info) {
    const label = normal(item.label);
    if (placed.some((names) => names.has(label))) continue;
    if (/^yes$/i.test(item.value.trim())) features.push(item.label);
    else if (LABELS.years.has(label)) facts.push(yearsFact(item));
    else facts.push(item);
  }

  const events = (get(LABELS.events) ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  return { venueType: get(LABELS.venueType) ?? null, prices, facts, features, events };
}

/** The headline price for the phone bar: the first plate price, else the starting price. */
export const headlinePrice = (prices: VenuePrice[]): VenuePrice | null => prices[0] ?? null;

export type AboutBlock = { kind: "heading" | "text"; text: string };

/**
 * About text split into paragraphs. A short one-line paragraph with no closing punctuation, followed
 * by more text, reads as a subheading ("Food and hospitality"), as in the design.
 */
export function aboutBlocks(text: string | null | undefined): AboutBlock[] {
  const parts = (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.map((part, i) => {
    const heading = parts.length > 1 && i < parts.length - 1 && !part.includes("\n") && part.length <= 80 && !/[.!?:;,]$/.test(part);
    return { kind: heading ? "heading" : "text", text: part };
  });
}

/** "Banquet hall in Sector 1, Greater Noida West". */
export function venueSubtitle(listing: Pick<ListingDetail, "area" | "locality">, venueType: string | null) {
  const place = listingPlace(listing);
  return `${venueType ?? "Wedding venue"}${place ? ` in ${place}` : ""}`;
}

/** Cover photo then gallery, without blanks or repeats. */
export function venueImages(listing: Pick<ListingDetail, "coverImageUrl" | "gallery">): string[] {
  const urls = [listing.coverImageUrl, ...(listing.gallery ?? []).map((g) => g?.url)];
  return [...new Set(urls.filter((u): u is string => typeof u === "string" && u.trim() !== ""))];
}

/** Services as title and detail ("Breakout rooms | 28 rooms" → both parts). */
export const venueServices = (services: string[] | undefined) => (services ?? []).filter(Boolean).map(parseService);

/** Five stars as text, ★★★★☆, rounded to the nearest whole star. */
export function starText(rating: number) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return "★".repeat(full) + "☆".repeat(5 - full);
}

/** "Ideal for" when the listing names no events: the functions any wedding venue hosts, as in the design. */
export const DEFAULT_VENUE_EVENTS = ["Wedding receptions", "Roka", "Engagement", "Haldi & Mehendi", "Sangeet", "Cocktail dinners", "Anniversaries", "Family get-togethers"];

const ON_ENQUIRY = "Shared by the venue on enquiry.";

/**
 * The FAQ when the admin has added none: the design's questions, answered from the listing's own
 * details where it has them and "shared on enquiry" otherwise, so nothing is made up.
 */
export function defaultVenueFaqs(view: VenueView): { question: string; answer: string }[] {
  const fact = (re: RegExp) => view.facts.find((f) => re.test(f.label));
  const has = (re: RegExp) => view.features.some((f) => re.test(f));

  const guests = fact(/^guests$/i)?.value;
  const guestsAnswer = guests ? `The venue hosts ${guests.replace(/^Up to/, "up to").replace(/^From/, "from")} guests.` : ON_ENQUIRY;

  const plates = view.prices.filter((p) => p.diet);
  const unit = view.prices.find((p) => p.unit)?.unit;
  const priceAnswer = plates.length
    ? `Starting prices are ${plates.map((p) => `${p.amount} for ${p.label.toLowerCase()}`).join(" and ")}${unit ? ` ${unit}` : ""}.`
    : view.prices[0]
      ? `Prices start from ${view.prices[0].amount}${unit ? ` ${unit}` : ""}.`
      : ON_ENQUIRY;

  const parking = fact(/parking/i)?.value;
  const parkingAnswer = parking ? `Yes, parking for ${parking}.` : has(/parking/i) ? "Yes, parking is available at the venue." : ON_ENQUIRY;

  return [
    { question: "How many guests can the venue hold?", answer: guestsAnswer },
    { question: "What is the price per plate?", answer: priceAnswer },
    { question: "Is in-house decoration available?", answer: has(/decor/i) ? "Yes, decoration is handled by the venue’s in-house team." : ON_ENQUIRY },
    { question: "Is alcohol allowed?", answer: has(/alcohol/i) ? "Yes, alcohol is allowed at the venue." : ON_ENQUIRY },
    { question: "Is parking available?", answer: parkingAnswer },
    { question: "What is the advance and cancellation policy?", answer: ON_ENQUIRY },
  ];
}

const monthYear = new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" });

/** A review's line under the name, as in the design: "Wedding · Mar 2026". */
export function reviewMeta(review: { eventType?: string | null; reviewDate: string | null; source: "google" | "customer" }) {
  const date = review.reviewDate && /^\d{4}-\d{2}-\d{2}$/.test(review.reviewDate) ? monthYear.format(new Date(`${review.reviewDate}T00:00:00Z`)) : null;
  const parts = [review.eventType?.trim() || null, date].filter(Boolean);
  return parts.length ? parts.join(" · ") : review.source === "google" ? "Google review" : "Guest review";
}

export type VenueEnquiryField ="name" | "mobile" | "preferredDate";

/**
 * The enquiry form's checks before it is sent, matching the API's (mobileSchema, a date that is not
 * in the past). The API checks again; this only saves a round trip. Null when the form is fine.
 */
export function checkVenueEnquiry(values: { name: string; mobile: string; preferredDate: string }, today: string): { field: VenueEnquiryField; message: string } | null {
  if (values.name.trim().length < 2) return { field: "name", message: "Please add your name" };
  const mobile = values.mobile.trim().replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(mobile)) return { field: "mobile", message: "Enter a valid 10-digit mobile number" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate)) return { field: "preferredDate", message: "Pick your event date" };
  if (values.preferredDate < today) return { field: "preferredDate", message: "Pick a date from today onwards" };
  return null;
}

const isWebUrl =(url: string | null | undefined): url is string => !!url && /^https?:\/\//i.test(url);

/** The admin's Google Maps link when it is a web address, else a search for the venue. */
export function venueMapHref(listing: Pick<ListingDetail, "name" | "address" | "area" | "locality" | "googleMapsUrl">) {
  if (isWebUrl(listing.googleMapsUrl)) return listing.googleMapsUrl;
  const query = `${listing.name}, ${listing.address || listingPlace(listing)}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
