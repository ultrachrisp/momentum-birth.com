# Visual & Typography Credits

All media and typography assets used by **Momentum Birth & Rebirth** are self-hosted locally in this repository for zero third-party tracking and optimal Lighthouse performance.

## Brand & Portrait Assets
* `public/logo.svg` — Original Momentum Birth & Rebirth emblem.
* `src/assets/images/tiffany-portrait.png` — Portrait of Tiffany (provided by client; optimized to responsive `AVIF`/`WebP` at build time via `astro:assets`).
* `src/components/icons/ChapterIcon.astro` — Theme-adaptive (`currentColor`) line-art chapter illustrations derived from the project's original `pre-birth`, `birth`, and `post-birth` SVGs.
* `src/components/icons/BotanicalAccent.astro` & `SectionWave.astro` — Custom inline SVG botanical accents and organic section dividers.

## Journey Chapter Editorial Visuals
* `src/assets/images/chapter-prenatal.jpg` — Custom editorial visual for Chapter I (Prenatal Preparation).
* `src/assets/images/chapter-labor.jpg` — Custom editorial visual for Chapter II (Continuous Labor Support).
* `src/assets/images/chapter-postpartum.jpg` — Custom editorial visual for Chapter III (Fourth-Trimester Postpartum Care).

> Any chapter visual can be replaced 1-for-1 with real client or stock photography by swapping the file in `src/assets/images/` (Astro's Sharp pipeline will regenerate optimized `AVIF`/`WebP` variants automatically on the next build).

## Typography
* **Lora Variable** — Self-hosted via `@fontsource-variable/lora` (SIL Open Font License 1.1).
* **Plus Jakarta Sans Variable** — Self-hosted via `@fontsource-variable/plus-jakarta-sans` (SIL Open Font License 1.1).
