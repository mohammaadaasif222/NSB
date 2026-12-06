"use client";

import { createContext, type FormEvent, type ReactNode, useContext, useEffect, useId, useRef, useState } from "react";
import type { ProjectEnquiryResult, ProjectLeadSource } from "@nsb/shared";
import { todayInIndia } from "@nsb/shared/client";
import { postJson } from "@/lib/site-client";
import { Honeypot, honeypotValue } from "../honeypot";
import { useModalBehaviour } from "../use-modal-behaviour";
import "../sheet.css";

/** Who the visitor wants to reach, and which button they pressed. */
export interface LeadTarget {
  /** Omit for "Get a callback" from the NSB team. */
  projectId?: string;
  /** Shown as "Share your details to view …'s number". */
  advertiser: string;
  advertiserType?: "builder" | "broker";
  source: ProjectLeadSource;
}

const LeadContext = createContext<(target: LeadTarget) => void>(() => {});

/** Each button's title, line and submit label, as in real-esatate-details-page-mobile.html. */
const COPY: Record<ProjectLeadSource, [title: string, line: string, submit: string]> = {
  "View Number": ["View contact number", "Enter your details to see the number.", "View Number"],
  "Site visit": ["Schedule a site visit", "Pick a day and our team will confirm the timing.", "Request visit"],
  Callback: ["Request a callback", "Our team will call you shortly.", "Request callback"],
  "Price sheet": ["Get the price sheet", "Share your details and we will send it.", "Send request"],
  Brochure: ["Download brochure", "Share your details to get the brochure.", "Get brochure"],
  Enquiry: ["Enquire about this project", "Share your details and our team will contact you.", "Submit"],
};

/** Wraps a real estate page so any LeadButton on it opens the one View Number dialog. */
export function LeadProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<LeadTarget | null>(null);
  return (
    <LeadContext.Provider value={setTarget}>
      {children}
      {target && <LeadDialog target={target} onClose={() => setTarget(null)} />}
    </LeadContext.Provider>
  );
}

export function LeadButton({ className = "re-btn", children, ...target }: LeadTarget & { className?: string; children: ReactNode }) {
  const open = useContext(LeadContext);
  return (
    <button type="button" className={className} onClick={() => open(target)}>
      {children}
    </button>
  );
}

const MOBILE = /^[6-9]\d{9}$/;

/** The site visit's preferred days. */
const VISIT_DAYS = [
  { value: "today", label: "Today" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "weekend", label: "This weekend" },
] as const;

/** A visit day as a date (YYYY-MM-DD, India time): this weekend is today on a weekend, else Saturday. */
function visitDayDate(day: string, today: string) {
  const date = new Date(`${today}T00:00:00Z`);
  const weekday = date.getUTCDay();
  const add = day === "tomorrow" ? 1 : day === "weekend" ? (weekday === 0 || weekday === 6 ? 0 : 6 - weekday) : 0;
  date.setUTCDate(date.getUTCDate() + add);
  return date.toISOString().slice(0, 10);
}

/** "9810012345" → "98100 12345". */
const spaced = (phone: string) => `${phone.slice(0, 5)} ${phone.slice(5)}`;

function LeadDialog({ target, onClose }: { target: LeadTarget; onClose: () => void }) {
  const id = useId();
  const dialog = useModalBehaviour(onClose);

  return (
    <div className="re-mo nsb-sheet-mo" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialog} className="re-md nsb-sheet" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`}>
        <button type="button" className="re-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <LeadForm target={target} titleId={`${id}-title`} onDone={onClose} autoFocus />
      </div>
    </div>
  );
}

/**
 * The lead form from real-esatate-details-page-mobile.html, on every real estate page and screen:
 * name and mobile, plus a preferred day for a site visit. Saved as a lead in Admin › Leads › Real
 * Estate; the visitor then sees the advertiser's number.
 */
function LeadForm({
  target,
  titleId,
  autoFocus = false,
  onDone,
}: {
  target: LeadTarget;
  titleId: string;
  autoFocus?: boolean;
  onDone: () => void;
}) {
  const id = useId();
  const nameInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<"name" | "mobile" | null>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ProjectEnquiryResult | null>(null);
  // "Schedule a site visit" asks name, mobile and visit dates; the callbacks only name and mobile.
  const visit = target.source === "Site visit";
  const today = todayInIndia();

  useEffect(() => {
    if (autoFocus) nameInput.current?.focus();
  }, [autoFocus]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    // Autofill can bring the country code.
    const mobile = String(form.get("mobile") ?? "").replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    setInvalid(null);
    if (!name) {
      setInvalid("name");
      return setError("Please enter your name.");
    }
    if (!MOBILE.test(mobile)) {
      setInvalid("mobile");
      return setError("Enter a valid 10-digit mobile number.");
    }
    const visitDate = visitDayDate(String(form.get("visitDay") ?? "today"), today);
    setError("");
    setPending(true);
    try {
      const { res, error: refused } = await postJson("/api/enquiries/project", {
        projectId: target.projectId,
        source: target.source,
        name,
        mobile,
        siteVisit: visit,
        visitDate: visit ? visitDate : undefined,
        agreed: true,
        website: honeypotValue(form),
      });
      if (res.ok) {
        setResult((await res.json()) as ProjectEnquiryResult);
        return;
      }
      setError(
        refused?.issues?.[0]?.message ??
          (res.status === 404
            ? "This project is no longer listed."
            : res.status === 429
              ? "Too many requests. Please try again shortly."
              : "Something went wrong. Please try again."),
      );
    } catch {
      setError("Could not send your details. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  const who = target.advertiserType === "broker" ? "Broker" : target.projectId ? "Builder" : "NSB team";
  return result ? (
    <div className="re-nm" role="status">
      <h3 id={titleId}>{who} contact</h3>
      {result.phone ? (
        <>
          <b>
            <a href={`tel:+91${result.phone}`}>+91 {spaced(result.phone)}</a>
          </b>
          <p>Your enquiry has been shared with {result.advertiserName ?? target.advertiser}.</p>
        </>
      ) : (
        <p style={{ marginTop: 10 }}>Thank you. The NSB team will call you back shortly.</p>
      )}
      {result.brochureUrl && target.source === "Brochure" && (
        <a className="re-btn" href={result.brochureUrl} target="_blank" rel="noopener noreferrer">
          Download brochure
        </a>
      )}
      <button type="button" className="re-btn o" onClick={onDone} style={{ marginLeft: 8 }}>
        Done
      </button>
    </div>
  ) : (
    <form onSubmit={onSubmit} noValidate className="re-cf">
      <Honeypot />
      <h3 id={titleId}>{COPY[target.source][0]}</h3>
      <p className="ps">{COPY[target.source][1]}</p>
      <div className="re-fl">
        <label className="t" htmlFor={`${id}-name`}>
          Name
        </label>
        <input
          ref={nameInput}
          id={`${id}-name`}
          name="name"
          className="re-in"
          placeholder="Your full name"
          maxLength={80}
          autoComplete="name"
          aria-invalid={invalid === "name" || undefined}
        />
      </div>
      <div className="re-fl">
        <label className="t" htmlFor={`${id}-mobile`}>
          Mobile number
        </label>
        <div className="re-ph">
          <span>+91</span>
          <input
            id={`${id}-mobile`}
            name="mobile"
            className="re-in"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit number"
            aria-invalid={invalid === "mobile" || undefined}
          />
        </div>
      </div>
      {visit && (
        <fieldset className="re-fl">
          <legend className="t">Preferred day</legend>
          <div className="re-days">
            {VISIT_DAYS.map((d) => (
              <label key={d.value}>
                <input type="radio" name="visitDay" value={d.value} defaultChecked={d.value === "today"} />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <p className="re-er" role="alert">
        {error}
      </p>
      <button type="submit" className="re-btn re-cf-b" disabled={pending}>
        {pending ? "Sending…" : COPY[target.source][2]}
      </button>
      <p className="re-cs re-cf-n">
        We respect your privacy. By submitting, you agree to the <b>Terms</b> and <b>Privacy Policy</b>.
      </p>
    </form>
  );
}
