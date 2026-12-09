"use client";

export function PrintButton() {
  return (
    <button className="secondary resume-print" onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
