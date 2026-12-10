import type { MetadataRoute } from "next";
import { isPublicProduction, siteUrl } from "../lib/site-metadata";
export default function sitemap(): MetadataRoute.Sitemap {
  return isPublicProduction ? ["/", "/diaries", "/work/education-workflows"].map(path => ({ url: siteUrl + path })) : [];
}
