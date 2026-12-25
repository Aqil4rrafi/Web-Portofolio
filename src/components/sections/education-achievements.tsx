import { portfolio } from "@/src/data/portfolio";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";

export function EducationAchievements() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-28">
        <MotionReveal variant="slide-up">
          <p className="text-sm text-[var(--fg-muted)]">Education &amp; honors</p>
          <h2
            id="education-heading"
            className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl"
          >
            Academic background and recognition.
          </h2>
        </MotionReveal>

        <div className="mt-10 space-y-12">
          <div>
            <h3 className="mb-4 text-sm font-medium text-[var(--fg-muted)]">
              Education
            </h3>
            <div className="space-y-3">
              {portfolio.education.map((edu, idx) => (
                <MotionReveal key={edu.id} variant="slide-up" delay={idx * 65}>
                  <GlassCard className="grid gap-3 rounded-2xl p-6 md:grid-cols-[240px_1fr] md:gap-10 sm:p-7">
                    <div>
                      <time className="block text-sm font-medium text-[var(--fg-primary)]">
                        {edu.period}
                      </time>
                      <span className="mt-0.5 block text-sm text-[var(--fg-muted)]">
                        {edu.location}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                        {edu.title}
                      </h4>
                      <p className="mt-0.5 text-[15px] font-medium text-[var(--fg-secondary)]">
                        {edu.organization}
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                        {edu.description}
                      </p>
                    </div>
                  </GlassCard>
                </MotionReveal>
              ))}
            </div>
          </div>

          <div id="achievements" className="scroll-mt-24">
            <h3 className="mb-4 text-sm font-medium text-[var(--fg-muted)]">
              Recognition &amp; honors
            </h3>
            <div className="space-y-3">
              {portfolio.achievements.map((achievement, idx) => (
                <MotionReveal key={achievement.id} variant="slide-up" delay={idx * 65}>
                  <GlassCard className="grid gap-3 rounded-2xl p-6 md:grid-cols-[240px_1fr] md:gap-10 sm:p-7">
                    <div>
                      <time className="block text-sm font-medium text-[var(--fg-primary)]">
                        {achievement.year}
                      </time>
                      <span className="mt-0.5 block text-sm text-[var(--fg-muted)]">
                        {achievement.badge}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                        {achievement.title}
                      </h4>
                      <p className="mt-0.5 text-[15px] font-medium text-[var(--fg-secondary)]">
                        {achievement.issuer}
                      </p>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                        {achievement.description}
                      </p>
                    </div>
                  </GlassCard>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
