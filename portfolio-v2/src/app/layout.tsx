import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { isPublicProduction, siteUrl } from "../lib/site-metadata";
export const metadata: Metadata = {
  title: "Otshepeng Setuke | Product Engineer",
  description:
    "Product engineering, full-stack SaaS, applied AI and AWS cloud by Otshepeng Setuke.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  robots: { index: isPublicProduction, follow: isPublicProduction },
  openGraph: { type: "website", siteName: "Otshepeng Setuke", title: "Otshepeng Setuke | Product Engineer", description: "Full-stack SaaS, applied AI and AWS Cloud.", url: siteUrl, images: [{ url: "/images/otshepeng-setuke-portrait.png", alt: "Portrait of Otshepeng Setuke" }] },
  twitter: { card: "summary", title: "Otshepeng Setuke | Product Engineer", description: "Full-stack SaaS, applied AI and AWS Cloud." },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
