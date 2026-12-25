import type { MetadataRoute } from "next";
import { WEBSITE_URL } from "@/src/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: WEBSITE_URL }];
}
