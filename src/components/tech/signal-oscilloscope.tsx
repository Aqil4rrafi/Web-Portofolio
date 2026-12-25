"use client";

import { useState } from "react";
import { GlassCard } from "@/src/components/ui/glass-card";

type SignalMode = {
  id: string;
  label: string;
  freq: string;
  bus: string;
  description: string;
  path: string;
};

const SIGNAL_MODES: SignalMode[] = [
  {
    id: "imu",
    label: "IMU 100Hz",
    freq: "100 Hz · Quaternion",
    bus: "I2C -> USB 115200",
    description: "MPU6050 angular velocity trace from avionics calibration bench.",
    path: "M0 32 Q 15 8, 30 32 T 60 32 T 90 32 T 120 32 Q 135 8, 150 32 T 180 32 T 210 32 T 240 32 Q 255 8, 270 32 T 300 32 T 330 32 T 360 32 Q 375 8, 390 32 T 420 32 T 450 32 T 480 32",
  },
  {
    id: "lora",
    label: "LoRa 433MHz",
    freq: "0.5 Hz · UART Packet",
    bus: "E32-433T30D",
    description: "Discrete RF burst pulses for telemetry TX and ACK windows.",
    path: "M0 44 H 20 V 14 H 48 V 44 H 96 V 26 H 112 V 44 H 120 H 140 V 14 H 168 V 44 H 216 V 26 H 232 V 44 H 240 H 260 V 14 H 288 V 44 H 336 V 26 H 352 V 44 H 360 H 380 V 14 H 408 V 44 H 456 V 26 H 472 V 44 H 480",
  },
  {
    id: "modbus",
    label: "Modbus CO2",
    freq: "5 s Poll · ppm",
    bus: "RS485 -> SQLite",
    description: "Smoothed incinerator CO2 curve tracked in the Airwatch dashboard.",
    path: "M0 38 C 20 38, 28 24, 52 22 C 74 20, 86 30, 120 38 C 140 38, 148 24, 172 22 C 194 20, 206 30, 240 38 C 260 38, 268 24, 292 22 C 314 20, 326 30, 360 38 C 380 38, 388 24, 412 22 C 434 20, 446 30, 480 38",
  },
];

export function SignalOscilloscope() {
  const [activeId, setActiveId] = useState(SIGNAL_MODES[0].id);
  const active = SIGNAL_MODES.find((mode) => mode.id === activeId) ?? SIGNAL_MODES[0];

  return (
    <GlassCard className="rounded-2xl" lift={false}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5 sm:px-6">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Select telemetry signal waveform"
        >
          {SIGNAL_MODES.map((mode) => {
            const isSelected = mode.id === active.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(mode.id)}
                className={`min-h-11 rounded-full px-4 text-xs font-medium transition-all active:scale-95 sm:min-h-9 sm:text-[13px] ${
                  isSelected
                    ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[var(--fg-muted)]">
          {active.freq}
        </span>
      </div>

      <div className="relative my-3 h-32 w-full overflow-hidden sm:h-36">
        {/* Soft horizontal scanning light beam across waveform */}
        <div
          aria-hidden="true"
          className="scan-sweep-bar pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[var(--glass-sheen)] to-transparent"
        />

        <svg
          viewBox="0 0 360 60"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <g className="wave-animate">
            <path
              key={active.id}
              d={active.path}
              fill="none"
              stroke="var(--asset-signal)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      <div className="flex flex-col gap-1 px-5 pb-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-[var(--fg-secondary)]">{active.description}</p>
        <span className="shrink-0 font-mono text-xs text-[var(--fg-muted)]">
          {active.bus}
        </span>
      </div>
    </GlassCard>
  );
}
