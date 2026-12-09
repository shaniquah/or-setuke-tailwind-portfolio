"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

export function MobileNavigation({ children }: { children: ReactNode }) {
  const disclosure = useRef<HTMLDetailsElement>(null);

  return (
    <details
      className="mobile-menu"
      ref={disclosure}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a[href]")) {
          disclosure.current?.removeAttribute("open");
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          event.preventDefault();
          disclosure.current.open = false;
          disclosure.current.querySelector("summary")?.focus();
        }
      }}
    >
      {children}
    </details>
  );
}
