import Link from "next/link";
import { type Category, FOOTER_SOCIALS, type FooterSettings } from "@nsb/shared";
import { CATEGORY_LOOK, DEFAULT_LOOK } from "./nsb-home/content";

/** Footer links and helpers shared by the site footer and the home page footer. */

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Partner With Us", href: "/partner-with-us" },
  { label: "NSB Verification Policy", href: "/disclaimer#verification-policy" },
  { label: "Contact Us", href: "https://wa.me/919811590088" },
];

export const legalLinks = [
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export function FooterLink({ href, children }: { href: string; children: string }) {
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href}>{children}</Link>
  );
}

/** The social links set and shown in Admin › Home page › Footer. */
export const visibleSocials = (footer: FooterSettings) => FOOTER_SOCIALS.filter((social) => footer.socials[social].visible && footer.socials[social].url);

/** The footer's Categories column: the live categories, by their names in admin. */
export const footerCategories = (categories: Category[]) =>
  [
    { id: "wedding", label: categories.find((category) => category.slug === "wedding")?.name ?? "Wedding", href: "/wedding" },
    {
      id: "real-estate",
      label: categories.find((category) => category.slug === "real-estate")?.name ?? "Real Estate",
      href: "/real-estate",
    },
  ].filter(({ id }) => (CATEGORY_LOOK[id] ?? DEFAULT_LOOK).live);
