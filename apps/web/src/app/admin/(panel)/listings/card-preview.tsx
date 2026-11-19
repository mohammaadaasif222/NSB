"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import type { ListingSummary } from "@nsb/shared";
import { IconButton } from "@/components/admin/form";
import { ScaledPreview } from "@/components/admin/scaled-preview";
import { ListingCard, type ListingView } from "@/components/shared/listing-card";

/**
 * Real site widths of a card on a tablet or desktop: a grid card is half the results column; a
 * list card, or an Elite card (which spans the row), takes all of it.
 */
const GRID_CARD_WIDTH = 420;
const WIDE_CARD_WIDTH = 680;

/** The real site card, filled from the form as you type, drawn at its site width and scaled to fit. */
export function CardPreview({ listing }: { listing: ListingSummary }) {
  const [view, setView] = useState<ListingView>("grid");
  const wide = view === "list" || listing.isElite;
  return (
    <aside aria-label="Card preview" className="flex flex-col gap-3 xl:sticky xl:top-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Preview on the site</h2>
        <div className="flex rounded-md border border-zinc-300 bg-white p-0.5">
          {(["grid", "list"] as const).map((v) => (
            <IconButton key={v} label={v === "grid" ? "Grid card" : "List card"} aria-pressed={view === v} onClick={() => setView(v)} className="aria-pressed:bg-zinc-900 aria-pressed:text-white">
              {v === "grid" ? <LayoutGrid className="size-4" aria-hidden /> : <List className="size-4" aria-hidden />}
            </IconButton>
          ))}
        </div>
      </div>
      <div inert className="rounded-lg bg-white p-4 font-sans shadow-sm ring-1 ring-zinc-200">
        <ScaledPreview width={wide ? WIDE_CARD_WIDTH : GRID_CARD_WIDTH}>
          <ListingCard listing={listing} href="#" view={view} />
        </ScaledPreview>
      </div>
      <p className="text-xs text-zinc-500">
        The card shows the first four key details. Highlighted fields such as price come first.{wide && " Wide cards are shown smaller to fit."}
      </p>
    </aside>
  );
}
