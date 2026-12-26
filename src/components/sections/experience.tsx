"use client";

import { ArrowUpRight, ChevronDown, Globe } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/src/data/portfolio";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";

export function Experience() {
  const [openRoleId, setOpenRoleId] = useState<string | null>(
    portfolio.experience[0]?.id ?? null,
  );

  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-28">
        <MotionReveal variant="slide-up">
          <p className="text-sm text-[var(--fg-muted)]">Experience</p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl"
          >
            Engineering, leadership, and teaching roles.
          </h2>
        </MotionReveal>

        <div className="mt-10 space-y-3">
          {portfolio.experience.map((entry, idx) => {
            const isOpen = openRoleId === entry.id;
            return (
              <MotionReveal key={entry.id} variant="slide-up" delay={idx * 55}>
                <GlassCard id={`experience-${entry.id}`} className="rounded-2xl">
                  <div className="grid w-full items-start gap-4 px-6 py-6 md:grid-cols-[240px_1fr_auto] md:items-center md:gap-8 sm:px-8">
                    <div>
                      <time className="block text-sm font-medium text-[var(--fg-primary)]">
                        {entry.period}
                      </time>
                      <p className="mt-0.5 text-sm text-[var(--fg-muted)]">
                        {entry.organization}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                        {entry.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                        {entry.description}
                      </p>
                      {entry.websiteUrl && entry.websiteLabel && (
                        <a
                          href={entry.websiteUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="glass-panel-soft mt-3 inline-flex min-h-11 max-w-full items-center gap-2 rounded-full px-4 text-sm font-medium text-[var(--fg-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)] active:scale-95"
                        >
                          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="truncate">{entry.websiteLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? "Hide" : "Show"} details for ${entry.title}`}
                      onClick={() => setOpenRoleId(isOpen ? null : entry.id)}
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-3 text-sm text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)] active:scale-95"
                    >
                      <span>{isOpen ? "Hide" : "Details"}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-[var(--fg-secondary)] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[var(--fg-primary)]" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div>
                      <div className="px-6 pb-7 pt-1 md:grid md:grid-cols-[240px_1fr] md:gap-8 sm:px-8">
                        <div className="hidden md:block" aria-hidden="true" />
                        <div>
                          <ul className="space-y-2 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                            {entry.highlights.map((highlight) => (
                              <li key={highlight} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-muted)]"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                          {entry.skills && (
                            <div className="mt-5 flex flex-wrap gap-2">
                              {entry.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="glass-panel-soft rounded-full px-3 py-1 text-xs font-medium text-[var(--fg-secondary)]"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
