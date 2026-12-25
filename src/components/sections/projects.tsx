"use client";

import { ArrowUpRight, Cpu, Github, Globe, Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  portfolio,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/src/data/portfolio";
import { AirwatchSignalStrip } from "@/src/components/tech/airwatch-signal-strip";
import { AvionicsSchematic } from "@/src/components/tech/avionics-schematic";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";
import { ResilientImage } from "@/src/components/ui/resilient-image";

function BrowserPreview({ project }: { project: Project }) {
  if (!project.image) return null;
  const primaryUrl = project.links[0]?.url;
  const isUltrawide = project.id === "personal-portfolio-2025";

  const content = (
    <div className="group/preview overflow-hidden rounded-xl bg-[var(--bg-canvas)]/70">
      <div className="flex items-center justify-between gap-3 bg-[var(--glass-bg-soft)] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--bg-canvas)]/60 px-3 py-1 font-mono text-xs text-[var(--fg-secondary)]">
          <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
          <span className="truncate">{project.previewUrl}</span>
        </div>

        <span className="text-xs text-[var(--fg-muted)]">Live</span>
      </div>

      <div
        className={`relative aspect-[16/9] w-full overflow-hidden ${
          isUltrawide ? "bg-[#0d0d0d]" : "bg-[var(--bg-canvas)]"
        }`}
      >
        <ResilientImage
          src={project.image}
          alt={`Hero web preview of ${project.name}`}
          fill
          sizes="(max-width: 1024px) 100vw, 680px"
          fallbackLabel={`${project.name} preview unavailable`}
          className={`${
            isUltrawide ? "object-contain object-center" : "object-cover object-top"
          } transition-transform duration-700 ease-out group-hover/preview:scale-[1.03]`}
        />
      </div>
    </div>
  );

  if (primaryUrl) {
    return (
      <a
        href={primaryUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open live website for ${project.name}`}
        className="block"
      >
        {content}
      </a>
    );
  }

  return content;
}

function HardwarePreview({ project }: { project: Project }) {
  if (!project.image) return null;

  return (
    <div className="overflow-hidden rounded-xl bg-[var(--bg-canvas)]/70">
      <div className="flex items-center justify-between gap-2 bg-[var(--glass-bg-soft)] px-4 py-2.5 text-xs text-[var(--fg-secondary)]">
        <span className="inline-flex items-center gap-1.5 font-mono">
          <Cpu className="h-3.5 w-3.5 text-[var(--fg-primary)]" aria-hidden="true" />
          {project.previewUrl}
        </span>
        <span className="text-[var(--fg-muted)]">KiCad PCB</span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1018]">
        <ResilientImage
          src={project.image}
          alt={`PCB layout preview for ${project.name}`}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          fallbackLabel="PCB preview unavailable"
          className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
      <div className="flex flex-wrap items-center gap-2.5">
        {project.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
              link.type === "github"
                ? "glass-panel-soft text-[var(--fg-primary)] hover:bg-[var(--glass-bg-hover)]"
                : "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)]"
            }`}
          >
            {link.type === "github" ? (
              <Github className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Globe className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{link.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>

      {project.statusNote && (
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
          {project.links.length === 0 && (
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          {project.statusNote}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const node = tabRefs.current[activeCategory];
    if (!node) return;
    setPillStyle({ left: node.offsetLeft, width: node.offsetWidth });
  }, [activeCategory]);

  const filteredProjects =
    activeCategory === "all"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === activeCategory);

  const leadProjects = filteredProjects.filter(
    (p) => p.id === "airwatch-desbin" || p.id === "avionics-gcs",
  );
  const gridProjects = filteredProjects.filter(
    (p) => p.id !== "airwatch-desbin" && p.id !== "avionics-gcs",
  );

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-28">
        <MotionReveal variant="slide-up">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-sm text-[var(--fg-muted)]">Projects</p>
              <h2
                id="projects-heading"
                className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl"
              >
                Selected systems across IoT, AI, and web.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="glass-panel-soft relative inline-flex max-w-full shrink-0 flex-wrap gap-1 rounded-full p-1 sm:flex-nowrap"
            >
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute bottom-1 top-1 left-0 hidden rounded-full bg-[var(--btn-primary-bg)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block"
              />
              {projectCategories.map((category) => {
                const count =
                  category.id === "all"
                    ? portfolio.projects.length
                    : portfolio.projects.filter((p) => p.category === category.id)
                        .length;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[category.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative z-10 inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors sm:min-h-10 ${
                      isActive
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] sm:bg-transparent"
                        : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                    }`}
                  >
                    <span>{category.label}</span>
                    <span className="text-xs opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        {filteredProjects.length === 0 ? (
          <GlassCard className="mt-10 rounded-2xl px-6 py-16 text-center" lift={false}>
            <p className="text-base font-medium text-[var(--fg-primary)]">
              No projects match this filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[var(--btn-primary-bg)] px-6 text-sm font-medium text-[var(--btn-primary-fg)]"
            >
              Show all systems
            </button>
          </GlassCard>
        ) : (
          <div key={activeCategory} className="panel-glide mt-10 space-y-6">
            {leadProjects.map((project, idx) => (
              <MotionReveal
                key={project.id}
                variant={idx % 2 === 0 ? "slide-right" : "slide-left"}
                delay={idx * 70}
              >
                <GlassCard
                  id={`project-${project.id}`}
                  className="grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1.18fr_1fr] lg:items-center lg:gap-10"
                >
                  <div className="min-w-0">
                    {project.id === "airwatch-desbin" ? (
                      <>
                        <BrowserPreview project={project} />
                        <AirwatchSignalStrip />
                      </>
                    ) : (
                      <AvionicsSchematic />
                    )}
                  </div>

                  <div className="flex h-full min-w-0 flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--fg-muted)]">
                      <span>{project.kind}</span>
                      <time>{project.year}</time>
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--fg-primary)] sm:text-[28px]">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[var(--fg-secondary)]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="glass-panel-soft rounded-full px-3 py-1 text-xs font-medium text-[var(--fg-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ProjectActions project={project} />
                  </div>
                </GlassCard>
              </MotionReveal>
            ))}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {gridProjects.map((project, idx) => {
                  const isWide =
                    (project.id === "personal-portfolio-2025" &&
                      project.previewType === "browser") ||
                    (idx === gridProjects.length - 1 &&
                      gridProjects.length % 2 === 1);
                  const hasMedia =
                    project.previewType === "browser" ||
                    project.previewType === "hardware";

                  return (
                    <MotionReveal
                      key={project.id}
                      variant="scale"
                      delay={idx * 65}
                      className={isWide ? "min-w-0 lg:col-span-2" : "min-w-0"}
                    >
                      <GlassCard
                        id={`project-${project.id}`}
                        className={`flex h-full flex-col rounded-2xl p-6 sm:p-8 ${
                          isWide && hasMedia
                            ? "lg:grid lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10"
                            : ""
                        }`}
                      >
                        {project.previewType === "browser" && (
                          <div className={isWide ? "min-w-0" : "mb-6"}>
                            <BrowserPreview project={project} />
                          </div>
                        )}
                        {project.previewType === "hardware" && (
                          <div className={isWide ? "min-w-0" : "mb-6"}>
                            <HardwarePreview project={project} />
                          </div>
                        )}

                        <div className="flex h-full min-w-0 flex-col">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--fg-muted)]">
                            <span>{project.kind}</span>
                            <time>{project.year}</time>
                          </div>

                          <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--fg-primary)] sm:text-2xl">
                            {project.name}
                          </h3>

                          {project.organization && (
                            <p className="mt-1 text-sm text-[var(--fg-muted)]">
                              {project.organization}
                            </p>
                          )}

                          <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                            {project.summary}
                          </p>

                          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--fg-secondary)]">
                            {project.highlights.map((highlight) => (
                              <li key={highlight} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-muted)]"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="glass-panel-soft rounded-full px-3 py-1 text-xs font-medium text-[var(--fg-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <ProjectActions project={project} />
                        </div>
                      </GlassCard>
                    </MotionReveal>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
