"use client";

import { useState } from "react";
import { avionicsNodes } from "@/src/data/portfolio";

export function AvionicsSchematic() {
  const [selectedId, setSelectedId] = useState(avionicsNodes[1].id);
  const selected = avionicsNodes.find((node) => node.id === selectedId) ?? avionicsNodes[0];

  return (
    <div className="glass-panel-soft rounded-2xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 pb-3 text-sm text-[var(--fg-muted)]">
        <span className="font-medium text-[var(--fg-primary)]">
          Avionics signal topology
        </span>
        <span className="text-xs">Select any block</span>
      </div>

      <div className="relative">
        <svg
          viewBox="0 0 600 28"
          aria-hidden="true"
          className="mb-2 hidden h-6 w-full sm:block"
        >
          <path d="M50 14 H 550" stroke="var(--border-strong)" strokeWidth="2" opacity="0.45" />
          <path
            d="M50 14 H 550"
            stroke="var(--asset-signal)"
            strokeWidth="2.2"
            className="trace-animate"
          />
          {[50, 150, 250, 350, 450, 550].map((cx) => (
            <circle
              key={cx}
              cx={cx}
              cy={14}
              r="4"
              fill="var(--bg-canvas)"
              stroke="var(--asset-signal)"
              strokeWidth="1.6"
            />
          ))}
        </svg>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {avionicsNodes.map((node, idx) => {
            const isActive = node.id === selected.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isActive}
                className={`min-h-16 rounded-xl px-3.5 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${
                  isActive
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] shadow-md"
                    : "glass-panel-soft text-[var(--fg-secondary)] hover:bg-[var(--glass-bg-hover)] hover:text-[var(--fg-primary)]"
                }`}
              >
                <span
                  className={`block font-mono text-[11px] ${
                    isActive ? "opacity-75" : "text-[var(--fg-muted)]"
                  }`}
                >
                  0{idx + 1} · {node.bus}
                </span>
                <span className="mt-1 block text-sm font-semibold tracking-tight">
                  {node.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={selected.id}
        className="glass-panel-soft media-switch mt-4 rounded-xl p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[15px] font-semibold text-[var(--fg-primary)]">
            {selected.label}
          </h4>
          <span className="font-mono text-xs text-[var(--fg-secondary)]">
            {selected.spec}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
          {selected.detail}
        </p>
      </div>
    </div>
  );
}
