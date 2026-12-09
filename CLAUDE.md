# Team Spark Ignited Website — Project Rules

## Design

- Always follow `DESIGN.md` (Editorial Electric Motorsport System, adapted from `landonorris.com`).
- Use Tailwind v4 `@theme` tokens (`canvas`, `ink`, `muted-ink`, `border-light`, `surface`, `border-dark`, `text-on-dark`, `muted-on-dark`, `action`, `action-hover`) defined in `src/styles/global.css`.
- Never use `@apply` inside Astro `<style>` blocks.
- **Strict `#D1FF00` contrast rule:** Never use `#D1FF00` as text on `#F5F5F0`. On light backgrounds `#D1FF00` is ONLY a solid fill with `#111111` text, or a thick decorative border/underline. On dark bands (`#111111`/`#1A1A1A`) `#D1FF00` is permitted for text, year labels, and active toggles.

## Runtime

- Keep zero React runtime. Use vanilla JS `<script>` tags, vanilla `three`, vanilla `motion`, and `lenis` for smooth scroll.
- The 3D stage (`BikeStage.astro`) uses dynamically-imported `three` modules only.
- `lenis` is initialized once in `BaseLayout.astro`, disabled when `prefers-reduced-motion: reduce`.

## Data integrity

- Never fabricate vehicle specs or competition results in `src/data/index.ts`.
- Leave `[TBD]` if a real value is missing or unverified.
- Do NOT put personal phone numbers or private personal emails of students into `src/data/index.ts`.
- Team identity is `Team Spark Ignited`, `IET DAVV, Indore, Madhya Pradesh`.

## Build

- Always run `npm run build` (`astro check && astro build`) after edits.
- `npm run build` must pass clean before committing or finishing a phase.
