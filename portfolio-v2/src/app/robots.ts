import type { MetadataRoute } from "next";
import { isPublicProduction, siteUrl } from "../lib/site-metadata";
export default function robots(): MetadataRoute.Robots {
  return isPublicProduction ? { rules: { userAgent: "*", allow: "/" }, sitemap: siteUrl + "/sitemap.xml" } : { rules: { userAgent: "*", disallow: "/" } };
}
