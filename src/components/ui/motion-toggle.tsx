"use client";

import { Pause, Play } from "lucide-react";

export function togglePortfolioMotion() {
  const root = document.documentElement;
  const next = root.dataset.motion === "paused" ? "running" : "paused";
  root.dataset.motion = next;
  try {
    localStorage.setItem("portfolio-motion", next);
  } catch {
    // Ignore storage failures in private mode.
  }
}

export function MotionToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={togglePortfolioMotion}
      aria-label="Toggle page animations"
      title="Pause or resume continuous animations"
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] active:scale-95 ${className}`}
    >
      <span className="icon-when-motion-running items-center justify-center">
        <Pause className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="icon-when-motion-paused items-center justify-center">
        <Play className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
