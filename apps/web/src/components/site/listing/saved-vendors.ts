"use client";

import { useState, useSyncExternalStore } from "react";

/** Vendors saved in this browser, and sharing a vendor page; used by every vendor page layout. */

const SAVED_KEY = "nsb:saved-vendors";
const SAVED_EVENT = "nsb:saved-change";

/** The saved list as stored (a string, so React can compare snapshots); "[]" when storage is blocked. */
function savedSnapshot(): string {
  try {
    return localStorage.getItem(SAVED_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseSaved(raw: string): string[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

/** Follows saves from this tab and from other tabs. */
function subscribeSaved(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(SAVED_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(SAVED_EVENT, onChange);
  };
}

/** Whether this vendor is saved, and a toggle. With storage blocked the toggle still works for this visit. */
export function useSavedVendor(slug: string) {
  const stored = useSyncExternalStore(subscribeSaved, savedSnapshot, () => "[]");
  const [fallback, setFallback] = useState<boolean | null>(null);
  const saved = fallback ?? parseSaved(stored).includes(slug);

  function toggle() {
    const next = !saved;
    try {
      const rest = parseSaved(savedSnapshot()).filter((s) => s !== slug);
      localStorage.setItem(SAVED_KEY, JSON.stringify(next ? [...rest, slug] : rest));
      window.dispatchEvent(new Event(SAVED_EVENT));
    } catch {
      setFallback(next);
    }
    return next;
  }

  return { saved, toggle };
}

/** The phone's share sheet, else the link is copied. "failed" when dismissed or the clipboard is unavailable. */
export async function sharePage(title: string): Promise<"shared" | "copied" | "failed"> {
  const url = window.location.href;
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return "shared";
    }
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
