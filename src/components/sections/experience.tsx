"use client";

import { ChevronDown } from "lucide-react";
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
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenRoleId(isOpen ? null : entry.id)}
                    className="grid w-full items-center gap-3 px-6 py-6 text-left md:grid-cols-[240px_1fr_auto] md:gap-8 sm:px-8"
                  >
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
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[var(--fg-muted)]">
                      <span>{isOpen ? "Hide" : "Details"}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-[var(--fg-secondary)] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[var(--fg-primary)]" : ""
                        }`}
                      />
                    </div>
                  </button>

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
