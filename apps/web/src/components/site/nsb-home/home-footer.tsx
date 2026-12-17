import Link from "next/link";
import { type Category, FOOTER_SOCIAL_LABELS, type FooterSettings } from "@nsb/shared";
import { companyLinks, FooterLink, footerCategories, legalLinks, telHref, visibleSocials } from "../footer-links";
import { Icon } from "./bits";
import { FOOD_CARD, HOME_ICON, SOCIAL_ICON } from "./content";

/** The home page's footer (NSB_Home_new.html), with the same links and admin settings as the site footer. */
export function HomeFooter({ categories, footer }: { categories: Category[]; footer: FooterSettings }) {
  const socials = visibleSocials(footer);
  return (
    <footer className="wrap">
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
              {footerCategories(categories).map((c) => (
                <FooterLink key={c.id} href={c.href}>
                  {c.label}
                </FooterLink>
              ))}
              <a href={FOOD_CARD.href}>{FOOD_CARD.name}</a>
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

/** The phone's floating bar: Home, Advertise and, when set in admin, WhatsApp. */
export function HomeTabBar({ whatsappHref }: { whatsappHref: string | null }) {
  return (
    <nav className="bar" aria-label="Quick navigation">
      <Link href="/" className="on" aria-current="page">
        <i>
          <Icon d={HOME_ICON.home} size={22} stroke={1.8} />
        </i>
        Home
      </Link>
      <Link href="/partner-with-us">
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
