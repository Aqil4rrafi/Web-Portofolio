const STAGES = [
  { label: "Modbus CO/CO2", note: "RS485" },
  { label: "ESP32 DevKit", note: "TLS + NTP" },
  { label: "Node.js API", note: "5s poll" },
  { label: "SQLite", note: "Persistent" },
  { label: "Nginx VPS", note: "HTTPS" },
];

export function AirwatchSignalStrip() {
  return (
    <div className="glass-panel-soft mt-3 rounded-xl px-4 py-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {STAGES.map((stage, idx) => (
          <div key={stage.label} className="relative min-w-0">
            <span className="block truncate text-xs font-medium text-[var(--fg-primary)]">
              {stage.label}
            </span>
            <span className="block truncate font-mono text-[11px] text-[var(--fg-muted)]">
              {stage.note}
            </span>
            {idx < STAGES.length - 1 && (
              <svg
                viewBox="0 0 18 4"
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 top-1/2 hidden h-1 w-3.5 -translate-y-1/2 text-[var(--asset-signal)] sm:block"
              >
                <line
                  x1="0"
                  y1="2"
                  x2="18"
                  y2="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="trace-animate"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
