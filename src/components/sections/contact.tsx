import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/src/data/portfolio";
import { CopyEmailButton } from "@/src/components/ui/copy-email-button";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";

export function Contact() {
  const { profile } = portfolio;

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-24">
        <MotionReveal variant="clip">
          <GlassCard
            className="grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.25fr_0.95fr] lg:items-center lg:gap-14"
            lift={false}
          >
            <div>
              <p className="text-sm text-[var(--fg-muted)]">Contact</p>
              <h2
                id="contact-heading"
                className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-[var(--fg-primary)] sm:text-4xl"
              >
                Open to IoT, AI, and web engineering collaborations.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--fg-secondary)] sm:text-[17px]">
                Reach out for internship discussions, research partnerships, hardware
                telemetry builds, or frontend engineering projects.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CopyEmailButton email={profile.email} />
                <a
                  href={profile.cvPath}
                  download
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-[15px] font-medium text-[var(--btn-primary-fg)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--btn-primary-hover)] active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>

            <div className="grid gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="glass-panel-soft flex min-h-14 items-center justify-between gap-3 rounded-xl px-5 text-[15px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)]"
              >
                <span className="flex items-center gap-2.5 text-[var(--fg-secondary)]">
                  <Mail className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  Email
                </span>
                <span className="truncate font-medium text-[var(--fg-primary)]">
                  {profile.email}
                </span>
              </a>

              <a
                href={profile.socials[0].url}
                target="_blank"
                rel="noreferrer"
                className="glass-panel-soft flex min-h-14 items-center justify-between gap-3 rounded-xl px-5 text-[15px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)]"
              >
                <span className="flex items-center gap-2.5 text-[var(--fg-secondary)]">
                  <Github className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  GitHub
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--fg-primary)]">
                  {profile.socials[0].handle}
                  <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.socials[1].url}
                target="_blank"
                rel="noreferrer"
                className="glass-panel-soft flex min-h-14 items-center justify-between gap-3 rounded-xl px-5 text-[15px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)]"
              >
                <span className="flex items-center gap-2.5 text-[var(--fg-secondary)]">
                  <Linkedin className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  LinkedIn
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--fg-primary)]">
                  {profile.socials[1].handle}
                  <ArrowUpRight className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                </span>
              </a>

              <div className="glass-panel-soft flex min-h-14 items-center justify-between gap-3 rounded-xl px-5 text-[15px]">
                <span className="flex items-center gap-2.5 text-[var(--fg-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  Location
                </span>
                <span className="font-medium text-[var(--fg-primary)]">
                  {profile.location}
                </span>
              </div>
            </div>
          </GlassCard>
        </MotionReveal>
      </div>
    </section>
  );
}
