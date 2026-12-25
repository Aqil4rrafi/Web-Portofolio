"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Pause,
  Search,
  SunMoon,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolio, searchRecords } from "@/src/data/portfolio";
import { togglePortfolioMotion } from "./motion-toggle";
import { togglePortfolioTheme } from "./theme-toggle";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

type PaletteItem = {
  id: string;
  category: string;
  label: string;
  detail: string;
  action: () => void;
  external?: boolean;
};

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    document.body.classList.add("modal-open");

    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove("modal-open");
      setQuery("");
      setActiveIndex(0);
    };
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const quickActions: PaletteItem[] = [
      {
        id: "action-theme",
        category: "Action",
        label: "Toggle Dark / Light Theme",
        detail: "Switch color mode",
        action: () => {
          togglePortfolioTheme();
          onClose();
        },
      },
      {
        id: "action-motion",
        category: "Action",
        label: "Pause / Resume Animations",
        detail: "Control continuous motion",
        action: () => {
          togglePortfolioMotion();
          onClose();
        },
      },
      {
        id: "action-cv",
        category: "Action",
        label: "Download CV (PDF)",
        detail: "CV-update_AqilaKresna.pdf",
        action: () => {
          const link = document.createElement("a");
          link.href = portfolio.profile.cvPath;
          link.download = "";
          link.click();
          onClose();
        },
      },
      {
        id: "action-email",
        category: "Action",
        label: copiedEmail ? "Email copied to clipboard" : "Copy Email Address",
        detail: portfolio.profile.email,
        action: () => {
          navigator.clipboard?.writeText(portfolio.profile.email).catch(() => {});
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 500);
        },
      },
      {
        id: "action-github",
        category: "Action",
        label: "Open GitHub Profile",
        detail: "github.com/Aqil4rrafi",
        external: true,
        action: () => {
          window.open(portfolio.profile.socials[0].url, "_blank", "noreferrer");
          onClose();
        },
      },
      {
        id: "action-linkedin",
        category: "Action",
        label: "Open LinkedIn Profile",
        detail: "in/aqila-kresna-arrafi",
        external: true,
        action: () => {
          window.open(portfolio.profile.socials[1].url, "_blank", "noreferrer");
          onClose();
        },
      },
    ];

    const recordItems: PaletteItem[] = searchRecords.map((record) => ({
      id: record.id,
      category: record.category,
      label: record.label,
      detail: record.detail,
      action: () => {
        onClose();
        const target = document.querySelector(record.href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.location.hash = record.href;
        }
      },
    }));

    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...quickActions,
        ...recordItems.filter((item) => item.category === "Section"),
      ];
    }

    return [...quickActions, ...recordItems]
      .filter((item) =>
        `${item.category} ${item.label} ${item.detail}`
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 12);
  }, [copiedEmail, onClose, query]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          items.length ? (prev - 1 + items.length) % items.length : 0,
        );
      } else if (event.key === "Enter" && items[activeIndex]) {
        event.preventDefault();
        items[activeIndex].action();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, items, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[10vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
        className="modal-pop w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-2">
          <Search className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search portfolio
          </label>
          <input
            id="command-palette-input"
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search projects, experience, skills, or actions..."
            className="min-h-11 w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[var(--fg-primary)]">
                No matching results for &quot;{query}&quot;
              </p>
              <p className="mt-1 text-xs text-[var(--fg-muted)]">
                Try searching for Airwatch, Avionics, ESP32, YOLO11, or UGM.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 inline-flex min-h-11 items-center rounded-md border border-[var(--border)] px-4 text-xs font-medium text-[var(--fg-primary)] hover:bg-[var(--bg-elevated)]"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul role="listbox" className="space-y-0.5">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                        isActive
                          ? "bg-[var(--bg-elevated)] text-[var(--fg-primary)]"
                          : "text-[var(--fg-secondary)]"
                      }`}
                    >
                      <span className="inline-flex w-20 shrink-0 items-center text-[11px] font-medium text-[var(--fg-muted)]">
                        {item.category}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-[var(--fg-primary)]">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-[var(--fg-muted)]">
                          {item.detail}
                        </span>
                      </span>
                      <span className="shrink-0 text-[var(--fg-muted)]">
                        {item.id === "action-theme" ? (
                          <SunMoon className="h-4 w-4" aria-hidden="true" />
                        ) : item.id === "action-motion" ? (
                          <Pause className="h-4 w-4" aria-hidden="true" />
                        ) : item.id === "action-cv" ? (
                          <Download className="h-4 w-4" aria-hidden="true" />
                        ) : item.id === "action-email" ? (
                          copiedEmail ? (
                            <Check className="h-4 w-4 text-[var(--fg-primary)]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )
                        ) : item.external ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-canvas)] px-4 py-2 text-[11px] text-[var(--fg-muted)]">
          <div className="flex items-center gap-4">
            <span>Up/Down navigate</span>
            <span>Enter select</span>
          </div>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}
