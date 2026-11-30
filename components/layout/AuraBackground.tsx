import type { ReactNode } from "react";

/**
 * Plain page shell. The old "aura" glow layers were removed in the
 * charcoal + lime redesign — the background is one flat ink color
 * set on <body> in globals.css. This wrapper keeps the layout API
 * (app/layout.tsx) unchanged.
 */
export function AuraBackground({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-ink">{children}</div>;
}
