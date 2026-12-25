"use client";

import { Download, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, portfolio } from "@/src/data/portfolio";
import { AKMark } from "@/src/components/tech/ak-mark";
import { CommandPalette } from "@/src/components/ui/command-palette";
import { MotionToggle } from "@/src/components/ui/motion-toggle";
import { ScrollProgressRail } from "@/src/components/ui/scroll-progress-rail";
import { ThemeToggle } from "@/src/components/ui/theme-toggle";

export function Navbar() {
  const [activeId, setActiveId] = useState("top");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Vercel-style left-grouped brand + primary nav */}
          <div className="flex min-w-0 items-center gap-6">
            <a
              href="#top"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[var(--fg-primary)]"
            >
              <AKMark className="h-6 w-6 text-[var(--fg-primary)] transition-transform duration-300 group-hover:scale-105" />
              <span>{portfolio.profile.shortName}</span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {navigation.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`inline-flex min-h-9 items-center rounded-full px-3.5 text-sm transition-colors ${
                      isActive
                        ? "bg-[var(--bg-subtle)] font-medium text-[var(--fg-primary)]"
                        : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search portfolio"
              className="hidden min-h-11 items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="pr-1">Search</span>
              <kbd className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search portfolio"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)] sm:hidden"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <MotionToggle />
            <ThemeToggle />

            <a
              href={portfolio.profile.cvPath}
              download
              className="hidden min-h-11 items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-4 text-xs font-medium text-[var(--btn-primary-fg)] transition-all hover:bg-[var(--btn-primary-hover)] active:scale-95 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <ScrollProgressRail />

        {menuOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--bg-canvas)] px-4 py-4 lg:hidden">
            <nav aria-label="Mobile" className="grid gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
                >
                  <span className="text-xs text-[var(--fg-muted)]">{item.index}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href={portfolio.profile.cvPath}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-4 text-sm font-medium text-[var(--btn-primary-fg)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
