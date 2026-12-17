import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Category, ListingCounts } from "@nsb/shared";
import { locationPlace, type SiteLocation } from "@/lib/location";
import { HomeLink, Icon } from "./bits";
import {
  CATEGORY_ART,
  CATEGORY_LOOK,
  type CategoryLook,
  DEALS,
  DEFAULT_LOOK,
  FAQS,
  FOOD_CARD,
  FOOD_PLACES,
  FOOD_SLOTS,
  FOOD_SLUGS,
  HIGHLIGHTS,
  HOME_AD,
  HOME_ICON,
  MARKETS,
  NEWS,
  PICKS,
  POPULAR_SEARCHES,
  SOON_NAMED,
  WEDDING_PHOTOS,
  WEDDING_TILES,
} from "./content";
import { ConfettiLink } from "./confetti-link";

const PARTNER = "/partner-with-us";

const lookOf = (c: Category) => CATEGORY_LOOK[c.slug] ?? DEFAULT_LOOK;

/** A section heading with its spark, an optional line under it and a link on the right. */
function SectionHead({ title, sub, more }: { title: string; sub?: string; more?: { label: string; href: string } }) {
  const heading = <h2>{title}</h2>;
  return (
    <div className="sh">
      {sub ? (
        <div>
          {heading}
          <p>{sub}</p>
        </div>
      ) : (
        heading
      )}
      {more && (
        <HomeLink className="more" href={more.href}>
          {more.label}
        </HomeLink>
      )}
    </div>
  );
}

function VerifiedBadge({ label = "Verified" }: { label?: string }) {
  return (
    <span className="vb">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={HOME_ICON.verified} />
      </svg>
      {label}
    </span>
  );
}

export function PopularSearches() {
  return (
    <p className="tl">
      <b>Popular searches:</b>{" "}
      {POPULAR_SEARCHES.map((s, i) => (
        <span key={s.href}>
          {i > 0 && " · "}
          <HomeLink href={s.href}>{s.label}</HomeLink>
        </span>
      ))}
    </p>
  );
}

/** A category card: a line icon on wide screens, a colour illustration on phones. */
function CategoryCard({ name, sub, icon, art, go }: { name: string; sub?: string; icon: string; art?: CategoryLook["art"]; go: string }) {
  return (
    <>
      <span className={`ci${art ? ` a-${art}` : ""}`}>
        <Icon d={icon} size={26} stroke={1.8} />
        {art && <svg className="ai" viewBox="0 0 48 48" aria-hidden dangerouslySetInnerHTML={{ __html: CATEGORY_ART[art] }} />}
      </span>
      <b>{name}</b>
      {sub && <small>{sub}</small>}
      <span className="go">{go} →</span>
    </>
  );
}

/**
 * Browse by category: the live categories in the order set in Admin › Home page, then Food & Cafes
 * (the section below) and a "Coming Soon" card naming the next categories. With a location chosen,
 * live categories show how many listings they have there.
 */
export function Categories({
  categories,
  counts,
  location,
  notifyHref,
}: {
  categories: Category[];
  counts: ListingCounts;
  location: SiteLocation | null;
  notifyHref: string | null;
}) {
  const place = locationPlace(location);
  const live = categories.filter((c) => lookOf(c).live);
  const soon = categories.filter((c) => !lookOf(c).live && !FOOD_SLUGS.includes(c.slug));
  const soonCard = <CategoryCard name="Coming Soon" sub={soon.slice(0, SOON_NAMED).map((c) => c.name).join(", ") || "More categories"} icon={HOME_ICON.plusCircle} art="soon" go="Notify me" />;

  return (
    <section className="sec catsec" id="categories">
      <div className="wrap">
        <SectionHead title="Browse by category" />
        <div className="cats">
          {live.map((c) => {
            const look = lookOf(c);
            const n = counts[c.slug] ?? 0;
            const sub = location ? (n ? `${n} in ${place}` : `None in ${place} yet`) : look.sub;
            const body = <CategoryCard name={c.name} sub={sub} icon={look.icon} art={look.art} go="Explore" />;
            return look.wedding ? (
              <ConfettiLink key={c.id} className="card cat cat-w" href={`/${c.slug}`}>
                {body}
              </ConfettiLink>
            ) : (
              <Link key={c.id} className="card cat" href={`/${c.slug}`}>
                {body}
              </Link>
            );
          })}
          <a className="card cat" href={FOOD_CARD.href}>
            <CategoryCard name={FOOD_CARD.name} sub={FOOD_CARD.sub} icon={FOOD_CARD.icon} art={FOOD_CARD.art} go="Explore" />
          </a>
          {notifyHref ? (
            <HomeLink className="card cat" href={notifyHref}>
              {soonCard}
            </HomeLink>
          ) : (
            <div className="card cat">{soonCard}</div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Plan your dream wedding: The Elite 10 band, then the wedding sub-categories from admin. */
export function Wedding({ subcategories }: { subcategories: Category[] }) {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead title="Plan your dream wedding" more={{ label: "View all", href: "/wedding" }} />
        <div className="wed">
          <div className="wed-l">
            <div className="el-d">
              <span className="el-em">
                <Icon d={HOME_ICON.crown} size={42} fill="#F5C542" />
              </span>
              <div className="el-t">
                <h3>
                  Own the Spotlight. <span>Join The Elite 10.</span>
                </h3>
                <p>Find our handpicked wedding experts for your big day.</p>
              </div>
              <Link className="btn-g" href={PARTNER}>
                <Icon d={HOME_ICON.crown} size={18} fill="#F5C542" />
                Claim Your Spot
              </Link>
            </div>
            <Link className="el-m" href="/wedding">
              <Icon d={HOME_ICON.crownSmall} size={26} fill="#F5C542" />
              Explore The Elite 10
            </Link>
          </div>
          <div className="wed-grid">
            {subcategories.slice(0, WEDDING_TILES).map((c) => {
              const photo = c.imageUrl ? { src: c.imageUrl, position: "50% 50%" } : WEDDING_PHOTOS[c.slug];
              return (
                <Link key={c.id} className="card wc" href={`/wedding/${c.slug}`}>
                  {photo ? (
                    <Image
                      className="wimg"
                      src={photo.src}
                      alt=""
                      width={400}
                      height={320}
                      sizes="(max-width: 820px) 33vw, (max-width: 1100px) 33vw, 190px"
                      style={{ objectPosition: photo.position }}
                    />
                  ) : (
                    <span className="wph">Photo</span>
                  )}
                  <span className="wn">{c.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppButton({ href }: { href: string }) {
  return (
    <a className="btn btn-wa" href={href} target="_blank" rel="noopener noreferrer">
      <Icon d={HOME_ICON.whatsapp} size={17} stroke={2} />
      WhatsApp
    </a>
  );
}

/** A card for a place still open in a section: "Your café here". */
function SlotCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="card fc slotc">
      <div className="fb">
        <b>{title}</b>
        <span className="mut">{text}</span>
        <Link className="btn btn-o" href={PARTNER}>
          Partner with us
        </Link>
      </div>
    </article>
  );
}

/** Food & Cafes: featured places (sample content) and open slots. `chat` builds each place's WhatsApp link. */
export function FoodCafes({ chat }: { chat: ((place: string) => string) | null }) {
  return (
    <section className="sec" id="food">
      <div className="wrap">
        <SectionHead title="Food & Cafes" sub="New launches and hand-picked places" more={{ label: "View all", href: "#food" }} />
        <div className="fgrid">
          {FOOD_PLACES.map((p) => (
            <article key={p.name} className="card fc">
              <div className="fimgw">
                <Image className="fimg" src={p.image} alt={p.alt} width={768} height={332} sizes="(max-width: 820px) 70vw, (max-width: 1100px) 50vw, 300px" />
              </div>
              <div className="fb">
                <div className="ot">
                  <b>{p.name}</b>
                  {p.verified && <VerifiedBadge />}
                </div>
                <span className="mut">{p.kind}</span>
                <span className="off">{p.offer}</span>
                <span className="mut">{p.where}</span>
                <div className="acts">
                  <a className="btn" href="#">
                    {p.cta}
                  </a>
                  {chat && <WhatsAppButton href={chat(p.name)} />}
                </div>
              </div>
            </article>
          ))}
          {Array.from({ length: FOOD_SLOTS }, (_, i) => (
            <SlotCard key={i} title="Your café here" text="Limited slots in this category. Get featured first in your area." />
          ))}
        </div>
        <p className="note">*Offer terms apply.</p>
      </div>
    </section>
  );
}

export function AdStrip() {
  return (
    <section className="sec adsec">
      <div className="wrap">
        <HomeLink className="adb" href={HOME_AD.href}>
          <Image className="adimg" src={HOME_AD.image} alt={HOME_AD.alt} width={1600} height={751} sizes="(max-width: 1200px) 100vw, 1160px" />
          <span className="ad-t">Ad</span>
        </HomeLink>
      </div>
    </section>
  );
}

/** A horizontal row on phones, a grid on wider screens. */
function Row({ className, children }: { className: string; children: ReactNode }) {
  return <div className={`row ${className}`}>{children}</div>;
}

/** NSB Verified listings: sample vendors, with their sample ratings. */
export function VerifiedListings() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead title="NSB Verified listings" sub="Hand-picked, verified local businesses." />
        <Row className="picks">
          {PICKS.map((p) => (
            <article key={p.name} className="card pick">
              <div className={`pimg${p.contain ? " contain" : ""}`}>
                <Image src={p.image} alt="" fill sizes="(max-width: 820px) 62vw, 290px" style={{ objectPosition: p.position }} />
                <VerifiedBadge />
              </div>
              <div className="pick-b">
                <b>{p.name}</b>
                <span className="mut">{p.area}</span>
                <span className="rt">
                  <Icon d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5l-5.4 3 1.2-6-4.5-4.2 6.1-.7z" size={14} fill="#f5a524" />
                  <b>4.8</b> (320)
                </span>
              </div>
            </article>
          ))}
        </Row>
      </div>
    </section>
  );
}

/** Today's best deals: sample offers. */
export function BestDeals() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead title="Today's best deals" sub="Flash offers updated daily. Grab them before they're gone." />
        <div className="fgrid">
          {DEALS.map((d) => (
            <article key={d.name} className="card fc">
              <div className="fimgw dimg">
                <Image src={d.image} alt="" fill sizes="(max-width: 820px) 70vw, 290px" style={{ objectPosition: d.position }} />
                <span className="dof">30% OFF</span>
              </div>
              <div className="fb">
                <div className="ot">
                  <b>{d.name}</b>
                </div>
                <span className="off">{d.text}</span>
                <span className="mut">{d.area}</span>
                <div className="acts">
                  <a className="btn btn-o" href="#">
                    Claim now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PopularMarkets() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead title="Popular markets in Noida" sub="Discover local shops and services by area" />
        <Row className="mks">
          {MARKETS.map((m) => (
            <a key={m} className="card mk" href="#">
              <span className="ci">
                <Icon d={HOME_ICON.pin} size={22} stroke={1.8} />
              </span>
              <b>{m}</b>
            </a>
          ))}
        </Row>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section className="sec">
      <div className="wrap">
        <Row className="hls">
          {HIGHLIGHTS.map((h) => (
            <a key={h} className="hl" href="#">
              <span className="ey">Limited time offers</span>
              <b>{h}</b>
              <span className="go">Explore more →</span>
            </a>
          ))}
        </Row>
      </div>
    </section>
  );
}

export function PartnerCta() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="cta">
          <div className="cta-t">
            <h2>Not Every Business Gets Featured.</h2>
            <p>Join NSB’s exclusive network of selected businesses and give your brand the recognition it deserves.</p>
          </div>
          <Link className="btn arr" href={PARTNER}>
            Partner with NSB
          </Link>
        </div>
      </div>
    </section>
  );
}

/** What's New in Noida: articles to come. */
export function WhatsNew() {
  return (
    <section className="sec ng">
      <div className="wrap">
        <SectionHead title="What’s New in Noida" />
        <Row className="ngr">
          {NEWS.map((n) => (
            <article key={n.title} className="card">
              <span className="ngp">Photo</span>
              <small>{n.tag}</small>
              <b>{n.title}</b>
              <em>Coming soon</em>
            </article>
          ))}
        </Row>
      </div>
    </section>
  );
}

export function Faqs() {
  return (
    <section className="sec faq" id="faq">
      <div className="wrap">
        <SectionHead title="Frequently asked questions" />
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
