# Playwright POM boilerplate

TypeScript [Playwright](https://playwright.dev/) starter with **Page Object Model** (fixtures per page), **data providers**, **shared constants**, and **Cursor rules** aligned with team conventions.

This layout is inspired by [SlavinaP23/pw-framework](https://github.com/SlavinaP23/pw-framework) (projects, reporters, Prettier), but uses **explicit POM fixtures** instead of a `PageManager` facade.

## Layout

| Path | Purpose |
|------|---------|
| `src/ui/pages/*.page.ts` | Page objects: locators first, then methods; assertions live here |
| `src/ui/fixtures.ts` | Custom `test` / `expect` — register page object fixtures |
| `src/ui/data-providers/*.ts` | Test data factories (import strings from `@utils/constants`) |
| `src/utils/constants.ts` | All shared literals and config fragments |
| `src/tests/**/*.spec.ts` | Specs orchestrate flows only — no raw locators or `expect` on locators |

## Quick start

```bash
npm install
npx playwright install
cp .env.example .env   # optional: override BASE_URL
npm test
```

Default `BASE_URL` is `https://playwright.dev` (stable public smoke target).

## Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Headed browser |
| `npm run test:sanity` | Tests tagged `@sanity` |
| `npm run format` | Prettier write |
| `npm run typecheck` | `tsc --noEmit` |

## Publish to GitHub

1. Create an **empty** repository under your account (for example `playwright-pom-boilerplate`).
2. From this folder:

```bash
git init
git add .
git commit -m "Initial commit: Playwright POM boilerplate"
git branch -M main
git remote add origin https://github.com/georgikazandzhiev-code/<YOUR-REPO>.git
git push -u origin main
```

Replace `<YOUR-REPO>` with the repository name you created.

## Cursor

Project rules live in `.cursor/rules/` (mirrors your global POM / style conventions for this repo).
