"use client";

import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { useEffect } from "react";
import type { PhotoEntry } from "@/src/data/portfolio";
import { ResilientImage } from "./resilient-image";

type PhotoLightboxProps = {
  photos: PhotoEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
};

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onSelect,
}: PhotoLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.classList.add("modal-open");

    function handleKey(event: KeyboardEvent) {
      if (activeIndex === null) return;
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onSelect((activeIndex + 1) % photos.length);
      if (event.key === "ArrowLeft")
        onSelect((activeIndex - 1 + photos.length) % photos.length);
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, onClose, onSelect, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];

  return (
    <div
      className="backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={photo.title}
        onMouseDown={(event) => event.stopPropagation()}
        className="modal-pop relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl md:grid md:grid-cols-[1.45fr_1fr]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute right-3 top-3 z-20 inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/25 bg-black/80 text-white transition-colors hover:bg-black"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative aspect-[4/5] w-full bg-black md:aspect-auto md:min-h-[480px]">
          <ResilientImage
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            fallbackLabel={photo.title}
            className="object-cover object-center"
          />
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              onSelect((activeIndex - 1 + photos.length) % photos.length)
            }
            className="absolute left-3 top-1/2 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition hover:bg-black"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => onSelect((activeIndex + 1) % photos.length)}
            className="absolute right-3 top-1/2 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition hover:bg-black"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
              <span className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-medium text-[var(--fg-primary)]">
                {photo.tag}
              </span>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--fg-primary)]">
              {photo.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
              {photo.caption}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {photo.location}
            </span>
            <span>Arrow keys browse</span>
          </div>
        </div>
      </div>
    </div>
  );
}
