"use client";

import { ImageOff } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ResilientImageProps = ImageProps & {
  fallbackLabel?: string;
};

export function ResilientImage({
  fallbackLabel = "Preview unavailable",
  className = "",
  alt,
  onLoad,
  onError,
  ...props
}: ResilientImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    props.priority ? "loaded" : "loading",
  );

  if (status === "error") {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--bg-elevated)] p-4 text-center text-[var(--fg-muted)]"
      >
        <ImageOff className="h-5 w-5" aria-hidden="true" />
        <span className="font-mono text-[11px]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div
          aria-hidden="true"
          className="img-skeleton pointer-events-none absolute inset-0"
        />
      )}
      <Image
        alt={alt}
        {...props}
        className={`${className} transition-opacity duration-300 ${
          status === "loading" ? "opacity-0" : "opacity-100"
        }`}
        onLoad={(event) => {
          setStatus("loaded");
          onLoad?.(event);
        }}
        onError={(event) => {
          setStatus("error");
          onError?.(event);
        }}
      />
    </>
  );
}
