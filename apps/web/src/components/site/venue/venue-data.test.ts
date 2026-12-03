import { describe, expect, it } from "vitest";
import { aboutBlocks, checkVenueEnquiry, defaultVenueFaqs, reviewMeta, isVenueCategory, splitPrice, starText, venueHeading, venueImages, venueMapHref, venueSubtitle, venueView } from "./venue-data";

describe("isVenueCategory", () => {
  it("matches only Wedding › Wedding Venues", () => {
    expect(isVenueCategory("wedding", "wedding-venues")).toBe(true);
    expect(isVenueCategory("wedding", "makeup-beauty")).toBe(false);
    expect(isVenueCategory("wedding", "catering-halwai")).toBe(false);
    expect(isVenueCategory("real-estate", "wedding-venues")).toBe(false);
  });
});

describe("venueView", () => {
  // Quick info as the API builds it from the venue form (highlighted fields first).
  const quickInfo = [
    { label: "Starting price", value: "₹80,000" },
    { label: "Venue type", value: "Banquet hall" },
    { label: "Max guests", value: "500 guests" },
    { label: "Years in business", value: "Since 2022" },
    { label: "Events covered", value: "Wedding, Engagement, Sangeet" },
    { label: "Veg price", value: "₹1,200 per plate" },
    { label: "Non-veg price", value: "₹1,500 per plate" },
    { label: "Rooms available", value: "12 rooms" },
    { label: "Parking available", value: "Yes" },
    { label: "Alcohol allowed", value: "Yes" },
  ];

  it("splits prices, facts, features and events", () => {
    const view = venueView({ quickInfo });
    expect(view.venueType).toBe("Banquet hall");
    expect(view.prices).toEqual([
      { label: "Veg", amount: "₹1,200", unit: "per plate", diet: "veg" },
      { label: "Non-Veg", amount: "₹1,500", unit: "per plate", diet: "nonveg" },
    ]);
    expect(view.facts).toEqual([
      { label: "Guests", value: "Up to 500" },
      { label: "Venue type", value: "Banquet hall" },
      { label: "Since", value: "2022" },
      { label: "Rooms available", value: "12 rooms" },
    ]);
    expect(view.features).toEqual(["Parking available", "Alcohol allowed"]);
    expect(view.events).toEqual(["Wedding", "Engagement", "Sangeet"]);
  });

  it("falls back to the starting price and a guest range", () => {
    const view = venueView({
      quickInfo: [
        { label: "Starting price", value: "₹80,000" },
        { label: "Min guests", value: "200 guests" },
        { label: "Max guests", value: "1,000 guests" },
        { label: "Years in business", value: "8 years" },
      ],
    });
    expect(view.prices).toEqual([{ label: "Starting price", amount: "₹80,000", unit: null, diet: null }]);
    expect(view.facts).toEqual([
      { label: "Guests", value: "200–1,000" },
      { label: "Experience", value: "8 years" },
    ]);
  });

  it("reads older free-form labels", () => {
    const view = venueView({
      quickInfo: [
        { label: "Veg", value: "₹1,100 per plate" },
        { label: "Non veg", value: "₹1,350 per plate" },
        { label: "Capacity", value: "150–800 guests" },
        { label: "Rooms", value: "10 rooms" },
        { label: "Venue type", value: "Banquet Hall" },
        { label: "Parking", value: "120 cars" },
      ],
    });
    expect(view.prices.map((p) => [p.label, p.amount])).toEqual([
      ["Veg", "₹1,100"],
      ["Non-Veg", "₹1,350"],
    ]);
    expect(view.venueType).toBe("Banquet Hall");
    expect(view.facts).toEqual([
      { label: "Guests", value: "150–800" },
      { label: "Rooms", value: "10 rooms" },
      { label: "Venue type", value: "Banquet Hall" },
      { label: "Parking", value: "120 cars" },
    ]);
  });

  it("keeps free-form quick info and tolerates missing or blank data", () => {
    expect(venueView({ quickInfo: [{ label: "Hall size", value: "8,000 sq ft" }, { label: "Lawn", value: "" }] }).facts).toEqual([{ label: "Hall size", value: "8,000 sq ft" }]);
    const empty = venueView({ quickInfo: undefined as never });
    expect(empty).toEqual({ venueType: null, prices: [], facts: [], features: [], events: [] });
  });
});

describe("splitPrice", () => {
  it("separates the amount from its unit", () => {
    expect(splitPrice("₹1,100 per plate")).toEqual({ amount: "₹1,100", unit: "per plate" });
    expect(splitPrice("₹25,000")).toEqual({ amount: "₹25,000", unit: null });
    expect(splitPrice("On request")).toEqual({ amount: "On request", unit: null });
  });
});

describe("aboutBlocks", () => {
  it("reads short lines before a paragraph as subheadings", () => {
    expect(aboutBlocks("Event spaces\n\nTwo halls for 500 guests.\n\nCall us.")).toEqual([
      { kind: "heading", text: "Event spaces" },
      { kind: "text", text: "Two halls for 500 guests." },
      { kind: "text", text: "Call us." },
    ]);
  });
  it("keeps a single paragraph as text", () => {
    expect(aboutBlocks("A lovely venue")).toEqual([{ kind: "text", text: "A lovely venue" }]);
    expect(aboutBlocks("")).toEqual([]);
    expect(aboutBlocks(null)).toEqual([]);
  });
});

describe("checkVenueEnquiry", () => {
  const ok = { name: "Asha", mobile: "+91 98765-43210", preferredDate: "2027-01-10" };
  it("accepts a valid enquiry, as the API would", () => {
    expect(checkVenueEnquiry(ok, "2026-12-03")).toBeNull();
  });
  it("flags the field to fix", () => {
    expect(checkVenueEnquiry({ ...ok, name: " " }, "2026-12-03")?.field).toBe("name");
    expect(checkVenueEnquiry({ ...ok, mobile: "12345" }, "2026-12-03")?.field).toBe("mobile");
    expect(checkVenueEnquiry({ ...ok, mobile: "5876543210" }, "2026-12-03")?.field).toBe("mobile");
    expect(checkVenueEnquiry({ ...ok, preferredDate: "" }, "2026-12-03")?.field).toBe("preferredDate");
    expect(checkVenueEnquiry({ ...ok, preferredDate: "2026-12-02" }, "2026-12-03")?.field).toBe("preferredDate");
  });
});

describe("helpers", () => {
  it("uses the admin's heading, else the venue default", () => {
    expect(venueHeading({ sectionTitles: {} }, "about")).toBe("About this venue");
    expect(venueHeading({ sectionTitles: { about: "Our story" } }, "about")).toBe("Our story");
    expect(venueHeading({ sectionTitles: {} }, "similar")).toBe("Similar vendors");
  });
  it("builds the subtitle, image list, stars and map link", () => {
    expect(venueSubtitle({ area: "Greater Noida West", locality: "Sector 1" }, "Banquet hall")).toBe("Banquet hall in Sector 1, Greater Noida West");
    expect(venueSubtitle({ area: "Noida", locality: null }, null)).toBe("Wedding venue in Noida");
    expect(venueImages({ coverImageUrl: "a.jpg", gallery: [{ id: "1", url: "a.jpg", sortOrder: 0 }, { id: "2", url: "b.jpg", sortOrder: 1 }, { id: "3", url: "", sortOrder: 2 }] })).toEqual(["a.jpg", "b.jpg"]);
    expect(venueImages({ coverImageUrl: null, gallery: [] })).toEqual([]);
    expect(starText(4.4)).toBe("★★★★☆");
    expect(starText(9)).toBe("★★★★★");
    const base = { name: "City Light", address: null, area: "Noida", locality: null };
    expect(venueMapHref({ ...base, googleMapsUrl: "https://maps.app.goo.gl/x" })).toBe("https://maps.app.goo.gl/x");
    expect(venueMapHref({ ...base, googleMapsUrl: "javascript:alert(1)" })).toContain("google.com/maps/search");
  });
});

describe("defaultVenueFaqs", () => {
  it("answers from the venue's details", () => {
    const faqs = defaultVenueFaqs(
      venueView({
        quickInfo: [
          { label: "Veg price", value: "₹1,200 per plate" },
          { label: "Non-veg price", value: "₹1,500 per plate" },
          { label: "Max guests", value: "500 guests" },
          { label: "Parking", value: "120 cars" },
          { label: "Alcohol allowed", value: "Yes" },
          { label: "In-house decor", value: "Yes" },
        ],
      }),
    );
    const answer = (q: RegExp) => faqs.find((f) => q.test(f.question))?.answer;
    expect(answer(/guests/)).toBe("The venue hosts up to 500 guests.");
    expect(answer(/price/)).toBe("Starting prices are ₹1,200 for veg and ₹1,500 for non-veg per plate.");
    expect(answer(/parking/)).toBe("Yes, parking for 120 cars.");
    expect(answer(/alcohol/)).toMatch(/^Yes/);
    expect(answer(/decoration/)).toMatch(/^Yes/);
    expect(answer(/cancellation/)).toBe("Shared by the venue on enquiry.");
  });
  it("never claims what the listing does not say", () => {
    const faqs = defaultVenueFaqs(venueView({ quickInfo: [] }));
    expect(faqs).toHaveLength(6);
    expect(faqs.every((f) => f.answer === "Shared by the venue on enquiry.")).toBe(true);
  });
});

describe("reviewMeta", () => {
  it("shows the event and month, as in the design", () => {
    expect(reviewMeta({ eventType: "Wedding", reviewDate: "2026-03-14", source: "google" })).toBe("Wedding · Mar 2026");
    expect(reviewMeta({ eventType: null, reviewDate: "2026-11-02", source: "customer" })).toBe("Nov 2026");
    expect(reviewMeta({ eventType: "Sangeet", reviewDate: null, source: "customer" })).toBe("Sangeet");
    expect(reviewMeta({ eventType: null, reviewDate: null, source: "google" })).toBe("Google review");
  });
});
