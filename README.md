# Haris Genjac — Portfolio

Live: https://harisgenjac.vercel.app

![E2E tests](https://github.com/harisgenjac/portfolio/actions/workflows/tests.yml/badge.svg)

Personal portfolio of Haris Genjac — junior full-stack developer with 3+ years in QA automation.

**Stack:** React · TypeScript · Vite · Tailwind CSS · Playwright · GitHub Actions · Vercel

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # output in dist/
npm run preview    # serve the build on http://localhost:4173
```

## Tests

End-to-end tests run on desktop and mobile (Pixel 7) viewports with Playwright:

- header links scroll to each section and highlight the active one
- back-to-top button appears near the end of the page
- CV download, contact and project links
- no horizontal scrolling on mobile

```bash
npx playwright install chromium   # first time only
npm test
```

Tests run automatically on every push and pull request via GitHub Actions (`.github/workflows/tests.yml`).

## Editing content

All text and links live in [`src/content.ts`](src/content.ts). Images and the CV are in `public/`.

## Project structure

```
src/
  content.ts             all text and links
  App.tsx                page layout
  hooks/useScrollSpy.ts  active section in the header
  components/
    Header.tsx
    Hero.tsx             headline + "Hi, I'm"
    Sections.tsx         strengths, projects, experience, education, skills, focus, contact
    icons.tsx
tests/
  portfolio.spec.ts      Playwright E2E tests
```
