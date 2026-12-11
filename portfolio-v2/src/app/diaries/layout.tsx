import type { ReactNode } from "react";
import { editorialMetadata } from "../../lib/site-metadata";

export const metadata = editorialMetadata(
  "/diaries",
  "Software Diaries | Otshepeng Setuke",
  "Writing on product engineering, applied AI and dependable software.",
);

export default function DiariesLayout({ children }: { children: ReactNode }) {
  return children;
}
