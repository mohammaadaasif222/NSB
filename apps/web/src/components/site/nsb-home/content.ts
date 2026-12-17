import { HOME_CARD_ICON_PATHS, ICON } from "@/components/shared/home-card-icons";

export { HOME_CARD_ICON_PATHS, ICON };

/** Static content of the home page (NSB_Home_new.html). */

const IMG = "/images/nsb-home";

/** The logo of the other pages' header and footer. */
export const LOGO = `${IMG}/logo.png`;
/** The home page header's logo, from the new home design. */
export const HOME_LOGO = `${IMG}/logo-home.png`;

/** Line icons of the new home design (24×24, stroked). */
export const HOME_ICON = {
  heart: "M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z",
  house: "M4 11l8-7 8 7v9H4zM10 20v-5h4v5",
  cup: "M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h2a2 2 0 010 4h-2M8 3v2M12 3v2",
  plusCircle: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v8M8 12h8",
  plus: "M12 5v14M5 12h14",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",
  megaphone: "M3 10v4h3l8 5V5l-8 5zM18 9a4 4 0 010 6",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-3.5-3.5",
  close: "M6 6l12 12M18 6L6 18",
  verified: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4",
  whatsapp: "M20 12a8 8 0 01-11.8 7L4 20l1.1-4.1A8 8 0 1120 12zM9.2 9.2c0 2.8 2.8 5.6 5.6 5.6l1.2-1.4-1.9-.9-.9.7c-.7-.4-1.4-1.1-1.8-1.8l.7-.9-.9-1.9z",
  chat: "M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-4-1.1zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1-.4-2-1.5-2.5-2.5l1-1-1-2z",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  crown: "M3 7l5 4 4-7 4 7 5-4-2 11H5zM5 20h14v2H5z",
  crownSmall: "M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z",
};

/** The section heading's spark, before every heading. */
export const SPARK = "M12 2v6M4.5 5.5l4 4M19.5 5.5l-4 4M2 13h5M17 13h5";

/** Footer social icons, as drawn in the new home design. */
export const SOCIAL_ICON = {
  facebook: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  instagram: "M8 3h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5v.01",
  linkedin: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 100 4 2 2 0 000-4z",
  x: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
  youtube:
    "M22.5 7.2a2.8 2.8 0 00-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 00-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 002 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 002-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15l5-3-5-3z",
};

/** Slides shown when no banner is active in Admin › Banners: the new home design's banners. */
export const HERO_FALLBACK = [
  { image: `${IMG}/banner-makeup.jpg`, heading: "Your special day deserves an unforgettable glow. Explore bridal makeup in Noida", link: "/wedding/makeup-beauty" },
  { image: `${IMG}/banner-leafsong.jpg`, heading: "Leafsong Retreat by Hero Homes, real estate project in Noida", link: "/real-estate" },
  { image: `${IMG}/banner-venues.jpg`, heading: "Looking for wedding venues in Noida? Get the best deal", link: "/wedding/wedding-venues" },
  { image: `${IMG}/biteo.png`, heading: "Biteo is now open in Noida: burgers, wraps and cold coffee starting at 49 rupees", link: "#food" },
];

export const POPULAR_SEARCHES = [
  { label: "Wedding venues", href: "/wedding/wedding-venues" },
  { label: "Bridal makeup", href: "/wedding/makeup-beauty" },
  { label: "Burgers & wraps", href: "#food" },
];

/**
 * How each top-level category looks in "Browse by category", by slug. The list and its order
 * come from Admin › Home page › Browse by category. `live` categories get a card; the rest are
 * named on the "Coming Soon" card.
 */
export interface CategoryLook {
  sub?: string;
  icon: string;
  live?: boolean;
  wedding?: boolean;
  /** The phone's colour illustration: its key in CATEGORY_ART. */
  art?: keyof typeof CATEGORY_ART;
}
export const CATEGORY_LOOK: Record<string, CategoryLook> = {
  wedding: { sub: "Venues, makeup, photography, catering", icon: HOME_ICON.heart, live: true, wedding: true, art: "wedding" },
  "real-estate": { sub: "Builders and projects across 3 locations", icon: HOME_ICON.house, live: true, art: "realEstate" },
  "tattoo-studios": { icon: "M4 20l1-4L16 5l3 3L8 19zM13 8l3 3" },
  restaurants: { icon: ICON.fork },
  "loans-finance": { icon: "M7 5h10M7 9h10M8 5c5 0 6 5 0 5l7 9" },
  "interior-services": { icon: "M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M6 17v2M18 17v2" },
  "beauty-spa": { icon: ICON.sparkle },
  "home-decor": { icon: "M9 3h6l3 9H6zM12 12v8M8 21h8" },
  "travel-services": { icon: "M3 13l18-8-6 15-3-6zM12 14l4-4" },
  "fitness-gym": { icon: "M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" },
  electronics: { icon: "M13 2L5 14h6l-1 8 8-12h-6z" },
  "ac-repair": { icon: "M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" },
  "refurbished-laptops": { icon: "M5 6h14v9H5zM3 18h18" },
  cafes: { icon: "M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2" },
  "event-services": { icon: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" },
};
export const DEFAULT_LOOK: CategoryLook = { icon: ICON.grid };

/** Categories that the home page's Food & Cafes section stands for, so "Coming Soon" leaves them out. */
export const FOOD_SLUGS = ["cafes", "restaurants"];

/** The Food & Cafes card: it opens the section further down this page. */
export const FOOD_CARD = { name: "Food & Cafes", sub: "Burgers, wraps, coffee and more", href: "#food", icon: HOME_ICON.cup, art: "food" as const };
/** How many upcoming categories the "Coming Soon" card names. */
export const SOON_NAMED = 3;

/** The phone's colour category illustrations (48×48), as SVG markup. */
export const CATEGORY_ART = {
  wedding:
    '<circle cx="18" cy="27" r="11" fill="none" stroke="#e0a100" stroke-width="4"/><circle cx="30" cy="27" r="11" fill="none" stroke="#f5c542" stroke-width="4"/><path d="M30 6l6 6-6 7-6-7z" fill="#e8476a"/><ellipse cx="24" cy="44" rx="14" ry="2.5" fill="#000" opacity=".1"/>',
  realEstate:
    '<rect x="9" y="10" width="19" height="31" rx="2" fill="#3b3fd8"/><rect x="28" y="20" width="12" height="21" rx="2" fill="#8d90f5"/><path d="M13 15h4v4h-4zM21 15h4v4h-4zM13 23h4v4h-4zM21 23h4v4h-4zM32 25h4v4h-4zM32 32h4v4h-4z" fill="#fff"/><path d="M15 32h7v9h-7z" fill="#f5c542"/><ellipse cx="24" cy="44" rx="14" ry="2.5" fill="#000" opacity=".1"/>',
  food: '<path d="M11 19h23v12a11 11 0 01-23 0z" fill="#e8663d"/><path d="M34 22h3a6 6 0 010 12h-4" fill="none" stroke="#e8663d" stroke-width="3.5"/><path d="M11 19h23v5H11z" fill="#ffb08f"/><path d="M17 6c-3 4 3 5 0 9M26 6c-3 4 3 5 0 9" fill="none" stroke="#a8786a" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="24" cy="44" rx="14" ry="2.5" fill="#000" opacity=".1"/>',
  soon: '<rect x="9" y="9" width="13" height="13" rx="3" fill="#12a594"/><rect x="26" y="9" width="13" height="13" rx="3" fill="#f5a524"/><rect x="9" y="26" width="13" height="13" rx="3" fill="#8b5cf6"/><path d="M32.5 25v15M25 32.5h15" stroke="#12a594" stroke-width="4" stroke-linecap="round"/><ellipse cx="24" cy="44" rx="14" ry="2.5" fill="#000" opacity=".1"/>',
};

/** Wedding sub-category photos from the new home design, by slug; an image set in admin comes first. */
export const WEDDING_PHOTOS: Record<string, { src: string; position: string }> = {
  "wedding-venues": { src: `${IMG}/wed-venues.jpg`, position: "50% 50%" },
  "makeup-beauty": { src: `${IMG}/wed-makeup.jpg`, position: "50% 30%" },
  "catering-halwai": { src: `${IMG}/wed-catering.jpg`, position: "50% 50%" },
  "photography-films": { src: `${IMG}/wed-photography.jpg`, position: "50% 40%" },
};
/** How many wedding sub-categories the home page shows. */
export const WEDDING_TILES = 6;

/** Featured food places. Sample content from the new home design; `whatsapp` names the place in the chat message. */
export const FOOD_PLACES = [
  {
    name: "Biteo",
    image: `${IMG}/biteo.png`,
    alt: "Biteo now open in Noida",
    verified: true,
    kind: "Burgers · Wraps · Coffee",
    offer: "Starting @ ₹49 · Flat 20% OFF* first visit",
    where: "3 outlets: Noida · Greater Noida · Noida Extension",
    cta: "View outlets",
  },
  {
    name: "Kulfi Ki Dukaan",
    image: `${IMG}/kulfi.jpg`,
    alt: "Kulfi Ki Dukaan logo",
    verified: false,
    kind: "Kulfi · Crafted in Bharat",
    offer: "Hurry! Only 50 cart slots available",
    where: "Noida · Greater Noida · Noida Extension",
    cta: "View details",
  },
];
/** Empty "Your café here" cards after the food places, to fill the row of four. */
export const FOOD_SLOTS = 2;

export const HOME_AD = { image: `${IMG}/ad-residential.jpg`, alt: "Advertisement: premium residential project", href: "/real-estate" };

/** NSB Verified listings: sample vendors with their sample ratings. */
export const PICKS = [
  { name: "Luxury Salon & Spa", area: "Sector 16, Noida", image: `${IMG}/pick-1.jpg`, position: "center", contain: false },
  { name: "Cool AC Service", area: "Sector 16, Noida", image: `${IMG}/pick-2.jpg`, position: "center 40%", contain: false },
  { name: "ABC Realtech", area: "Sector 16, Noida", image: `${IMG}/pick-3.jpg`, position: "center", contain: true },
  { name: "Finwing loans", area: "Sector 2, Noida", image: `${IMG}/pick-4.jpg`, position: "center 24%", contain: false },
];

export const DEALS = [
  { name: "Lakme Salon", text: "All services", area: "Sector 16, Noida", position: "center 38%" },
  { name: "AC Gas Refilling", text: "Starting @ ₹599", area: "Sector 62, Noida", position: "center 40%" },
  { name: "Home Interior", text: "On Modular kitchen", area: "Sector 93, Noida", position: "center" },
  { name: "Home Loans", text: "Low interest rate", area: "All over Noida", position: "48% center" },
].map((d, i) => ({ ...d, image: `${IMG}/deal-${i + 1}.jpg` }));

export const MARKETS = ["Sector 18", "Jagat Farm", "Gaur City", "Brahmaputra", "Pari Chowk", "Indirapuram", "Atta Market", "Noida Extension"];

export const HIGHLIGHTS = ["NSB Spotlight", "Hot Deals Near You", "Recommended", "Trending in Noida"];

export const NEWS = [
  { tag: "New Launches", title: "New project launches in Noida: what to check" },
  { tag: "Societies", title: "How to choose the right society in Noida" },
  { tag: "Food", title: "Noida food markets worth exploring" },
  { tag: "Lifestyle", title: "Living in Noida: an area-by-area guide" },
];

export const FAQS = [
  {
    q: "What is Noida Super Bazaar?",
    a: "NSB is a hyperlocal business directory, currently live in three areas: Noida, Greater Noida and Noida Extension. We open categories one at a time, each with a limited number of verified listings.",
  },
  {
    q: "Why only 10 listings per category?",
    a: "Every category in every area has just 10 listings, so you can compare without the clutter and each business gets real visibility.",
  },
  { q: "How do I contact a vendor?", a: "Every listing has Call and WhatsApp buttons, so you speak directly to the vendor." },
  { q: "Which categories are live?", a: "Wedding, Real Estate and Food & Cafes. Schools, Brand Stores and Hotels are coming soon." },
  {
    q: "How do I list my business?",
    a: "Click “Partner with us” and send an enquiry. Slots are limited in every category and area, so they are offered on a first-come, first-served basis.",
  },
];

/** Parked sections (parked-sections.tsx). Sample stores and products, not real brands. Photos: Unsplash (Unsplash License). */
export const BRANDS = ["Desi Dairy", "Achar House", "Stone Mill", "Scent Studio"].map((name) => ({
  name,
  initials: name
    .split(" ")
    .map((w) => w[0])
    .join(""),
}));

export const PRODUCTS = [
  { brand: "Desi Dairy · 250 ml", name: "A2 Cow Ghee", price: "₹699", mrp: "₹799", off: "13% off" },
  { brand: "Achar House · 400 g", name: "Homemade Mixed Pickle", price: "₹349", mrp: "₹399", off: "13% off" },
  { brand: "Stone Mill · 5 kg", name: "Whole Wheat Chakki Atta", price: "₹289", mrp: "₹320", off: "10% off" },
  { brand: "Scent Studio · 100 ml", name: "Classic Eau de Parfum", price: "₹999", mrp: "₹1,499", off: "33% off" },
].map((p, i) => ({ ...p, image: `${IMG}/product-${i + 1}.jpg` }));

export const HOW_IT_WORKS = [
  { title: "Pick a brand", text: "Visit the brand's store page" },
  { title: "Add to cart", text: "Choose products and checkout" },
  { title: "Same-day delivery", text: "Delivered inside Noida" },
];

export const JOHRI = [
  { title: "Gold", text: "Everyday to heirloom" },
  { title: "Diamond", text: "Certified pieces" },
  { title: "Bridal", text: "Wedding sets" },
  { title: "Silver", text: "Gifts and festive" },
];
