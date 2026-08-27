/**
 * Turns whatever link Santwana pastes into something embeddable.
 *
 * She will paste a normal YouTube or Vimeo URL from the address bar, so this
 * accepts every shape those sites hand out — watch links, share links, shorts,
 * embed links, youtu.be — rather than demanding a particular format.
 */

export type VideoProvider = "youtube" | "vimeo";

export interface ParsedVideo {
  provider: VideoProvider;
  id: string;
  /** Privacy-friendly embed, only loaded after the viewer clicks. */
  embedUrl: string;
  /** Poster frame, so nothing loads from the video host until asked. */
  thumbUrl: string | null;
}

const YOUTUBE_PATTERNS = [
  /youtube\.com\/watch\?(?:.*&)?v=([\w-]{6,})/i,
  /youtube\.com\/shorts\/([\w-]{6,})/i,
  /youtube\.com\/embed\/([\w-]{6,})/i,
  /youtube\.com\/live\/([\w-]{6,})/i,
  /youtu\.be\/([\w-]{6,})/i,
];

const VIMEO_PATTERNS = [
  /vimeo\.com\/(?:video\/)?(\d{6,})/i,
  /player\.vimeo\.com\/video\/(\d{6,})/i,
];

export function parseVideo(url: string): ParsedVideo | null {
  if (!url) return null;
  const clean = url.trim();

  for (const re of YOUTUBE_PATTERNS) {
    const m = clean.match(re);
    if (m) {
      const id = m[1];
      return {
        provider: "youtube",
        id,
        // nocookie + autoplay, since the click IS the play intent.
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
        thumbUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    }
  }

  for (const re of VIMEO_PATTERNS) {
    const m = clean.match(re);
    if (m) {
      const id = m[1];
      return {
        provider: "vimeo",
        id,
        embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0`,
        // Vimeo thumbnails need an API call, so the item's own poster image is used.
        thumbUrl: null,
      };
    }
  }

  return null;
}
