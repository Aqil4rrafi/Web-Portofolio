"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { codeSamples } from "@/src/data/portfolio";
import { GlassCard } from "@/src/components/ui/glass-card";

const TOKEN_COLOR: Record<string, string> = {
  kw: "text-[var(--code-kw)]",
  fn: "text-[var(--code-fn)] font-semibold",
  str: "text-[var(--code-str)]",
  num: "text-[var(--code-num)]",
  cm: "text-[var(--code-cm)] italic",
  tx: "text-[var(--fg-secondary)]",
};

export function CodeArchitectureInspector() {
  const [activeId, setActiveId] = useState(codeSamples[0].id);
  const [copied, setCopied] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const active =
    codeSamples.find((sample) => sample.id === activeId) ?? codeSamples[0];

  useEffect(() => {
    const node = tabRefs.current[activeId];
    if (!node) return;
    setPill({ left: node.offsetLeft, width: node.offsetWidth });
  }, [activeId]);

  async function handleCopy() {
    const text = active.lines.map((line) => line.text).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <GlassCard className="flex h-full min-w-0 flex-col rounded-2xl" lift={false}>
      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div
          role="tablist"
          aria-label="Inspect stack code samples"
          className="relative flex overflow-x-auto rounded-full bg-[var(--glass-bg-soft)] p-1"
        >
          {/* Soft frosted pill indicator (no harsh white underline) */}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${pill.left}px, 0, 0)`,
              width: `${pill.width}px`,
            }}
            className="pointer-events-none absolute bottom-1 top-1 left-0 rounded-full bg-[var(--glass-bg-hover)] shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          {codeSamples.map((sample) => {
            const isSelected = sample.id === active.id;
            return (
              <button
                key={sample.id}
                ref={(el) => {
                  tabRefs.current[sample.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(sample.id);
                  setCopied(false);
                }}
                className={`relative z-10 min-h-10 shrink-0 rounded-full px-3.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "font-medium text-[var(--fg-primary)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {sample.filename}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${active.filename} snippet`}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-xs text-[var(--fg-secondary)] transition-colors hover:bg-[var(--glass-bg-hover)] hover:text-[var(--fg-primary)] active:scale-95"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[var(--fg-primary)]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      <div
        key={active.id}
        className="flex-1 overflow-x-auto bg-[var(--bg-canvas)]/55 p-5 font-mono text-[13px] leading-[1.75]"
      >
        <pre className="m-0">
          <code>
            {active.lines.map((line, idx) => (
              <div
                key={`${active.id}-${idx}`}
                style={{ animationDelay: `${idx * 24}ms` }}
                className="code-line-enter flex gap-4"
              >
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 select-none text-right text-[var(--fg-muted)]"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">
                  {line.tokens
                    ? line.tokens.map((tok, tIdx) => (
                        <span key={tIdx} className={TOKEN_COLOR[tok.k]}>
                          {tok.t}
                        </span>
                      ))
                    : line.text || " "}
                  {idx === active.lines.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="caret-blink ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] bg-[var(--fg-primary)] align-baseline"
                    />
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      <div className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--fg-secondary)]">{active.caption}</p>
        <span className="shrink-0 text-xs font-medium text-[var(--fg-primary)]">
          {active.language}
        </span>
      </div>
    </GlassCard>
  );
}
