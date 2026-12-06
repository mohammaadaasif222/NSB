"use client";

import { createContext, type FormEvent, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { todayInIndia } from "@nsb/shared/client";
import { Honeypot, honeypotValue } from "../honeypot";
import { sendEnquiry } from "../listing/send-enquiry";
import { useModalBehaviour } from "../use-modal-behaviour";
import { checkVenueEnquiry, type VenueEnquiryField, type VenuePrice } from "./venue-data";

/** Below this width the enquiry card becomes a bottom sheet, as in the design. */
const PHONE_QUERY = "(max-width: 900px)";
const NAME_ID = "venue-enquiry-name";

const SheetContext = createContext<{ open: boolean; setOpen: (open: boolean) => void }>({ open: false, setOpen: () => {} });

/** Holds whether the phone sheet is open, for the sheet and every button that opens it. */
export function VenueEnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  // Widening the window to desktop puts the card back in the sidebar.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia(PHONE_QUERY);
    const onChange = () => !mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return <SheetContext.Provider value={{ open, setOpen }}>{children}</SheetContext.Provider>;
}

/** Opens the sheet on phones; on desktop the card is already beside the page, so it moves to the name field. */
export function EnquireLink({ className, children }: { className: string; children: ReactNode }) {
  const { setOpen } = useContext(SheetContext);
  return (
    <a
      href="#enquire"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        if (window.matchMedia(PHONE_QUERY).matches) setOpen(true);
        else document.getElementById(NAME_ID)?.focus();
      }}
    >
      {children}
    </a>
  );
}

const ENQUIRY_FIELDS: VenueEnquiryField[] = ["name", "mobile", "preferredDate"];

/**
 * The enquiry card: starting prices, then name, phone, event type and date. Saved as a lead tagged
 * with this venue, like every vendor enquiry.
 */
export function VenueEnquiry({
  listingId,
  vendorName,
  prices,
  eventTypes,
  whatsappHref,
}: {
  listingId: string;
  vendorName: string;
  prices: VenuePrice[];
  eventTypes: readonly string[];
  whatsappHref: string | null;
}) {
  const { open, setOpen } = useContext(SheetContext);
  const close = () => setOpen(false);
  const sheet = useModalBehaviour(close, { open });
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<{ field: VenueEnquiryField | null; message: string } | null>(null);
  const unit = prices.find((p) => p.unit)?.unit ?? null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const values = { name: text("name"), mobile: text("mobile"), preferredDate: text("preferredDate") };
    const eventType = text("eventType");

    const problem = checkVenueEnquiry(values, todayInIndia());
    if (problem) return setError(problem);

    sending.current = true;
    setPending(true);
    setError(null);
    const refused = await sendEnquiry({
      ...values,
      listingId,
      eventType: eventType || undefined,
      // The API needs a message: this form asks for the venue's pricing.
      message: `Pricing request${eventType ? ` for ${eventType}` : ""} from the venue page.`,
      website: honeypotValue(form),
    });
    sending.current = false;
    setPending(false);

    if (!refused) {
      formEl.reset();
      setSent(true);
      return;
    }
    const field = ENQUIRY_FIELDS.find((f) => refused[f]) ?? null;
    setError({ field, message: (field && refused[field]) || refused.form || "Something went wrong. Please try again." });
  }

  const invalid = (field: VenueEnquiryField) => (error?.field === field ? { "aria-invalid": true, "aria-describedby": "venue-enquiry-note" } : {});

  return (
    <>
      <div
        ref={sheet}
        id="enquire"
        className={`vd-side${open ? " open" : ""}`}
        role={open ? "dialog" : "complementary"}
        aria-modal={open || undefined}
        aria-label="Enquire now"
      >
        <div className="vd-sh">
          <b>Enquire now</b>
          <button type="button" onClick={close} aria-label="Close">
            ✕
          </button>
        </div>

        {prices.length > 0 && (
          <>
            <div className="vd-sph">
              <b>{prices[0].diet ? "Starting Prices" : "Starting price"}</b>
              {unit && <span>{unit.charAt(0).toUpperCase() + unit.slice(1)}</span>}
            </div>
            {prices.map((p) => (
              <div key={p.label} className="vd-spr">
                {p.diet && <span className={`vd-dot ${p.diet === "veg" ? "v" : "n"}`} aria-hidden />}
                <span className="vd-spn">{p.label}</span>
                <span className="vd-spa">{p.amount}</span>
              </div>
            ))}
          </>
        )}

        {sent ? (
          <div className="vd-sent" role="status">
            <b>Enquiry sent</b>
            <p>{vendorName} will contact you shortly.</p>
            <button type="button" onClick={() => setSent(false)}>
              Send another enquiry
            </button>
          </div>
        ) : (
          <form className="vd-fm" onSubmit={onSubmit} noValidate>
            <Honeypot />
            <input id={NAME_ID} name="name" type="text" placeholder="Your name" aria-label="Your name" autoComplete="name" maxLength={80} {...invalid("name")} />
            <input name="mobile" type="tel" placeholder="Phone number" aria-label="Phone number" autoComplete="tel" inputMode="tel" maxLength={16} {...invalid("mobile")} />
            <div className="vd-row2">
              {eventTypes.length > 0 && (
                <select name="eventType" aria-label="Event type" defaultValue={eventTypes[0]}>
                  {eventTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              )}
              <input name="preferredDate" type="date" aria-label="Event date" min={todayInIndia()} {...invalid("preferredDate")} />
            </div>
            <button className={`vd-btn${whatsappHref ? "" : " is-wide"}`} type="submit" disabled={pending}>
              {pending ? "Sending…" : "Request pricing"}
            </button>
            {whatsappHref && (
              <a className="vd-btn o" href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            )}
            <p id="venue-enquiry-note" className={`vd-note${error ? " is-error" : ""}`} role={error ? "alert" : undefined}>
              {error?.message ?? "Free to enquire · Shared only with this vendor and the NSB team"}
            </p>
          </form>
        )}
      </div>
      <div className={`vd-sbk${open ? " o" : ""}`} onClick={close} aria-hidden />
    </>
  );
}
