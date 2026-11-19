"use client";

import Image from "next/image";
import { type Dispatch, memo, type SetStateAction } from "react";
import { Play, Plus, Trash2 } from "lucide-react";
import { isYouTubeShortsLink, type ListingVideo, type ListingVideoKind, MAX_LISTING_VIDEOS, sectionTitle, youTubeId } from "@nsb/shared";
import { Button, Field, IconButton, Select, TextInput } from "@/components/admin/form";
import { ImageListUpload, ImageUpload } from "@/components/admin/image-upload";
import { FormSection } from "@/components/admin/listing-fields";
import { SectionTitleField, type SectionTitlesDraft } from "@/components/admin/section-titles-editor";
import { sameStepProps } from "@/components/admin/use-stepped-form";
import type { ListingStepProps } from "../listing-draft";

const MAX_GALLERY = 30;

const KEYS = ["coverImageUrl"] as const;

/**
 * The Videos section as the phone page shows it (Makeup-Vendor-Page.html): the heading, then a
 * swipeable row of tall cards, videos before Shorts, each labelled with its title.
 */
function VideosPreview({ heading, videos }: { heading: string; videos: ListingVideo[] }) {
  const clips = videos.flatMap((v) => {
    const id = youTubeId(v.url);
    return id ? [{ id, short: v.kind === "short", title: v.title?.trim() }] : [];
  });
  const ordered = [...clips.filter((c) => !c.short), ...clips.filter((c) => c.short)];
  if (!ordered.length) return null;
  let videoNo = 0;
  let shortNo = 0;
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold text-zinc-900">Preview on the vendor page</span>
      <div className="rounded-[22px] border border-zinc-200 bg-white px-[18px] py-5 shadow-sm">
        <h3 className="text-[24px] leading-tight font-semibold text-[#0f0a66]" style={{ fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif" }}>
          {heading}
        </h3>
        <div className="-mx-[18px] mt-3 flex snap-x gap-2.5 overflow-x-auto px-[18px] [scrollbar-width:none]">
          {ordered.map((clip, i) => {
            // Counted within its kind either way, as on the site: an untitled card is "Video 2" / "Short 1".
            const n = clip.short ? ++shortNo : ++videoNo;
            const label = clip.title || `${clip.short ? "Short" : "Video"} ${n}`;
            return (
              <div key={`${clip.id}-${i}`} className="relative aspect-[9/16] w-32 flex-none snap-start overflow-hidden rounded-2xl bg-[#0f0a66] text-white">
                <Image src={`https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg`} alt="" fill sizes="128px" className="object-cover" />
                <span className="absolute inset-0 bg-[linear-gradient(transparent_45%,rgba(15,10,102,0.85))]" />
                <span className="absolute top-1/2 left-1/2 grid size-[38px] -translate-1/2 place-items-center rounded-full bg-white/90 text-[#1a06d2]">
                  <Play className="size-4 fill-current" aria-hidden />
                </span>
                <span className="absolute inset-x-2.5 bottom-2.5 line-clamp-2 text-[12.5px] leading-tight font-bold">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export const MediaStep = memo(function MediaStep({
  values,
  hidden,
  errors,
  set,
  gallery,
  setGallery,
  videos,
  setVideos,
  sectionTitles,
  setSectionTitles,
  trackUpload,
  maxUploadBytes,
}: ListingStepProps<(typeof KEYS)[number]> & {
  gallery: string[];
  setGallery: (urls: string[]) => void;
  videos: ListingVideo[];
  setVideos: Dispatch<SetStateAction<ListingVideo[]>>;
  sectionTitles: SectionTitlesDraft;
  setSectionTitles: Dispatch<SetStateAction<SectionTitlesDraft>>;
  trackUpload: (url: string) => void;
  maxUploadBytes: number;
}) {
  const setVideo = (i: number, patch: Partial<ListingVideo>) => setVideos((rows) => rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const addVideo = (kind: ListingVideoKind) => setVideos((rows) => [...rows, { kind, url: "" }]);

  return (
    <div hidden={hidden} className="flex flex-col gap-5">
      <FormSection title="Photos">
        <ImageUpload
          label="Cover photo"
          slot="listing"
          crop
          value={values.coverImageUrl}
          onChange={(url) => set("coverImageUrl", url)}
          onUploaded={trackUpload}
          maxBytes={maxUploadBytes}
          error={errors.coverImageUrl}
        />
        <ImageListUpload
          label="Gallery"
          slot="listing"
          value={gallery}
          onChange={setGallery}
          onUploaded={trackUpload}
          maxBytes={maxUploadBytes}
          max={MAX_GALLERY}
        />
      </FormSection>

      <FormSection title="Videos">
        <p className="-mt-2 text-xs text-zinc-500">
          Paste YouTube links. Choose <b>Video</b> for a normal YouTube video (wide) or <b>Short</b> for a YouTube Short (tall). They show on
          the listing page in this order.
        </p>
        <SectionTitleField section="videos" titles={sectionTitles} setTitles={setSectionTitles} errors={errors} />
        {videos.map((row, i) => {
          const invalid = row.url.trim() !== "" && !youTubeId(row.url);
          const error = errors[`videos.${i}.url`] ?? (invalid ? "This isn't a YouTube link. Copy it from the Share button on YouTube." : undefined);
          return (
            <div key={i} className="flex items-start gap-3 rounded-xl border border-zinc-200 p-3">
              <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[120px_minmax(0,1fr)]">
                <Select aria-label={`Type of video ${i + 1}`} value={row.kind} onChange={(e) => setVideo(i, { kind: e.target.value as ListingVideoKind })}>
                  <option value="video">Video</option>
                  <option value="short">Short</option>
                </Select>
                <Field label={`YouTube link ${i + 1}`} hideLabel error={error}>
                  <TextInput
                    type="url"
                    inputMode="url"
                    placeholder={row.kind === "short" ? "https://youtube.com/shorts/…" : "https://youtu.be/…"}
                    value={row.url}
                    maxLength={300}
                    invalid={!!error}
                    onChange={(e) => {
                      const url = e.target.value;
                      // A /shorts/ link is always a Short; switch the type so it shows tall on the site.
                      setVideo(i, isYouTubeShortsLink(url) ? { url, kind: "short" } : { url });
                    }}
                  />
                </Field>
                <Field label={`Title of video ${i + 1}`} hideLabel error={errors[`videos.${i}.title`]} className="sm:col-span-2">
                  <TextInput
                    value={row.title ?? ""}
                    maxLength={40}
                    placeholder="Card title (optional), e.g. Airbrush look"
                    onChange={(e) => setVideo(i, { title: e.target.value })}
                  />
                </Field>
              </div>
              <IconButton label={`Remove video ${i + 1}`} onClick={() => setVideos((rows) => rows.filter((_, j) => j !== i))} className="mt-1 hover:text-red-600">
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </div>
          );
        })}
        {videos.length < MAX_LISTING_VIDEOS ? (
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => addVideo("video")}>
              <Plus className="size-4" aria-hidden /> Add video
            </Button>
            <Button variant="secondary" onClick={() => addVideo("short")}>
              <Plus className="size-4" aria-hidden /> Add Short
            </Button>
          </div>
        ) : (
          <p className="text-xs text-zinc-500">Up to {MAX_LISTING_VIDEOS} videos per listing.</p>
        )}
        <VideosPreview heading={sectionTitle(sectionTitles, "videos")} videos={videos} />
      </FormSection>
    </div>
  );
}, sameStepProps(KEYS));
