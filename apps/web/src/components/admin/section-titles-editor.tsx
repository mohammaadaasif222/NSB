"use client";

import type { Dispatch, SetStateAction } from "react";
import { LISTING_SECTION_TITLES, LISTING_SECTIONS, type ListingSection } from "@nsb/shared";
import { Field, TextInput } from "./form";
import { FormSection } from "./listing-fields";

/** The headings as typed; blank ones are dropped when the listing is saved. */
export type SectionTitlesDraft = Partial<Record<ListingSection, string>>;
type SetTitles = Dispatch<SetStateAction<SectionTitlesDraft>>;

/** What the API gets: the headings that aren't blank. */
export const sectionTitlesFromDraft = (draft: SectionTitlesDraft) =>
  Object.fromEntries(
    Object.entries(draft)
      .map(([section, title]) => [section, title?.trim() ?? ""])
      .filter(([, title]) => title),
  ) as SectionTitlesDraft;

/** One section's heading. Empty shows the default heading, given as the placeholder. */
export function SectionTitleField({
  section,
  titles,
  setTitles,
  errors,
  label = "Section heading",
}: {
  section: ListingSection;
  titles: SectionTitlesDraft;
  setTitles: SetTitles;
  errors: Record<string, string>;
  label?: string;
}) {
  const fallback = LISTING_SECTION_TITLES[section];
  const error = errors[`sectionTitles.${section}`];
  return (
    <Field label={label} hint={`Empty shows "${fallback}"`} error={error}>
      <TextInput
        value={titles[section] ?? ""}
        maxLength={60}
        placeholder={fallback}
        invalid={!!error}
        onChange={(e) => setTitles((t) => ({ ...t, [section]: e.target.value }))}
      />
    </Field>
  );
}

/** Headings for the vendor page's sections, apart from those set beside their own section (`skip`). */
export function SectionTitlesEditor({
  titles,
  setTitles,
  errors,
  skip = [],
}: {
  titles: SectionTitlesDraft;
  setTitles: SetTitles;
  errors: Record<string, string>;
  skip?: readonly ListingSection[];
}) {
  return (
    <FormSection title="Section headings" tag="Vendor page">
      <p className="-mt-2 text-xs text-zinc-500">Rename any section on the vendor page. Leave a box empty to keep the heading shown in it.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {LISTING_SECTIONS.filter((s) => !skip.includes(s)).map((section) => (
          <SectionTitleField key={section} section={section} titles={titles} setTitles={setTitles} errors={errors} label={LISTING_SECTION_TITLES[section]} />
        ))}
      </div>
    </FormSection>
  );
}
