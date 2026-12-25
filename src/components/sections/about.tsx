"use client";

import { Expand, MapPin } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/src/data/portfolio";
import { GlassCard } from "@/src/components/ui/glass-card";
import { MotionReveal } from "@/src/components/ui/motion-reveal";
import { PhotoLightbox } from "@/src/components/ui/photo-lightbox";
import { ResilientImage } from "@/src/components/ui/resilient-image";

export function About() {
  const { about } = portfolio;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto = about.gallery[selectedIndex] ?? about.gallery[0];

  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="arch-frame px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-16">
          <MotionReveal variant="slide-right" className="min-w-0">
            <p className="text-sm text-[var(--fg-muted)]">About</p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[var(--fg-primary)] sm:text-4xl"
            >
              {about.statement}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-[1.72] text-[var(--fg-secondary)] sm:text-[17px]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {about.specs.map((spec) => (
                <GlassCard key={spec.label} soft className="rounded-xl px-5 py-4">
                  <dt className="text-xs text-[var(--fg-muted)]">{spec.label}</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[var(--fg-primary)]">
                    {spec.value}
                  </dd>
                </GlassCard>
              ))}
            </dl>
          </MotionReveal>

          <MotionReveal variant="slide-left" delay={90} className="min-w-0">
            <GlassCard className="rounded-2xl" lift={false}>
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-t-2xl bg-[#141414]">
                <ResilientImage
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  fallbackLabel={activePhoto.title}
                  className={`media-switch object-cover ${activePhoto.objectPosition}`}
                />
              </div>

              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div key={activePhoto.id} className="media-switch min-w-0">
                  <div className="flex items-center gap-2.5 text-xs text-[var(--fg-muted)]">
                    <span className="font-medium text-[var(--fg-primary)]">
                      {activePhoto.tag}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activePhoto.location}
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--fg-primary)]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {activePhoto.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(selectedIndex)}
                  aria-label={`Open full preview of ${activePhoto.title}`}
                  className="glass-panel-soft inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-[var(--fg-primary)] transition-all hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-fg)] active:scale-95"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full frame</span>
                </button>
              </div>
            </GlassCard>

            {/* Clean horizontal thumbnail strip without white active border/ring */}
            <div
              role="tablist"
              aria-label="Select field note photo"
              className="mt-3 grid grid-cols-5 gap-3 p-1.5"
            >
              {about.gallery.map((photo, index) => {
                const isActive = index === selectedIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={photo.title}
                    onClick={() => setSelectedIndex(index)}
                    className={`group relative aspect-[4/3] min-h-11 overflow-hidden rounded-xl transition-all duration-300 ${
                      isActive
                        ? "scale-[1.04] opacity-100 shadow-lg"
                        : "opacity-45 hover:scale-[1.02] hover:opacity-85"
                    }`}
                  >
                    <ResilientImage
                      src={photo.src}
                      alt=""
                      fill
                      sizes="120px"
                      className={`object-cover ${photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </div>

      <PhotoLightbox
        photos={about.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(next) => {
          setLightboxIndex(next);
          setSelectedIndex(next);
        }}
      />
    </section>
  );
}
