import Link from "next/link";
import { type Category, FOOTER_SOCIAL_LABELS, FOOTER_SOCIALS, type FooterSettings } from "@nsb/shared";
import { jakarta } from "@/lib/fonts";
import { Icon } from "./nsb-home/bits";
import { CATEGORY_LOOK, DEFAULT_LOOK, FOOD_CARD, SOCIAL_ICON } from "./nsb-home/content";
import "./site-footer.css";

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "NSB Verification Policy", href: "/disclaimer#verification-policy" },
  { label: "Contact Us", href: "https://wa.me/919811590088" },
];

const legalLinks = [
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

function FooterLink({ href, children }: { href: string; children: string }) {
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href}>{children}</Link>
  );
}

/** The live categories, by their names in admin. */
const liveCategories = (categories: Category[]) =>
  [
    { id: "wedding", label: categories.find((c) => c.slug === "wedding")?.name ?? "Wedding", href: "/wedding" },
    { id: "real-estate", label: categories.find((c) => c.slug === "real-estate")?.name ?? "Real Estate", href: "/real-estate" },
  ].filter(({ id }) => (CATEGORY_LOOK[id] ?? DEFAULT_LOOK).live);

/** The site footer on every page (NSB_Home_new.html). Phone and social links come from Admin › Home page › Footer. */
export function SiteFooter({ categories, footer }: { categories: Category[]; footer: FooterSettings }) {
  const socials = FOOTER_SOCIALS.filter((social) => footer.socials[social].visible && footer.socials[social].url);
  return (
    <footer className={`nsb-ft ${jakarta.variable}`}>
      <div className="ft">
        <div className="ft-top">
          <div className="ft-b">
            <span className="ft-c">Trusted hyperlocal platform for Noida</span>
            <span className="ft-c">Verified local businesses &amp; services</span>
            {footer.showPhone && footer.phone && (
              <a className="ft-ph" href={telHref(footer.phone)}>
                {footer.phone}
              </a>
            )}
          </div>
          <div className="ft-cols">
            <nav aria-label="Company">
              <h4>Company</h4>
              {companyLinks.map(({ label, href }) => (
                <FooterLink key={label} href={href}>
                  {label}
                </FooterLink>
              ))}
            </nav>
            <nav aria-label="Categories">
              <h4>Categories</h4>
              {liveCategories(categories).map((c) => (
                <FooterLink key={c.id} href={c.href}>
                  {c.label}
                </FooterLink>
              ))}
              <Link href={`/${FOOD_CARD.href}`}>{FOOD_CARD.name}</Link>
              <span>More opening soon</span>
            </nav>
            <nav className="ft-hl" aria-label="Help and legal">
              <h4>Help &amp; Legal</h4>
              {legalLinks.map(({ label, href }) => (
                <FooterLink key={label} href={href}>
                  {label}
                </FooterLink>
              ))}
            </nav>
          </div>
        </div>
        {socials.length > 0 && (
          <div className="ft-soc">
            {socials.map((social) => (
              <a key={social} className="ft-s" href={footer.socials[social].url} target="_blank" rel="noopener noreferrer" aria-label={FOOTER_SOCIAL_LABELS[social]}>
                <Icon d={SOCIAL_ICON[social]} size={18} stroke={1.8} />
              </a>
            ))}
          </div>
        )}
        <p className="ft-cp">© {new Date().getFullYear()} Noida Super Bazaar. All rights reserved.</p>
      </div>
    </footer>
  );
}
