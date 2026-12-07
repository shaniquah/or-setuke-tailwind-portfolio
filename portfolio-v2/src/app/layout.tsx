import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata = {
 title: "Otshepeng Setuke | Product Engineer",
 description: "Product engineering, applied AI, cloud and enterprise software.",
 robots: {index:false,follow:false}
};
export default function RootLayout({children}:{children:ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
