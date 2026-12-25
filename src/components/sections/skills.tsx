import { portfolio } from "@/src/data/portfolio";
import { CodeArchitectureInspector } from "@/src/components/tech/code-architecture-inspector";
import {
  ChipIcon,
  LangChannelIcon,
  LeadRelayIcon,
  SchematicIcon,
  VisionGridIcon,
  WebNodeIcon,
} from "@/src/components/tech/tech-icons";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";

const ICON_BY_ID: Record<string, typeof ChipIcon> = {
  "embedded-iot": ChipIcon,
  "ai-computer-vision": VisionGridIcon,
  "frontend-fullstack": WebNodeIcon,
  "design-prototyping": SchematicIcon,
  leadership: LeadRelayIcon,
  languages: LangChannelIcon,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <MotionReveal variant="slide-right">
              <p className="text-sm text-[var(--fg-muted)]">Capabilities &amp; code</p>
              <h2
                id="skills-heading"
                className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl"
              >
                Tools I build with and real source snippets.
              </h2>
            </MotionReveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {portfolio.skills.map((group, idx) => {
                const Icon = ICON_BY_ID[group.id] ?? ChipIcon;
                return (
                  <MotionReveal key={group.id} variant="scale" delay={idx * 55}>
                    <GlassCard className="flex h-full flex-col rounded-2xl p-5">
                      <div className="flex items-center gap-2.5 text-base font-semibold text-[var(--fg-primary)]">
                        <Icon className="h-4.5 w-4.5 shrink-0 text-[var(--fg-primary)]" />
                        <h3>{group.category}</h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {group.summary}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="glass-panel-soft rounded-full px-2.5 py-1 text-xs font-medium text-[var(--fg-primary)] transition-transform duration-200 hover:-translate-y-0.5"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      {group.note && (
                        <p className="mt-auto pt-3 text-xs text-[var(--fg-muted)]">
                          {group.note}
                        </p>
                      )}
                    </GlassCard>
                  </MotionReveal>
                );
              })}
            </div>
          </div>

          <MotionReveal
            variant="slide-left"
            delay={110}
            className="min-w-0 lg:sticky lg:top-24"
          >
            <p className="mb-3 text-sm text-[var(--fg-muted)]">
              Source architecture inspector
            </p>
            <CodeArchitectureInspector />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
