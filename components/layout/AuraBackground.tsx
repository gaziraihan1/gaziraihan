import type { ReactNode } from "react";

export function AuraBackground({ children }: { children: ReactNode }) {
  return (
    <div className="aura-bg contain-layout">
      <div className="aura-layer-1 contain-paint" aria-hidden="true" />
      <div className="aura-layer-2 contain-paint" aria-hidden="true" />
      <div className="aura-layer-3 contain-paint" aria-hidden="true" />
      <div className="aura-grain contain-paint" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}