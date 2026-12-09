# DESIGN.md — Team Spark Ignited (Editorial Electric Motorsport System)

*Adapted from `landonorris.com` for Astro 5 + Tailwind CSS v4 + Vanilla Three.js + Motion + Lenis.*

## 1. Design Philosophy
- **Stark Light/Dark Binary:** Expansive warm off-white (`#F5F5F0`) for editorial storytelling, team info, and corporate sponsor credibility; deep carbon-black (`#111111` / `#1A1A1A`) for the 3D Revolving Bike Stage, workshop/track Gallery, and Footer Panel.
- **Flat, Machined Surfaces:** Zero gradients, zero neon glows, zero soft drop shadows. Depth comes from hard edges, crisp `1px` borders, generous negative space, and native-color photography.
- **Asymmetric Energy:** Favor 1:2 split compositions and offset blocks over generic centered SaaS layouts, shifting to strict uniform grids for vehicle specs, team cards, and the gallery.
- **Signature Tri-Stripe Palette:** Official Team Spark Ignited brand colors — Spark Gold (`#EFC120`), Signature Red (`#C84C38`), and Signature Cyan (`#37D0D2`).

## 2. Color System (Tailwind v4 `@theme` Tokens in `src/styles/global.css`)

| Token | Hex | Strict Usage |
| :--- | :--- | :--- |
| `--color-canvas` | `#F5F5F0` | Primary light background (Hero, About, Engineering, Competition, Team, Sponsors, Contact) |
| `--color-ink` | `#111111` | Primary text on light; full-bleed background for dark showcase bands (3D Stage, Gallery) |
| `--color-muted-ink` | `#555555` | Secondary body copy, captions, inactive states on light |
| `--color-border-light` | `#DEDED6` | `1px` structural hairlines and telemetry dividers on `#F5F5F0` |
| `--color-surface` | `#1A1A1A` | Cards on dark bands, 3D turntable container, Footer Panel interior |
| `--color-border-dark` | `#333333` | `1px` card outlines and dividers on `#111111` / `#1A1A1A` |
| `--color-text-on-dark` | `#F5F5F0` | Primary text on dark bands |
| `--color-muted-on-dark` | `#A1A19A` | Secondary text/labels on dark bands |
| `--color-action` | `#EFC120` | Primary button fills, active pills, dark-mode telemetry highlights, Footer frame |
| `--color-action-hover` | `#D9AC10` | Hover state for solid gold buttons |
| `--color-brand-red` | `#C84C38` | Signature red stripe in tri-stripe bar |
| `--color-brand-gold` | `#EFC120` | Signature gold stripe in tri-stripe bar |
| `--color-brand-cyan` | `#37D0D2` | Signature cyan stripe in tri-stripe bar |

**Accessibility Contrast Rule (Non-Negotiable):**
- NEVER use `#EFC120` (Spark Gold) as text on `#F5F5F0`. On light backgrounds, Spark Gold is ONLY a solid fill with `#111111` text (buttons, active filter pills, year badges) or a thick decorative underline/border.
- On dark backgrounds (`#111111` / `#1A1A1A`), `#EFC120` is permitted for text, year labels, and active toggle indicators.

## 3. Typography (Free Google Fonts — Zero Unlicensed Fonts)
Load in `BaseLayout.astro`:
- **Display (`--font-display`):** `Fraunces` (weights `700, 800`, `font-variation-settings: "opsz" 144, "SOFT" 0`) — expressive high-contrast editorial serif for major display headlines only.
- **Body & UI (`--font-sans`):** `Mona Sans` (weights `300, 400, 500`) — light geometric sans-serif for paragraphs, navigation, buttons, and labels.
- **Telemetry (`--font-mono`):** `JetBrains Mono` (weights `400, 500`) — vehicle specs, KPI numbers, section indices (`01 / ABOUT`), and years.

| Role | Font | Size (Desktop → Mobile) | Weight | Leading | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Display (`h1`) | `Fraunces` | `clamp(3rem, 7vw, 6rem)` | `700` | `0.92` | `-0.03em` |
| Section Display (`h2`) | `Fraunces` | `clamp(2.25rem, 4.5vw, 4rem)` | `700` | `0.95` | `-0.02em` |
| Body Copy | `Mona Sans` | `1rem` (`16px`) | `300–400` | `1.55` | `0em` |
| Navigation | `Mona Sans` | `0.875rem` (`14px`) | `400` | `1.4` | `0.04em` (UPPERCASE) |
| Labels / Telemetry | `JetBrains Mono` | `0.75rem` (`12px`) | `400–500` | `1.2` | `0.06em` (UPPERCASE) |

*Rule:* Never set body paragraphs in `Fraunces`, and never use heavy `Mona Sans` (`700+`) that destroys the editorial contrast.

## 4. Section-by-Section Architecture & Light/Dark Rhythm
1. **Navbar (`#F5F5F0/90` backdrop blur, `1px solid #DEDED6`):** Fixed `h-16` top bar. Brand wordmark left, single horizontal row of uppercase `Mona Sans` links center/right on `md+`, solid `.spark-tristripe` accent bar beside `SPONSOR US` pill button. Hamburger button visible on `< md` ONLY; mobile menu hidden by default.
2. **Hero (`#F5F5F0` Light Editorial):** Asymmetric 1:2 split on desktop (featured bike/team photo framed in `1rem` rounded container on left, `Fraunces` headline + "Innovate. Inspire. Ignite." motto underlined by compact `.spark-tristripe` bar + brief IET DAVV mission + horizontal CTA row on right). Directly below: 4-column `1px solid #DEDED6` telemetry strip (`03 EV PLATFORMS`, `25 ENGINEERS`, `9.5 KW PEAK`, `IET DAVV, INDORE`). Subtle abstract wind-tunnel SVG stroke drifting behind in `#DEDED6` (`pointer-events-none`).
3. **About (`#F5F5F0` Light):** Asymmetric intro + 2×2 grid of engineering pillars (`01`–`04`) with `1px solid #DEDED6` dividers and a clean editorial quote block.
4. **Vehicles & 3D Revolving Stage (`#111111` FULL-BLEED DARK BAND):**
   - Full-width carbon-black showcase contrasting against the light page.
   - **2-Bike Three.js Turntable (`BikeStage.astro`):** Explicit responsive height (`h-[440px] md:h-[560px]`), `#1A1A1A` surface with `1rem` radius and `1px solid #333333` border. Top/bottom `#EFC120` active toggle pills (`01 / SHADOW 1.0`, `02 / SHADOW 2.0`) synced to a right-hand telemetry spec sheet (`JetBrains Mono`). Three.js rim light updated to `0xefc120` with secondary cool fill `0x37d0d2`.
   - Below stage: 3-column grid of `#1A1A1A` vehicle cards (`1rem` radius, `1px solid #333333`) using real photos (NO white cutout blobs).
5. **Engineering & Competition (`#F5F5F0` Light):** Clean 2-column technical systems breakdown + vertical competition achievement timeline with `.spark-tristripe` accent bars.
6. **Team (`#F5F5F0` Light):** Category filter bar (inactive: `1px solid #DEDED6`; active: `#EFC120` fill, `#111111` ink) + 3–4 column grid of `1rem` rounded member cards.
7. **Sponsors (`#F5F5F0` Light — Zero Logo Clashes):** Horizontal tier-grouped logo strips rendered in monochrome by default (`grayscale opacity-80`) transitioning to full color on hover. Paired with a direct `DOWNLOAD SPONSORSHIP DECK (PDF)` button and `BECOME A SPONSOR` gold CTA.
8. **Gallery (`#111111` FULL-BLEED DARK BAND):** Strict responsive grid (1 → 2 → 3 columns) of `#1A1A1A` cards (`1rem` radius, `1px solid #333333`, consistent padding) with bottom-right label + year in `#EFC120`.
9. **Contact (`#F5F5F0` Light):** Asymmetric 1:2 split—team contact info + IET DAVV location left, clean flat-bordered form right with solid `#EFC120` submit button.
10. **Footer Panel (Signature Lando "Card-in-Card" Frame):** Contained `#1A1A1A` rounded panel (`1.5rem` radius`) wrapped in `border-2 border-[#333333]` with a full-width `4px` `.spark-tristripe` accent bar along the top edge. Includes `/team_spark_ignited_logo.png` alongside footer brand lockup. Three-zone layout: stacked uppercase page links left, social links right, monochrome sponsor strip centered across the bottom.

## 5. Components & Radii Rules
- **Primary Button:** `bg-[#EFC120] hover:bg-[#D9AC10] text-[#111111]`, `rounded-xl` (`0.75rem`), `JetBrains Mono` / `Mona Sans` uppercase label, `px-6 py-3`, flat (no shadow).
- **Secondary Button:** Transparent fill, `1px solid` (`#111111` on light, `#F5F5F0` on dark), `rounded-xl` (`0.75rem`), inverts cleanly on hover.
- **Cards:** Always `1rem` (`rounded-2xl`) on gallery/vehicles/team; `1.5rem` (`rounded-3xl`) on the Footer Panel. Never exceed `1.5rem` or drop below `0.75rem`.

## 6. Motion & Smooth Scroll Stack (Zero React)
- **Smooth Scroll:** `lenis` initialized once in `BaseLayout.astro` (disabled automatically when `prefers-reduced-motion: reduce` is active).
- **Reveals:** Vanilla `motion` (`inView`, `animate`) with mechanical damped easing (`[0.22, 1, 0.36, 1]`, `0.5s`).
- **No Invisible-Section Traps:** Never leave sections permanently hidden at `opacity: 0` if JS fails or `inView` doesn't fire; animate subtly from `opacity: 0.99` or apply initial hidden state only via JS after mount with a short fallback.