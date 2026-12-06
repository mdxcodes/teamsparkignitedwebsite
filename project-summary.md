# Team Spark Ignited Website — Comprehensive Technical & Product Summary

*Generated for AI advisor review and next-step planning.*

---

## 1. Project Overview & Current State

### What the website is built to do
The site is a **student motorsport engineering team homepage** for "Team Spark Ignited," showcasing:
- Team identity, mission, and contact information
- A portfolio of 3 electric vehicle projects (vehicles) at varying development stages (concept / in-development / testing / competition-ready)
- Team member profiles with roles and bios
- Competition achievements timeline
- Sponsor recognition
- A gallery of workshop/race photos
- An interactive Three.js engineering visualization (desktop only)
- Contact form for inquiries, sponsorship, and joining the team

### Finished vs Placeholder / WIP
| Category | Status |
|---|---|
| **Framework & layout** | Fully implemented (Next.js 16.2.2, app router, Tailwind CSS v4) |
| **Core UI components** | All 12 sections built: Hero, About, Vehicles, FeaturedVehicle, Engineering, Competition, Team, Sponsors, CTA, Gallery, Contact, Footer |
| **Interactive features** | framer-motion page-transition animations; gsap ScrollTrigger on Engineering/Contact; Three.js scene with particle effects, rotating motor, wiring, energy particles (desktop only); responsive grid layouts; status badges with status-aware styling |
| **Responsive design** | Mobile-first: hamburger menu, grid columns 1→2→3→4 across breakpoints; aspect-aware image cards |
| **SEO metadata** | Full Next.js metadata (title template, Open Graph, Twitter cards, robots, canonical) baked into `layout.tsx` |
| **Placeholder content** | **Extensive** — every data field in `src/data/index.ts` contains bracketed placeholders (`[COLLEGE NAME]`, `[VEHICLE NAME]`, etc.) that must be replaced per `CONTENT_REPLACEMENT_GUIDE.md` |
| **Missing assets** | Logo (`public/team_spark_ignited_logo.jpeg` — must be created), favicon (`public/favicon.ico`), hero cover image already exists, vehicle hero/gallery images, team headshots, sponsor logos, gallery images, og-image |
| **WIP / incomplete** | Contact form has no backend integration; Three.js scene only runs on desktop (>767px); achievement entries are stub data; engineering system descriptions are generic placeholders |

### README.md
- Serves as the **quick-start checklist** (26 items) for replacing all placeholder assets and data
- Lists required files: logo, cover image, favicon, vehicle images, team headshots, sponsor logos, gallery images, og-image
- Maps each asset to its data variable in `src/data/index.ts` and its consuming component

### CLAUDE.md
- Minimal — only Next.js getting-started info and dev scripts (`npm run dev`, `npm run build`, `npm run start`)
- No project-specific conventions beyond what's in `AGENTS.md`

### AGENTS.md
- Warning: "This is NOT the Next.js you know" — this version has breaking changes
- Instructs to read `node_modules/next/dist/docs/` before writing code
- This is **critical** — Next.js 16 has different conventions, APIs, and file structure

### CONTENT_REPLACEMENT_GUIDE.md
- **Definitive inventory** of every data field and asset that needs replacement
- Structured by category: Site Identity, Assets (Logo, Cover), Vehicles (3 entries), Team (6 members), Achievements (4 entries), Sponsors (4 entries), Gallery (6–12 images), Engineering Systems (3–5 systems), SEO Metadata (favicon, og-image)
- Each entry specifies: required?, recommended format/size, data variable path, consuming component
- Quick-start checklist items 1–10 map directly to the above categories

---

## 2. Tech Stack & Dependencies

### Framework
- **Next.js 16.2.2** (app router mode) — `src/app/` directory, `src/app/layout.tsx` as root
- **React 19.2.4**, **React DOM 19.2.4**

### Styling & UI
- **Tailwind CSS v4** — `postcss.config.mjs`, `tailwindcss` in devDependencies
- **framer-motion** — page/section transitions, variant animations, AnimatePresence
- **lucide-react** — icon library (Mail, MapPin, Zap, Wrench, Trophy, Gauge, Battery, Weight, Timer, Arrow)
- **gsap** + **gsap/ScrollTrigger** — scroll-based animations (Engineering section, Contact form)

### 3D & Visualization
- **three** ^0.186.1 — Three.js scene (`src/components/three/EngineeringScene.tsx`)
- **@react-three/fiber** ^9.8.1 — Three.js React integration
- **@react-three/drei** ^10.7.9 — Three.js helpers

### Animation & Interaction
- **@gsap/react** ^2.1.2 — React integration for GSAP
- **Custom code**: Three.js canvas with lighting, grid, battery/motor models, wiring, energy particles, orbit controls

### Build & Tools
- **TypeScript ^5** — strict types throughout
- **ESLint ^9** — `eslint.config.mjs`
- **Type-check**: `tsconfig.json`, `tsconfig.tsbuildinfo`
- **Package manager**: `package.json` scripts: `dev`, `build`, `start`, `lint`

### Hosting/Deployment
- Configured for **Vercel** (`CLAUDE.md` mentions Vercel deploy)
- `metadataBase: https://teamsparkignited.edu`
- No explicit CI/CD config found; no `vercel.json` present

### Key Dependency Versions
| Package | Version |
|---|---|
| next | 16.2.2 |
| react | 19.2.4 |
| react-dom | 19.2.4 |
| tailwindcss | ^4 |
| framer-motion | ^12.43.0 |
| three | ^0.186.1 |
| @react-three/fiber | ^9.8.1 |
| @react-three/drei | ^10.7.9 |
| gsap | ^3.15.0 |
| @gsap/react | ^2.1.2 |
| lucide-react | ^1.51.0 |
| @types/react | ^19 |
| @types/three | ^0.186.0 |

---

## 3. Directory Structure & Architecture

### Full Folder/File Tree (excluding `node_modules`, `.git`)

```
public/
  team_spark_ignited_cover.jpeg   (hero background image)
  shadow2.0.jpg                   (4MB misc image)
  (vehicle hero/gallery images — placeholder; to be created per CONTENT_REPLACEMENT_GUIDE.md)
  (team headshots — to be created)
  (sponsor logos — to be created)
  (gallery images — to be created)
  (favicon.ico — missing, must be created)
  (og-image.jpg — missing, recommended)

shadow 1.0/
  Legacy student project files (PDFs, JPGs, IMGs, GLB 3D models)
  — NOT referenced by the app; leftover from prior semesters

shadow 2.0/
  More legacy student project files (JPGs, PDFs, DOCX, XLSX, GLB models)
  — NOT referenced by the app; leftover from prior semesters

Shadow2.0.zip
  30.9MB archive of prior semester materials
  — NOT referenced by the app

src/
  app/
    favicon.ico                    (327B — likely placeholder/missing)
    globals.css
    layout.tsx                     (RootLayout, metadata, viewport)
    page.tsx                       (Home component composing all 12 sections)
  components/
    Footer.tsx                     (Footer with copyright, back-to-top)
    Navbar.tsx                     (Fixed header, desktop/mobile nav, brand "SPARK IGNITED")
    sections/
      About.tsx                    (Two-column: text + visual; feature cards)
      CTA.tsx                      (Call-to-action: Join Team / Become Sponsor)
      Competition.tsx              (Achievement timeline with trophy nodes)
      Contact.tsx                  (Contact info + form with GSAP animations)
      Engineering.tsx              (4 system cards + Three.js scene, responsive)
      FeaturedVehicle.tsx          (Flagship vehicle hero + specs + highlights + competition)
      Gallery.tsx                  (Masonry grid of gallery images)
      Hero.tsx                     (Hero with tagline, site name, description, CTA buttons)
      Sponsors.tsx                 (Sponsor logo grid with hover effects)
      Team.tsx                     (Team grid with filter buttons, social overlays)
      Vehicles.tsx                 (3-vehicle grid with status badges + specs)
    types/
      index.ts                     (TypeScript interfaces: Vehicle, TeamMember, Achievement, Sponsor, SiteContent, EngineeringSystem, NavLink, MotionConfig)
  data/
    index.ts                       (Centralized content — all site data with bracketed placeholders)
    (No other data files — everything in single index.ts)

replace.js                        (Utility script — likely for data transformation)
next.config.ts                    (Next.js config)
tsconfig.json                     (TypeScript config)
package.json                      (Dependencies + scripts)
CONTENT_REPLACEMENT_GUIDE.md      (Asset/data replacement checklist)
AGENTS.md                         (Next.js version warning)
CLAUDE.md                         (Next.js getting-started)
README.md                         (Quick-start checklist)

.git/                             (Git history: 3 commits; current: fix remove unused currentYear)
```

### `src/` Organization
- **`src/app/`** — Next.js app router: `page.tsx` (home), `layout.tsx` (root), `globals.css`, `favicon.ico`
- **`src/components/sections/`** — All 12 page sections, each a `"client"` component using framer-motion animations
- **`src/components/Navbar.tsx`** — Global header, fixed top, desktop/mobile nav toggle
- **`src/components/Footer.tsx`** — Footer, copyright year
- **`src/components/three/EngineeringScene.tsx`** — Standalone Three.js canvas (desktop only, behind `window.matchMedia` query)
- **`src/data/index.ts** — **Centralized content system**: single source of truth for all site data
  - `siteContent`: site identity (name, tagline, description, social, contact, location)
  - `vehicles`: 3 vehicle objects with full specs, images, descriptions, engineering highlights, competition
  - `team`: 6 team members with names, roles, categories, images, bios
  - `achievements`: 4 achievement entries with year, title, result, competition
  - `sponsors`: 4 sponsor entries with names, logos, websites
  - `galleryImages`: 6 placeholder image paths
  - `engineeringSystems`: 4 engineering system cards with titles, descriptions, icons
  - `motionConfig`: animation timing constants

### How Components Consume the Centralized Data
- Every section imports `siteContent` from `@/data` (`import { siteContent } from "@/data"`)
- Components render data directly: `{siteContent.description}`, `{vehicle.name}`, `{team[i].name}`, etc.
- Example: `FeaturedVehicle.tsx` reads `vehicle = siteContent.vehicles[0]` and accesses `vehicle.name`, `vehicle.specifications.topSpeed`, `vehicle.engineeringHighlights[i]`, `vehicle.competition`
- `Vehicles.tsx` maps over `siteContent.vehicles` and accesses each vehicle's `heroImage`, `category`, `year`, `status`, `specifications.*`, `description`
- `Team.tsx` maps over `siteContent.team` with filtering by `member.category`
- `Engineering.tsx` maps over `siteContent.engineeringSystems` and uses `iconMap` to render icon SVGs
- `Competition.tsx` maps over `siteContent.achievements` with timeline layout
- `Sponsors.tsx` maps over `siteContent.sponsors` with Image components
- Placeholder data: All vehicle names are `[VEHICLE NAME]`, descriptions are `[VEHICLE DESCRIPTION]`, specs are `[TOP SPEED]`, etc. — must be replaced per guide.

---

## 4. Assets & Legacy Folders

### `public/` — Actively Referenced
| Asset | Status |
|---|---|
| `team_spark_ignited_cover.jpeg` | **Exists** — used as Hero background (`Hero.tsx:31`). 16:9 hero image already in place |
| `shadow2.0.jpg` | Present (4MB) — not referenced in any component |
| `favicon.ico` | **MISSING** — referenced in `metadata` (`layout.tsx:62`) and `metadataBase`. Must be created |
| `og-image.jpg` | **MISSING** — referenced in `metadata.openGraph.images[0].url` (`layout.tsx:47`) and `metadata.twitter.images[0]`. Recommended 1200×630px |
| Various SVGs (`file.svg`, `globe.svg`, `next.svg`, `team_spark_ignited_cover.jpeg`, `vercel.svg`, `window.svg`) | Present; used as decorative icons in navbar/footer |

### `shadow 1.0/` — Legacy, NOT Referenced by App
- Contains student project files from prior semester:
  - `20240218_142251.jpg` (5.7MB photo)
  - `9f8d8bf0-edda-4461-8dcb-d9d81eef5987.glb` (GLB 3D model)
  - `electric scooter 3d model.glb` (14.8MB)
  - `back.png`, `front.png`, various IMGs, PDFs, assignment files
- **None of these files are imported or referenced** by any component in `src/`
- Likely leftover from before the current Next.js project was set up

### `shadow 2.0/` — Legacy, NOT Referenced by App
- Contains student project files:
  - `20250125_*.jpg`, `20250330_*.jpg` (progress photos)
  - `scene.glb` (3D scene, 3.9MB)
  - `Whisk_*.png` images
  - PDFs, DOCX, XLSX assignment files (ADA, FINANCIAL LITERACY, IR2tg, etc.)
  - `python_assignment_all_19_full_visible (1).pdf`
- **None of these files are imported or referenced** by any component in `src/`
- Old course assignments and personal files

### `Shadow2.0.zip` — 30.9MB Archive
- Prior semester materials archive
- **Not referenced** by the app
- Could contain useful reference material, but not part of current build

### Root-level files (not in `src/` or `public/`)
- `K2082TeamSparkIgnitedEV (1).xlsx`, `K2082TeamSparkIgnitedEV.ods`, `K2082TeamSparkIgnitedEV.xlsx` — EV team data spreadsheets (likely senior design project data)
- `TEAM MEMBER LIST.xlsx` — Team member roster
- `WebTechAssignment2.pdf`, `WebTechAssignment1.pdf` — Course assignments
- `replace.js` — Small utility (485B); likely a data transformation script
- `eslint.config.mjs`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json` — Config files

---

## 5. Design, UX & Features

### Existing Pages/Sections (12 total, rendered in `src/app/page.tsx` order)
1. **Hero** — Full-width background image with gradient overlay, scan-line accent, site name (SPARK IGNITED with red lettering), tagline, description, CTA buttons ("Explore Vehicles", "Become a Partner")
2. **About** — Two-column layout: left text (mission, tagline, feature cards: Electric Focus / Custom Built / Competitive), right visual column with gradient + Zap icon
3. **Vehicles** — 3-vehicle grid (aspect 16:10 cards). Each card: hero image, category badge, name with status badge, description, specs grid (topSpeed/motor/battery), "VIEW SPECS" CTA button, status-aware coloring
4. **FeaturedVehicle** — Flagship vehicle hero (image + category/year badges) + two-column layout: image left, specs + description + engineering highlights + competition right. Status badges with color coding. Full specs table + highlight list + competition badge
5. **Engineering** — 4 system cards (Powertrain/chassis, Battery & Electronics, Aerodynamics, plus one more) with iconography + Three.js interactive scene (desktop only: rotating motor, battery, wiring, energy particles, orbit controls)
6. **Competition** — Achievement timeline: vertical gradient line + alternating cards with year/trophy, competition name, result badge. Alternating layout (left/right reverse on md+)
7. **Team** — Team grid (1→2→3→4 across breakpoints). Filter buttons: All/Mechanical/Electrical/Design/Management. Member cards: initials avatar, name + role, social icons (LinkedIn/Email) on hover
8. **Sponsors** — Logo grid (wrap-responsive). Hover: grayscale → color, opacity increase. Sponsor names + websites from data
9. **CTA** — Hero-like section: "Get Involved" tagline, "JOIN THE GRID" headline, body copy, two CTA buttons (Join the Team, Become a Sponsor)
10. **Gallery** — Masonry grid (`columns-1 → sm:2 → lg:3`). Placeholder gradient images (3 heights: 280/200/340px). Red tint overlay on hover, top-to-bottom gradient reveal
11. **Contact** — Two-column: left contact info (email, location with MapPin), social icons (LinkedIn, Email). Right: contact form (name, email, subject dropdown, message, SEND MESSAGE button). GSAP radial background blurs, top accent gradient
12. **Footer** — Brand "SPARK IGNITED", copyright year (dynamic via `new Date().getFullYear()`), "Back to Top" link

### Interactive Features & Animations
- **framer-motion**: Page-enter transitions (staggered children), section-in-view animations (opacity+y slide), hover micro-interactions (button scale, border transitions), mobile menu slide-down
- **gsap**: ScrollTrigger on Engineering section, Contact form radial blurs, CTA gradient animations, Staggered element reveals
- **Three.js** (EngineeringScene): Rotating motor shaft, particle animation, orbit controls (click-drag to rotate, wheel to zoom), desktop-only breakpoint at 767px
- **Status badges**: Color-coded by vehicle status (concept→yellow, in-development→cyan, testing→white, competition-ready→red)
- **Hover effects**: Scale transforms on vehicle cards, image scale on gallery, grayscale toggle on sponsors, border color shifts

### Responsive Design Approach
- Mobile-first with progressive enhancement
- Grid columns: 1 (mobile) → 2 (sm) → 3→4 (lg+)
- Navbar: hidden on md+, hamburger menu for mobile
- Images: `next/image` with `fill` prop, object-cover, aspect-aware heights
- Three.js: disabled below 767px viewport, shows text message instead
- Text typography: Orbitron (display, uppercase) + Poppins (body, mixed weights)

### SEO, Performance, Accessibility
| Aspect | Status |
|---|---|
| **SEO metadata** | Full: title template, description, keywords, openGraph, twitter, icons, robots, canonical, alternates — all in `layout.tsx` |
| **Open Graph** | Image: `/og-image.jpg` (missing — must create), 1200×630px recommended |
| **Favicon** | `/favicon.ico` (missing — must create) |
| **Robots** | index, follow, generous video/image preview settings |
| **Skip link** | Present in `layout.tsx` (focusable "Skip to main content") |
| **Color contrast** | Tailwind defaults; brand colors: brand-red (#C84C38), brand-cyan (#37D0D2), brand-yellow (#EFC120), bg-bg-base, bg-bg-surface |
| **Font** | Geist (var `--font-orbitron`), Poppins (body) — loaded from Google Fonts |
| **ARIA** | `aria-label` on nav, main content link; `aria-label` on social/email links |
| **Performance** | Next.js default optimizations; images via `next/image`; Three.js canvas self-disposes on unmount; GSAP plugins registered conditionally |
| **Accessibility** | Color contrast could be verified; skip link present; form labels present; motion reduced-notice not explicitly configured but `motionConfig.reducedMotionDuration` exists |

---

## 6. Gaps, Issues & Technical Debt

### Broken / Missing Links
| Issue | Location | Impact |
|---|---|---|
| Favicon 404 | `metadata.icon: "/favicon.ico"` (`layout.tsx:62`) | Browser tab shows default favicon |
| og-image 404 | `metadata.openGraph.images[0].url: "/og-image.jpg"` (`layout.tsx:47`) | Social shares show no/broken preview |
| Sponsor website links | `Sponsors.tsx:24` — `href={sponsor.website || "#"}` | If website URL is empty, links to `#` (anchor-jump within page) |
| Contact form backend | `Contact.tsx:32-36` — form submits but no handler | Message sent state flashes but no actual delivery |
| Mobile nav links | All hash-links (`#about`, `#vehicles`, etc.) — must target exist on page | Single-page nav works for scroll-to, but no full page navigation between routes |

### Missing Assets (Per CONTENT_REPLACEMENT_GUIDE.md)
| Asset | Required | Current State |
|---|---|---|
| `public/team_spark_ignited_logo.jpeg` | Yes | Missing — must create (512×512 PNG/WebP with transparency) |
| `public/favicon.ico` | Yes | Missing — must create (16/32px ICO or SVG) |
| `public/og-image.jpg` | Recommended | Missing — recommended 1200×630px |
| Vehicle hero images: `public/vehicles/[id]-hero.jpg` (3 files) | Yes | Missing |
| Vehicle gallery images: `public/vehicles/[id]-gallery-[1-3].jpg` (1-3 per vehicle) | Yes | Missing |
| Team headshots: `public/team/team-[1-6].jpg` (6 files) | Yes | Missing |
| Sponsor logos: `public/sponsors/sponsor-[1-4].png` (4 files) | Yes | Missing |
| Gallery images: `public/gallery/gallery-[1-12].jpg` (6-12 files) | Yes | Missing (currently placeholder gradients) |
| `public/team_spark_ignited_cover.jpeg` | Already exists | Present and in use |

### Placeholder / Stub Data
| Field | Current Value | Required Action |
|---|---|---|
| `siteContent.siteName` | `"Team Spark Ignited"` | OK — correct |
| `siteContent.tagline` | `"[COLLEGE NAME] Student Motorsport Engineering"` | Replace with actual college name |
| `siteContent.description` | `"[BRIEF DESCRIPTION]"` | Replace with actual description |
| `siteContent.socialLinks` | All `[LINKEDIN URL]`, `[INSTAGRAM URL]`, `[EMAIL ADDRESS]` | Replace with real URLs |
| `siteContent.contactEmail` | `[EMAIL ADDRESS]` | Replace |
| `siteContent.location` | `[COLLEGE NAME], [CITY], [STATE/COUNTRY]` | Replace |
| All 3 vehicles: names, categories, years, descriptions | All `[VEHICLE NAME]`, `[VEHICLE CATEGORY]`, `[YEAR]`, `[VEHICLE DESCRIPTION]` | Replace with real vehicle data |
| All 3 vehicle specs | All `[TOP SPEED]`, `[MOTOR SPEC]`, `[BATTERY CONFIGURATION]`, etc. | Replace with measured data; note: "Do not fabricate specs. If unknown, use '[SPEC]' placeholder until measured." |
| All 3 vehicle engineering highlights | All `[ENGINEERING HIGHLIGHT X]` | Describe actual design decisions |
| All 3 vehicle competitions | All `[COMPETITION NAME]` | Replace |
| All 6 team members: names, roles, categories, bios | All `[TEAM MEMBER NAME]`, `[TEAM MEMBER ROLE]`, `[BIO]` | Replace |
| All 4 achievements | All `[YEAR]`, `[ACHIEVEMENT TITLE]`, `[RESULT]`, `[COMPETITION NAME]` | Replace with verified results only |
| All 4 sponsor names, websites | All `[SPONSOR NAME]`, `[SPONSOR WEBSITE URL]` | Replace |
| `motionConfig` values | Defined with defaults | OK — can be tuned later |

### Unused / Large Files Tracked in Git
| File | Size | Notes |
|---|---|---|
| `shadow 1.0/evil scooter 3d model.glb` | 14.8MB | Not referenced by app; large binary in git history |
| `shadow 1.0/9f8d8bf0-edda-4461-8dcb-d9d81eef5987.glb` | 958KB | Not referenced by app |
| `shadow 2.0/scene.glb` | 3.9MB | Not referenced by app |
| `Shadow2.0.zip` | 30.9MB | Archive of prior materials; not in active use |
| `K2082TeamSparkIgnitedEV.xlsx` / `.ods` | 22-23KB | Team data spreadsheets in root (not consumed by app) |
| `tsconfig.tsbuildinfo` | 259KB | Build artifact; tracked in git (should likely be in .gitignore) |
| `package-lock.json` | 250KB | Standard dependency lock file |
| Public files in `shadow 1.0/` and `shadow 2.0/` | Various (5.7MB–14.8MB) | Legacy semester files; not part of app |

### Code Quality Notes
| Issue | Severity |
|---|---|
| `tsconfig.tsbuildinfo` tracked in git | Low — build artifact, should be gitignored |
| `replace.js` — purpose unclear | Low — small utility file, no imports from app code |
| `new Date().getFullYear()` in `Footer.tsx:18` | Low — will auto-update each year, but generates on client |
| Three.js canvas not cleaned on route change | Medium — `useEffect` cleanup runs `renderer.dispose()` and geometry/material disposal, but could leak on fast nav |
| `gsap.registerPlugin(ScrollTrigger)` called inside component | Medium — should be idempotent; Next.js may call component multiple times |
| No `next.config.js` for image domains | Medium — `next/image` may not optimize external images without config |
| No `tailwind.config.js` found | Not checked — Tailwind v4 may use defaults or JIT config |
| `eslint.config.mjs` minimal | Low — no project-specific rules visible |

### Known TODOs / Open Questions
- Replace all bracketed placeholder text in `src/data/index.ts`
- Create logo image and favicon
- Create og-image for social sharing
- Create vehicle hero/gallery images
- Create team headshots
- Create sponsor logos
- Populate gallery with real photos
- Add backend for contact form
- Verify Three.js performance on mobile (currently disabled below 767px)
- Consider adding `tailwind.config.js` if customizations needed beyond v4 defaults
- Consider adding `next.config.ts` image domains if using external image CDN

---