import type { Metadata } from "next";

export const siteUrl = "https://or-setuke.vercel.app";
// Only the explicitly identified production deployment is indexable.
export const isPublicProduction = process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL === "or-setuke.vercel.app";

export const socialPortrait = {
  url: "/images/otshepeng-setuke-portrait.png",
  alt: "Portrait of Otshepeng Setuke",
};

export function editorialMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Otshepeng Setuke",
      title,
      description,
      url: path,
      images: [socialPortrait],
    },
    twitter: { card: "summary", title, description, images: [socialPortrait] },
  };
}
