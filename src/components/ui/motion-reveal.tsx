"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type MotionVariant = "slide-up" | "slide-left" | "slide-right" | "scale" | "clip";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: MotionVariant;
  delay?: number;
};

export function MotionReveal({
  children,
  className = "",
  variant = "slide-up",
  delay = 0,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -50px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`motion-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
