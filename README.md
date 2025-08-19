# nostr-ings

[![Pages Deploy](https://github.com/mattcrooks/nostr-ings/actions/workflows/pages.yml/badge.svg)](https://github.com/mattcrooks/nostr-ings/actions/workflows/pages.yml)

Random experiments with Nostr. Nothing production‑ready here — just “nostr-ing” things together to explore relays, events, identities, UX ideas and perf trade‑offs in a modern React + TypeScript + Vite stack.

> Expect sharp edges, rapid churn, and occasionally broken builds. Feedback / PRs welcome, but stability is not a goal (yet).

## What this repo is (today)

Exploratory playground for:

- Trying out component patterns (Radix UI + shadcn style components already included)
- Playing with form validation (React Hook Form + Zod)
- Theming / dark mode toggles
- Build & tooling pipeline: ESLint (flat config), Prettier, import ordering, type checking, GitHub Pages deploy, Lighthouse smoke checks
- Potential future: Nostr relay querying, event publishing helpers, profile caching, signature ergonomics

## Stack

- React 19 + SWC plugin (fast refresh)
- TypeScript (strict)
- Vite 7
- Tailwind CSS 4
- Radix UI primitives & custom UI components
- ESLint + Prettier + import plugin + Husky + lint-staged
- GitHub Actions (CI + Pages deploy) with Lighthouse CI (non‑blocking) and SPA 404 fallback

## Running locally

```bash
npm install
npm run dev
```

Open the printed local URL. (Root‑relative asset paths adapt automatically in production via dynamic `base` in `vite.config.ts`.)

## Scripts

- `dev` – local dev server
- `build` – type check (project refs) + production bundle
- `typecheck` – TS without emit
- `lint` / `lint:fix` – ESLint rules (includes import ordering)
- `format` / `format:check` – Prettier

## Deployment

Push to `main` (or `master`) triggers the Pages workflow:

1. Install deps (cached)
2. Lint, type check, Prettier check
3. Build (dynamic base path)
4. Copy `index.html` to `404.html` for SPA routing
5. Lighthouse CI (warn only)
6. Deploy artifact to GitHub Pages

## 404 Fallback

`404.html` mirrors `index.html` so client‑side routing keeps working on direct deep links when served from Pages.

## Lighthouse Assertions (soft)

Configured in `lighthouserc.json` with warning thresholds (performance ≥ 0.8, others ≥ 0.9). Failures don’t block deploy yet.

## Roadmap (rough ideas)

- Nostr relay connection layer & simple event feed
- Basic publish (notes), profile lookup & cache
- Offline / optimistic UI experiments
- Lightweight state sync vs local persistence

## Contributing / Using Anything Here

Treat code as reference snippets. If something looks useful, copy it; APIs will move around. Issues / PRs welcome but may be parked if they conflict with rapid experimentation.

## License

MIT — use at your own risk.
