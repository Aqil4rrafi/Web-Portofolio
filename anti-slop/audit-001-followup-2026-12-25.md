# Antislop Follow-Up Report — #001 (2026-12-25)

**Action:** Resolved all **22 approved findings (#1–#22)** from [audit-001-2026-12-25.md](./audit-001-2026-12-25.md) and integrated all approved R-23 electronics and coding visual assets.

## Design Read & Dials
> Reading this as: personal Electrical Engineering, IoT, AI, and Full-Stack portfolio for engineering recruiters, research collaborators, and UGM peers, inspired by Vercel's architectural precision fused with PCB and telemetry schematic craft, dial **ENERGY 2 / RHYTHM 3 / MOTION 3**.

## One-Line Decision Rationale (R-31)
- **Palette (R-25, R-29, R-34):** High-contrast neutrals + 1 deliberate accent (`Signal Cobalt` `#4d94ff` dark / `#0b57d0` light) + semantic live status green (`#2dd48f` dark / `#046c4e` light).
- **Typography (R-06):** `Geist` for clear UI reading; `Geist_Mono` strictly for real telemetry values, coordinates, code blocks, and dates.
- **Identity Motif (R-07, R-20, R-30):** Personal `AK` QFN IC-package monogram + circular PCB fiducial frame markers + interactive signal traces.
- **Rhythm (R-05, R-14):** Distinct section layouts across Hero (oscilloscope split), About (ruled spec ledger + interactive photo stage filmstrip), Projects (2 full-width lead showcases + asymmetric grid), Experience (active highlight cards + expandable ledger), Skills (ruled capability matrix + live Code Architecture Inspector), Education/Honors (2-col + 3-col band), and Contact CTA.
- **Motion (R-19, R-39):** Per-component choreography (scroll telemetry rail, clip-reveal, oscilloscope waveform morph, PCB trace packet flow, sliding filter pill, smooth accordion, code tab underline) with a working **Pause Motion** toggle and `prefers-reduced-motion` support.
- **Dose Caps (R-08, R-10, R-13):** `backdrop-blur` capped to 2 elements max (sticky navbar + command palette backdrop); subtle single-hue glow capped to Hero portrait & Contact top beam; `ArrowUpRight` used only on outbound external links.

## Resolved Findings Summary (#1–#22)
- **#1 (R-02):** 0 em dashes across all `app/` and `src/` files (automated check passed).
- **#2 (R-03):** All mobile header buttons and core controls raised to `min-h-11 min-w-11` (44px+); `0` small controls flagged at 375px.
- **#3 (R-25 & R-34):** All 18 measured dark & light contrast pairs pass WCAG AA (`5.74:1` to `18.50:1`).
- **#4 (R-39):** Added base `cursor: pointer` / `cursor: not-allowed` rules and working **Pause/Resume Motion** toggle persisted to `localStorage`.
- **#5 (R-40):** Hero portrait `<Image>` explicitly sets `priority` and `fetchPriority="high"`.
- **#6 (R-27):** Added `ResilientImage` (explicit loading skeleton + error fallback) and empty-filter panel in `Projects`.
- **#7 (R-35):** Executed 17/17 real headless Chromium CDP click-through checks across dark mode, light mode, and 375px mobile with 0 console/page errors.
- **#8 (R-23 & R-37):** Replaced Vercel triangle with personal `AKMark` IC-package monogram; added user-approved electronics/coding interactive assets.
- **#9 (R-01 & R-13):** Removed multi-hue prism & universal card spotlight glows; capped to subtle single-hue Signal Cobalt accent.
- **#10 (R-09):** Removed redundant capsule pill badge above hero `<h1>`.
- **#11 (R-04):** Replaced generic Lucide capability icons with custom engineering SVGs in `src/components/tech/tech-icons.tsx`.
- **#12 (R-07):** Replaced passive grid/hatch backgrounds with PCB fiducial markers and animated signal traces.
- **#13 (R-08):** Restricted `ArrowUpRight` strictly to external links.
- **#14 (R-10):** Capped `backdrop-blur` to sticky navbar and command palette backdrop only.
- **#15 (R-14):** Differentiated active leadership roles vs. expandable past-role ledger and replaced 6 uniform skill cards with ruled matrix + Code Inspector.
- **#16 (R-19):** Added multi-variant `MotionReveal` choreography (`clip`, `slide-up`, `slide-left`, `slide-right`, `scale`) plus component-level interactive transitions.
- **#17 (R-05):** Replaced repeating card rhythm and Bento mosaic with varied editorial + stage filmstrip + lead showcase + ledger compositions.
- **#18 (R-15):** Replaced `"Explore Projects"` with `"Inspect 7 Projects"`.
- **#19 (R-16):** 0 buzzwords (`intelligent`, `Explore`, etc.) remain across `app/` and `src/`.
- **#20 (R-20 & R-30):** Grounded visual identity in Electrical Engineering + Software (`AK` IC mark, PCB fiducials, oscilloscope, Avionics schematic, code inspector).
- **#21 (R-29):** Consolidated palette to neutrals + 1 accent (`Signal Cobalt`) + semantic live status green; replaced macOS rainbow dots with monochrome browser chrome.
- **#22 (R-31 & Block 3):** Documented Design Read, explicit dials (`ENERGY 2 / RHYTHM 3 / MOTION 3`), and one-line decision rationale above.

## R-35 Click-Through Verification Log (Headless Chromium CDP)
- `PASS` Document metadata: `lang="en"`, `h1=1`, title set cleanly.
- `PASS` Desktop 1440px overflow: `scrollWidth=1425, innerWidth=1440`.
- `PASS` Hero image LCP (R-40): `naturalW=780, fetchpriority=high`.
- `PASS` SignalOscilloscope tabs: `IMU 100Hz` / `LoRa 433MHz` / `Modbus CO2` switch cleanly (`aria-selected="true"`).
- `PASS` Motion pause toggle (R-39): `running -> paused -> running`.
- `PASS` Theme toggle (R-34): `dark -> light -> dark`.
- `PASS` Command palette: opens, filters `"Airwatch"` (`filtered=1`), closes on `Escape`.
- `PASS` About filmstrip & lightbox: 5 frames switch cleanly, lightbox opens, advances photo, closes on `Escape`.
- `PASS` Project filter tabs: `Web & IoT=2`, `AI & Vision=2`, `Hardware & Product=3`, `All Systems=7`.
- `PASS` Avionics schematic interactive nodes: `LoRa E32-433T30D` -> `Rust / Tauri 2 Core`.
- `PASS` Experience expandable ledger: 3 past-role rows toggle `aria-expanded="true"`.
- `PASS` CodeArchitectureInspector tabs: 3 tabs (`imu_packet.cpp`, `posture_ema.py`, `deploy-vps.sh`) switch cleanly.
- `PASS` Contact copy-email button present and accessible.
- `PASS` Mobile 375px overflow: `scrollWidth=375, innerWidth=375`.
- `PASS` Mobile header tap targets >= 44px: `0` violations.
- `PASS` Mobile menu open & close: opens drawer and closes cleanly.
- `PASS` Console & page errors: `consoleErrors=0, pageErrors=0`.

## Full 4-Block Delivery Gate Status
- **Block 1 (Hard Gate):** PASS (R-02, R-03, R-17, R-18, R-23, R-24, R-25, R-26, R-27, R-28 N/A no FAQ, R-32, R-33, R-34, R-35, R-36, R-37, R-38, R-39, R-40 all verified).
- **Block 2 (Purpose-Gate):** PASS (every visual technique capped and justified in Decision Rationale above).
- **Block 3 (Liveliness):** PASS (`ENERGY 2 / RHYTHM 3 / MOTION 3`, clear focal points, structural whitespace, Signal Cobalt accent, IC/PCB identity motif, Design Read declared).
- **Block 4 (Craftsmanship & Quality Locks):** PASS (C-1..C-5, R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 verified).
- **Performance measurement note (R-40):** Lighthouse / field Core Web Vitals were not measured in this environment.


---

## Revision 2 — Pure Black & White Vercel Monochrome + Authentic Vercel Layout + Geist Font Fix

- **Root Font Fix (`app/layout.tsx`):** Moved `${geistSans.variable} ${geistMono.variable}` directly onto `<html>` so Tailwind v4 resolves `--font-sans` to real `"Geist"` and `--font-mono` to real `"Geist Mono"`. Verified via `getComputedStyle` in Chromium CDP.
- **Pure Black & White UI (`app/globals.css` + all components):** Removed Cobalt/Emerald UI accents; dark mode uses `#000000 / #0a0a0a / #ffffff` and light mode uses `#ffffff / #fafafa / #000000`. All 10 monochrome contrast pairs pass WCAG AA (`5.48:1` to `21.00:1`). Color is reserved strictly for user photos, project screenshots, and tech asset canvases (oscilloscope wave, Avionics trace line, code syntax tokens).
- **Authentic Vercel Default Layout (`max-w-[1080px]` flush hairline grid):** Left-grouped brand+nav header, centered Hero with 64px hairline grid and dual pill CTAs, flush Signal Oscilloscope + metrics + portrait showcase, continuous framed spacer bands between sections, flush 2-column & 3-column hairline splits across About, Projects, Experience, Skills, Education/Honors, and Contact.
- **Unified Typography:** Removed unnecessary `font-mono` from UI chrome so the entire UI renders in **Geist Sans**, keeping **Geist Mono** strictly for code blocks, `<kbd>`, browser URL bars, and hardware telemetry readouts.
- **Verification:** `pnpm typecheck` PASS, `pnpm lint` PASS, `PORTFOLIO_STATIC_EXPORT=1 pnpm build` PASS, **18/18** Chromium CDP checks PASS (`Geist` + `Geist Mono` confirmed, `0` console/page errors, `375px` mobile `scrollWidth=375`).


---

## Revision 3 — Borderless Widescreen Glassmorphism, Larger Typography, Visible Motion & Framing Fixes

- **Open Borderless Widescreen (`max-w-[1360px]`):** Removed outer side frame lines, `pcb-fiducial.tsx`, `FrameSpacer`, section dividers, hero square grid lines, and navbar bottom border for a clean open minimalist canvas.
- **No All-Caps / No "Active Role":** Converted all UI tags, badges, and schematic labels to clean Sentence/Title Case; removed `"Active role"` label and pulsing badge from Experience.
- **Monochrome Glassmorphism (R-10 override approved by user per R-37):** Added `AmbientCanvas` (drifting monochrome orbs behind glass) + `GlassCard` (pointer-tracking specular sheen & spring hover lift) + frosted `.glass-panel` / `.glass-panel-soft` (`backdrop-filter: blur(22px) saturate(135%)` ordered properly after `-webkit-backdrop-filter` so LightningCSS preserves it). Verified `backdropFilter=blur(22px) saturate(1.35)` in Chromium CDP.
- **Removed White Active Indicators & Fixed Thumbnail Clipping:** Removed white `ring-2` and `border-l-2` active stripes on About thumbnails (now smooth opacity + scale), replaced white underline on Code Inspector with a soft frosted sliding pill, adjusted `pionir` `objectPosition` to `object-[50%_58%]` so banner & face frame cleanly, and added `p-1.5` breathing room around the scaled thumbnail strip.
- **Zero Orphan Void & Clear Education/Honors Ledger:** Odd/standalone project cards (including `Personal Portfolio` under `Web & IoT`) span full width as balanced 2-column horizontal splits; `portfolio-v1.png` renders uncropped (`object-contain`); `EducationAchievements` uses one unified `240px | 1fr` glass ledger (eliminating misaligned 2-over-3 splits & cropped photo).
- **Richer Visible Animations:** Expressive staggered `MotionReveal` (`translate3d(0,28px) scale(0.985)` -> `0` over `680-720ms`), hover lift on glass cards & pills, scanning light beam across `SignalOscilloscope`, animated `trace-animate` connectors on `AirwatchSignalStrip` & `AvionicsSchematic`, staggered `code-line-enter` + blinking caret on `CodeArchitectureInspector`, smooth `panel-glide` on project filter changes, and full Pause Motion toggle support.
- **Verification:** `0` em dashes, `0` buzzwords/`Active role`, `8/8` contrast checks PASS (`5.91:1`–`21.00:1`), `pnpm typecheck` PASS, `pnpm lint` PASS, `PORTFOLIO_STATIC_EXPORT=1 pnpm build` PASS, **19/19** Chromium CDP checks PASS (`1920px` + `375px` mobile `0` overflow, `Geist` + `Geist Mono`, `backdropFilter=blur(22px) saturate(1.35)`, `consoleErrors=0`, `pageErrors=0`).
