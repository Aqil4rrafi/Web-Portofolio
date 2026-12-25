import { Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { portfolio } from "@/src/data/portfolio";
import { SignalOscilloscope } from "@/src/components/tech/signal-oscilloscope";
import { GlassCard } from "@/src/components/ui/glass-card";

export function Hero() {
  const { profile } = portfolio;

  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="arch-frame px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hero-lift text-sm text-[var(--fg-muted)] sm:text-[15px]">
            {profile.availability}
          </p>

          <h1
            id="hero-title"
            style={{ animationDelay: "60ms" }}
            className="hero-clip mt-4 text-[clamp(2.8rem,6.2vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-[var(--fg-primary)]"
          >
            {profile.name}
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="hero-lift mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[var(--fg-secondary)] sm:text-xl"
          >
            {profile.introduction}
          </p>

          <div
            style={{ animationDelay: "190ms" }}
            className="hero-lift mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={profile.cvPath}
              download
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-7 text-[15px] font-medium text-[var(--btn-primary-fg)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--btn-primary-hover)] active:scale-[0.98]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href="#projects"
              className="glass-panel-soft inline-flex min-h-12 items-center justify-center rounded-full px-7 text-[15px] font-medium text-[var(--fg-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)] active:scale-[0.98]"
            >
              Inspect 7 Projects
            </a>
          </div>

          <div
            style={{ animationDelay: "250ms" }}
            className="hero-lift mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            <a
              href={profile.socials[0].url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="glass-panel-soft inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[var(--fg-secondary)] transition-all hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)] hover:text-[var(--fg-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.socials[1].url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="glass-panel-soft inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[var(--fg-secondary)] transition-all hover:-translate-y-0.5 hover:bg-[var(--glass-bg-hover)] hover:text-[var(--fg-primary)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center px-3 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg-primary)]"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div
          style={{ animationDelay: "300ms" }}
          className="hero-lift mt-16 grid gap-6 lg:grid-cols-[1.45fr_0.65fr] lg:items-stretch"
        >
          <div className="flex min-w-0 flex-col gap-6">
            <SignalOscilloscope />

            <dl className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.metrics.map((metric) => (
                <GlassCard
                  key={metric.label}
                  className="flex flex-col justify-center rounded-2xl px-5 py-5"
                >
                  <dd className="text-2xl font-semibold tracking-[-0.025em] text-[var(--fg-primary)]">
                    {metric.value}
                  </dd>
                  <dt className="mt-1 text-sm text-[var(--fg-muted)]">
                    {metric.label}
                  </dt>
                </GlassCard>
              ))}
            </dl>
          </div>

          <GlassCard className="flex items-center justify-center rounded-2xl p-5 sm:p-6">
            <div className="group relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-xl bg-[#141414]">
              <Image
                src={profile.image}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 320px, 340px"
                className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/90">
                <span className="font-medium">{profile.handle}</span>
                <span className="font-mono text-[11px]">{profile.coordinates}</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
