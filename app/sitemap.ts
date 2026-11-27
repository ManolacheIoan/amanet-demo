import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "confidentialitate/", "cookies/", "termeni/"].map((p) => ({ url: `${SITE_URL}/${p}`, changeFrequency: "monthly", priority: p ? 0.3 : 1 }));
}
