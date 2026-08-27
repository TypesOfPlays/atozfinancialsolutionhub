"use client";

import { useState } from "react";
import s from "./Gallery.module.css";
import { asset } from "@/lib/site";
import { parseVideo } from "@/lib/video";

export interface GalleryItem {
  kind?: "photo" | "video";
  title?: string;
  caption?: string;
  image?: string;
  videoUrl?: string;
}

export interface GalleryContent {
  heading?: string;
  standfirst?: string;
  items?: GalleryItem[];
}

/**
 * The section Santwana grows herself from /admin.
 *
 * Nothing loads from YouTube or Vimeo until a visitor actually clicks — the
 * tile shows a poster frame and only then swaps in the iframe, so an empty
 * gallery costs nothing and a full one does not drag the page down on mobile
 * data.
 *
 * The whole section renders nothing when the list is empty, so the site never
 * shows a hollow "coming soon" block.
 */
export default function Gallery({ content }: { content: GalleryContent }) {
  const [playing, setPlaying] = useState<number | null>(null);

  const items = (content.items ?? []).filter(
    (i) => i && (i.image || i.videoUrl)
  );
  if (!items.length) return null;

  return (
    <section className="band band-rule" id="gallery">
      <div className="shell">
        <div className="band-head">
          <h2 className="display-lg">
            <span className="linemask">
              <span>{content.heading || "From the practice"}</span>
            </span>
          </h2>
          {content.standfirst && (
            <p className="lead reveal" style={{ ["--d" as string]: "90ms" }}>
              {content.standfirst}
            </p>
          )}
        </div>
      </div>

      <div className={s.grid}>
        {items.map((item, i) => {
          const video = item.videoUrl ? parseVideo(item.videoUrl) : null;
          const isVideo = item.kind === "video" && !!video;

          // Her own cover frame wins; YouTube's is the fallback.
          const poster = item.image
            ? item.image.startsWith("http")
              ? item.image
              : asset(item.image)
            : video?.thumbUrl || null;

          if (isVideo && playing === i) {
            return (
              <div className={s.item} key={i}>
                <iframe
                  className={s.frame}
                  src={video!.embedUrl}
                  title={item.title || "Video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            );
          }

          const inner = (
            <>
              {poster ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  className={s.media}
                  src={poster}
                  alt={item.title || ""}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className={s.placeholder}>{item.title || "Video"}</span>
              )}
              <span className={s.scrim} />
              {isVideo && (
                <span className={s.play} aria-hidden="true">
                  <span className={s.playTriangle} />
                </span>
              )}
              {(item.title || item.caption) && (
                <span className={s.caption}>
                  {item.title && <span className={s.title}>{item.title}</span>}
                  {item.caption && <span className={s.note}>{item.caption}</span>}
                </span>
              )}
            </>
          );

          return isVideo ? (
            <button
              type="button"
              key={i}
              className={`${s.item} ${s.itemPlayable}`}
              onClick={() => setPlaying(i)}
              aria-label={`Play video: ${item.title || "clip"}`}
            >
              {inner}
            </button>
          ) : (
            <figure className={s.item} key={i}>
              {inner}
            </figure>
          );
        })}
      </div>
    </section>
  );
}
