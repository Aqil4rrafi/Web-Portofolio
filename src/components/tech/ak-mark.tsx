export function AKMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* QFN IC package outline */}
      <rect
        x="4"
        y="4"
        width="20"
        height="20"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Pin pads */}
      <path
        d="M9 1v3M14 1v3M19 1v3M9 24v3M14 24v3M19 24v3M1 9h3M1 14h3M1 19h3M24 9h3M24 14h3M24 19h3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Pin-1 fiducial dot (pure monochrome) */}
      <circle cx="7.5" cy="7.5" r="1.15" fill="currentColor" />
      {/* Geometric AK monogram */}
      <path
        d="M8.5 19.5L11.5 10.5L14.5 19.5M9.5 16.5H13.5M16.5 10.5V19.5M20 10.5L16.5 15L20.5 19.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
