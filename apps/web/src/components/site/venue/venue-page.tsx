import { type ListingDetail, type ListingReview, type ListingSection, listingPlace, WEDDING_EVENT_TYPES } from "@nsb/shared";
import { youTubeId } from "@nsb/shared/client";
import { ServiceIcon } from "../listing/service-icon";
import { aboutBlocks, DEFAULT_VENUE_EVENTS, defaultVenueFaqs, headlinePrice, reviewMeta, shortUnit, starText, venueHeading, venueImages, venueMapHref, venueServices, venueSubtitle, venueView } from "./venue-data";
import { EnquireLink, VenueEnquiry, VenueEnquiryProvider } from "./venue-enquiry";
import { VenueGallery } from "./venue-gallery";
import { VenueAbout, VenueVideos } from "./venue-widgets";
import "./venue-page.css";

/**
 * Wedding Venues detail page, after "The City Light Banquet" reference page: title, photo collage,
 * sticky section tabs and an enquiry card beside the page (a bottom sheet on phones). Every section
 * shows only when the listing has data for it. Other categories keep the shared vendor template.
 */

const CROWN = (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M3 18h18l1-11-5 4-5-7-5 7-5-4z" />
    <rect x="3" y="19.5" width="18" height="2" rx="1" />
  </svg>
);
const WHATSAPP = (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12z" />
    <path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z" />
  </svg>
);

/** Short tab labels; the section headings themselves can be renamed by the admin. */
const TAB_LABELS: Partial<Record<ListingSection, string>> = {
  about: "About",
  videos: "Videos",
  services: "Services",
  faqs: "FAQs",
  reviews: "Reviews",
  location: "Location",
};

const reviewsLabel = (count: number) => `${count.toLocaleString("en-IN")} ${count === 1 ? "review" : "reviews"}`;

function ReviewCard({ review }: { review: ListingReview }) {
  return (
    <div className="vd-rv">
      <div className="vd-st" aria-label={`${review.rating} out of 5 stars`}>
        {starText(review.rating)}
      </div>
      {review.text && <p className="vd-t">“{review.text}”</p>}
      <div className="vd-by">
        <div className="vd-av" aria-hidden>
          {review.authorName.trim().charAt(0).toUpperCase() || "G"}
        </div>
        <div>
          <b>{review.authorName}</b>
          <small>
            {reviewMeta(review)}
            {review.isVerified && " · Verified"}
          </small>
        </div>
      </div>
    </div>
  );
}

/** A plain street-map drawing with the venue's pin and name; the real map opens on Google Maps. */
function MapPreview({ name }: { name: string }) {
  const label = name.length > 44 ? `${name.slice(0, 43)}…` : name;
  const width = Math.min(560, Math.max(160, label.length * 8 + 48));
  return (
    <svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Map preview of ${name}`}>
      <rect width="800" height="300" fill="#eef2f6" />
      <rect x="30" y="30" width="200" height="95" rx="10" fill="#d6ecd0" />
      <rect x="600" y="205" width="170" height="75" rx="10" fill="#d6ecd0" />
      <rect x="340" y="205" width="90" height="60" rx="6" fill="#e1e7ee" />
      <rect x="460" y="215" width="90" height="50" rx="6" fill="#e1e7ee" />
      <rect x="620" y="60" width="120" height="70" rx="6" fill="#e1e7ee" />
      <rect x="60" y="205" width="120" height="60" rx="6" fill="#e1e7ee" />
      {[
        { stroke: "#d3dae3", w: 24 },
        { stroke: "#fff", w: 19 },
      ].map(({ stroke, w }) => (
        <g key={stroke} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round">
          <path d="M-20 175H820" />
          <path d="M300-20V320" />
          <path d="M-20 275L820 60" />
          <path d="M560-20V320" strokeWidth={w / 2} />
        </g>
      ))}
      <ellipse cx="400" cy="152" rx="14" ry="5" fill="rgba(0,0,0,.25)" />
      <path d="M400 150C386 132 378 120 378 108A22 22 0 1 1 422 108C422 120 414 132 400 150z" fill="#dc2626" />
      <circle cx="400" cy="108" r="8" fill="#fff" />
      <rect x={400 - width / 2} y="50" width={width} height="30" rx="15" fill="#fff" stroke="#d3dae3" />
      <text x="400" y="70" textAnchor="middle" fontFamily="Inter,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#0f172a">
        {label}
      </text>
    </svg>
  );
}

export function VenuePage({ listing, whatsappHref }: { listing: ListingDetail; whatsappHref: string | null }) {
  const view = venueView(listing);
  const images = venueImages(listing);
  const place = listingPlace(listing);
  const mapHref = venueMapHref(listing);
  const about = aboutBlocks(listing.about);
  const services = venueServices(listing.services);
  const groups = (listing.serviceGroups ?? []).filter((g) => g.items?.length);
  const ownFaqs = (listing.faqs ?? []).filter((f) => f.question && f.answer);
  // No FAQ from the admin: the design's questions, answered from this venue's details.
  const faqs = ownFaqs.length ? ownFaqs : defaultVenueFaqs(view);
  const events = view.events.length ? view.events : DEFAULT_VENUE_EVENTS;
  const reviews = listing.reviews ?? [];
  const hasVideos = (listing.videos ?? []).some((v) => youTubeId(v.url));
  const price = headlinePrice(view.prices);
  const rating = listing.rating;
  const heading = (section: ListingSection) => venueHeading(listing, section);

  const shown: Partial<Record<ListingSection, boolean>> = {
    about: about.length > 0,
    videos: hasVideos,
    // Services, FAQs and Reviews always show: Ideal for and the FAQ have defaults, and Reviews has an empty state.
    services: true,
    faqs: true,
    reviews: true,
    location: true,
  };
  const tabs = (Object.keys(TAB_LABELS) as ListingSection[]).filter((s) => shown[s]);

  return (
    <VenueEnquiryProvider>
      <div className="vd">
        <div className="vd-wrap">
          <div className="vd-tr">
            <h1>{listing.name}</h1>
            {listing.isElite && (
              <span className="vd-elite">
                {CROWN}
                <span>The Elite 10</span>
              </span>
            )}
          </div>

          <VenueGallery name={listing.name} slug={listing.slug} images={images} />

          <div className="vd-sub">
            <div className="vd-sl">{venueSubtitle(listing, view.venueType)}</div>
            <div className="vd-sr">
              {rating && (
                <>
                  <a href="#reviews">
                    <span className="vd-star">★</span> <b>{rating.average.toFixed(1)}</b>
                    {rating.count > 0 && (
                      <>
                        {" · "}
                        <u>{reviewsLabel(rating.count)}</u>
                      </>
                    )}
                  </a>
                  <span aria-hidden>·</span>
                </>
              )}
              <a href="#location">
                <u>View on map</u>
              </a>
            </div>
          </div>

          <div className="vd-layout">
            <div className="vd-main">
              <nav className="vd-tabs" aria-label="Sections">
                {tabs.map((s) => (
                  <a key={s} href={`#${s}`}>
                    {TAB_LABELS[s]}
                  </a>
                ))}
              </nav>

              {shown.about && (
                <section id="about" className="vd-sec">
                  <h2>{heading("about")}</h2>
                  <VenueAbout>
                    {about.map((block, i) =>
                      block.kind === "heading" ? (
                        <h3 key={i}>{block.text}</h3>
                      ) : (
                        <p key={i}>{block.text}</p>
                      ),
                    )}
                  </VenueAbout>
                </section>
              )}

              {(view.facts.length > 0 || view.features.length > 0) && (
                <section className="vd-sec">
                  {view.facts.length > 0 && (
                    <dl className="vd-facts">
                      {view.facts.map((fact) => (
                        <div key={fact.label}>
                          <dt>{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {view.features.length > 0 && (
                    <ul className="vd-trust">
                      {view.features.map((f) => (
                        <li key={f}>
                          <ServiceIcon text={f} className="vd-ic" strokeWidth={1.75} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              {shown.videos && (
                <section id="videos" className="vd-sec">
                  <h2>{heading("videos")}</h2>
                  <VenueVideos name={listing.name} videos={listing.videos} />
                </section>
              )}

              {shown.services && (
                <section id="services" className="vd-sec">
                  <h2>{heading("services")}</h2>
                  {services.length > 0 && (
                    <ul className="vd-amen">
                      {services.map((s, i) => (
                        <li key={`${s.title}-${i}`}>
                          <ServiceIcon text={s.title} className="vd-ic" strokeWidth={1.75} />
                          <span>
                            {s.title}
                            {s.detail && <small>{s.detail}</small>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {groups.map((group, g) => (
                    <div key={`${group.title}-${g}`}>
                      <h3>{group.title}</h3>
                      <ul className="vd-amen">
                        {venueServices(group.items).map((s, i) => (
                          <li key={`${s.title}-${i}`}>
                            <ServiceIcon text={s.title} className="vd-ic" strokeWidth={1.75} />
                            <span>
                              {s.title}
                              {s.detail && <small>{s.detail}</small>}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <h3 className={services.length || groups.length ? undefined : "vd-first"}>Ideal for</h3>
                  <ul className="vd-tg">
                    {events.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </section>
              )}

              {shown.faqs && (
                <section id="faqs" className="vd-sec">
                  <h2>{heading("faqs")}</h2>
                  {faqs.map((faq, i) => (
                    <details key={`${faq.question}-${i}`}>
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </section>
              )}

              <section id="reviews" className="vd-sec">
                <h2>{heading("reviews")}</h2>
                {rating ? (
                  <div className="vd-score">
                    <div className="vd-n">{rating.average.toFixed(1)}</div>
                    <div>
                      <div className="vd-st" aria-label={`${rating.average.toFixed(1)} out of 5 stars`}>
                        {starText(rating.average)}
                      </div>
                      <div>
                        {rating.count > 0
                          ? `${reviewsLabel(rating.count)} ${rating.source === "google" ? "on Google" : "on Noida Super Bazaar"}`
                          : rating.source === "google"
                            ? "Google rating"
                            : "Guest rating"}
                      </div>
                    </div>
                    {rating.source === "google" && listing.googleMapsUrl && /^https?:\/\//i.test(listing.googleMapsUrl) && (
                      <a className="vd-btn" href={listing.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                        View on Google
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="vd-score is-empty">
                    <div className="vd-st" aria-hidden>
                      ☆☆☆☆☆
                    </div>
                    <div>No guest reviews yet. Reviews from guests who held their functions here will appear in this section.</div>
                  </div>
                )}
                {reviews.length > 0 && (
                  <div className="vd-rg">
                    {reviews.map((r) => (
                      <ReviewCard key={r.id} review={r} />
                    ))}
                  </div>
                )}
              </section>

              <section id="location" className="vd-sec">
                <h2>{heading("location")}</h2>
                <div className="vd-mp">
                  <a href={mapHref} target="_blank" rel="noopener noreferrer" aria-label={`Open ${listing.name} on Google Maps`}>
                    <MapPreview name={listing.name} />
                  </a>
                  <div className="vd-mc">
                    <b>{listing.name}</b>
                    {listing.address || place}
                    <br />
                    <a href={mapHref} target="_blank" rel="noopener noreferrer">
                      View larger map
                    </a>
                  </div>
                </div>
                <p className="vd-addr">
                  <b>{place}</b>
                  {listing.address && (
                    <>
                      <br />
                      <span>{listing.address}</span>
                    </>
                  )}
                </p>
                <a className="vd-maps" href={mapHref} target="_blank" rel="noopener noreferrer">
                  Open in Google Maps →
                </a>
                <div className="vd-visit">
                  <div>
                    <b>Schedule a visit</b>
                    <br />
                    <span>See the venue in person and get your questions answered.</span>
                  </div>
                  <EnquireLink className="vd-btn">Request a visit</EnquireLink>
                </div>
              </section>
            </div>

            <VenueEnquiry listingId={listing.id} vendorName={listing.name} prices={view.prices} eventTypes={WEDDING_EVENT_TYPES} whatsappHref={whatsappHref} />
          </div>
        </div>

        {/* Phones: the headline price, WhatsApp and Enquire stay at the bottom of the screen. */}
        <div className="vd-mb">
          <div className="vd-mbl">
            {price ? (
              <b>
                {price.amount} {price.unit && <small>{shortUnit(price.unit)}</small>}
              </b>
            ) : (
              <b className="vd-mbn">{listing.name}</b>
            )}
            <small>{rating ? `★ ${rating.average.toFixed(1)}${rating.count > 0 ? ` · ${reviewsLabel(rating.count)}` : ""}` : place}</small>
          </div>
          <div className="vd-mbr">
            {whatsappHref && (
              <a className="vd-mwa" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                {WHATSAPP}
              </a>
            )}
            <EnquireLink className="vd-btn">Enquire</EnquireLink>
          </div>
        </div>
      </div>
    </VenueEnquiryProvider>
  );
}
