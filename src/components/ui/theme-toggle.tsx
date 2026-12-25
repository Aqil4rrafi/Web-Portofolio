"use client";

import { Moon, Sun } from "lucide-react";

export function togglePortfolioTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Ignore storage errors in private browsing.
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={togglePortfolioTheme}
      aria-label="Toggle color theme"
      title="Toggle dark or light theme"
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] active:scale-95 ${className}`}
    >
      <span className="icon-when-dark items-center justify-center">
        <Sun className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="icon-when-light items-center justify-center">
        <Moon className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
