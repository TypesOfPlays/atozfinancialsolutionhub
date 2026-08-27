import type { MetadataRoute } from "next";
import { SITE_URL, nav } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    ...nav.map((n) => ({
      url: `${SITE_URL}${n.href}`,
      lastModified: now,
      priority: n.href === "/investments/" ? 0.9 : 0.7,
    })),
  ];
}
