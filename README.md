# Momentum Birth & Rebirth

Static website for **Momentum Birth & Rebirth** — Tiffany's doula and perinatal bodywork practice serving families in Amsterdam, Almere, and the Amsterdam metropolitan area.

Built with [Astro](https://astro.build) (`output: "static"`), semantic HTML, modern CSS, self-hosted variable fonts, and zero client-side JavaScript in v1.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server (`localhost:4321`) |
| `npm run build` | Build static site to `./dist/` |
| `npm run preview` | Preview the built static site locally |
| `npm run check` | Run Astro & TypeScript diagnostics |
| `npm run lint` | Run ESLint (TypeScript + Astro) |
| `npm run test:e2e` | Run Playwright zero-JS & WCAG 2.2 AA Axe tests |
| `npm run test:lh` | Run Lighthouse CI audit against `./dist/` |

> **First-time browser setup (Linux/WSL):** Run `npx playwright install chromium` and `sudo npx playwright install-deps chromium` once to enable headless Chromium for Playwright and Lighthouse CI.

## Project Plan

Implementation phases and future iterations (Dutch localization, warm dark mode, progressive booking) are tracked in [`PLAN.org`](./PLAN.org).
