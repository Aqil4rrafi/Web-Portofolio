"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  soft?: boolean;
  lift?: boolean;
};

export function GlassCard({
  children,
  className = "",
  id,
  soft = false,
  lift = true,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--gx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--gy", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      id={id}
      onPointerMove={handlePointerMove}
      className={`${soft ? "glass-panel-soft" : "glass-panel"} glass-interactive ${
        lift ? "glass-lift" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
