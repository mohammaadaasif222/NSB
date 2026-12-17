import Image from "next/image";
import Link from "next/link";
import { type Category, FOOTER_SOCIAL_LABELS, type FooterSettings } from "@nsb/shared";
import { companyLinks, FooterLink, footerCategories, legalLinks, telHref, visibleSocials } from "./footer-links";
import { Icon } from "./nsb-home/bits";
import { ICON, LOGO } from "./nsb-home/content";
import "./site-footer.css";

export function SiteFooter({ categories, footer }: { categories: Category[]; footer: FooterSettings }) {
  const socials = visibleSocials(footer);
  const liveCategories = footerCategories(categories);

  return (
    <footer className="nsb-footer">
      <div className="ft-w fgrid">
        <div className="fb">
          <Link className="footer-logo" href="/" aria-label="Noida Super Bazaar home">
            <Image src={LOGO} alt="" width={98} height={50} />
          </Link>
          <ul className="chk">
            <li>Trusted hyperlocal platform for Noida</li>
            <li>Verified local businesses &amp; services</li>
          </ul>
          {footer.showPhone && footer.phone && (
            <a className="fph" href={telHref(footer.phone)}>
              {footer.phone}
            </a>
          )}
        </div>
        <nav aria-label="Company">
          <h4>Company</h4>
          <ul className="fl">
            {companyLinks.map(({ label, href }) => (
              <li key={label}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Categories">
          <h4>Categories</h4>
          <ul className="fl">
            {liveCategories.map((category) => (
              <li key={category.id}>
                <FooterLink href={category.href}>{category.label}</FooterLink>
              </li>
            ))}
            <li>
              <span>More opening soon</span>
            </li>
          </ul>
        </nav>
        <nav aria-label="Help and legal">
          <h4>Help &amp; Legal</h4>
          <ul className="fl">
            {legalLinks.map(({ label, href }) => (
              <li key={label}>
                <FooterLink href={href}>{label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="ft-w fbot">
        <div className="soc">
          {socials.map((social) => (
            <a key={social} href={footer.socials[social].url} target="_blank" rel="noopener noreferrer" aria-label={FOOTER_SOCIAL_LABELS[social]}>
              <Icon d={ICON[social]} size={20} stroke={1.8} />
            </a>
          ))}
        </div>
        <span>© {new Date().getFullYear()} Noida Super Bazaar. All rights reserved.</span>
      </div>
    </footer>
  );
}
