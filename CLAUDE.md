# CLAUDE.md — project conventions

Fatima Nasser's portfolio. Follow these rules for every change. (See `README.md` for setup/deploy and `AGENTS.md` for the Next.js docs notice.)

## Stack

Next.js 16 (App Router, Turbopack) · React 19 + React Compiler · TypeScript strict · Tailwind CSS v4 · next-intl (locales `en`/`ar`, English at `/` and Arabic at `/ar` (prefix `as-needed`), RTL for `ar`) · Zustand · lucide-react · zod/mini · Supabase (server only).

**Before using any Next.js API, check `node_modules/next/dist/docs/`.** This version differs from older training data — e.g. `src/proxy.ts` instead of `middleware.ts`, and `next/root-params` (used in `src/i18n/request.ts`). Run `pnpm install` first if `node_modules` is missing.

## Structure

- **`src/app` is routing ONLY** (layouts, pages, route handlers). No logic there; `[locale]/page.tsx` only composes features.
- **Every section is a self-contained feature** in `src/features/<name>/`:
  - `components/` — UI, with its `*.module.css` next to it
  - `hooks/` — UI logic/state
  - `services/` — browser → our API calls (`*.api.ts`, via `lib/api-client.ts`)
  - `server/` — `*.service.ts` + `*.repository.ts`, both start with `import "server-only"`, plus a server `index.ts`
  - `schemas/` — zod/mini schemas (the same schema validates in the browser and on the server)
  - `data/`, `utils/` — constants and helpers
  - `i18n/en.json` + `i18n/ar.json`
  - `index.ts` — **the only public entry** of the feature. Nothing outside a feature imports its internals. Keep it client-safe; server code is exported from `server/index.ts` and imported only by route handlers.
  - Not every feature needs every folder — create only what it uses. `src/features/guestbook` is the complete reference.
- **Features never import from each other.** Cross-feature communication goes through `src/shared/stores/ui-store.ts` (Zustand), e.g. a Hero button opening the CV viewer.
- **Shared code:**
  - `src/shared` — `components`, `hooks`, `stores`, `sound`, `utils`, `i18n` (common strings)
  - `src/lib` — generic helpers; `src/lib/server` is server-only (`env`, `http`, `supabase`, `visitor`)
  - `src/config` — `site.ts` (personal info/links) and `fonts.ts`
  - `src/styles` — `tokens.css`, `components.css`, `motion.css`, `globals.css`
- **Project pages:** every slug in `src/features/work/data/slugs.ts` gets a static page (`/work/<slug>`, `/ar/work/<slug>`) and a sitemap entry. The page and the overlay opened from the home page render the same `CaseStudyArticle`. While the overlay is open the URL is the project's page, written with the native History API (`use-case-url.ts`): the router must keep thinking it is on the home page.
- **Translations:** a new feature's namespace must be registered in `src/i18n/messages.ts` (the `loaders` map **and** the `Messages` type). Add it to `clientNamespaces` **only** if a Client Component uses it. The English JSON is the type source of truth, so `ar.json` must mirror its keys.

## Backend

`route.ts` stays thin → feature **service** (validation with zod/mini, rate limits) → **repository** (the only file touching Supabase).

```
browser → services/*.api.ts → app/api/*/route.ts → server/*.service.ts → server/*.repository.ts → Supabase
```

- Responses are `{ data }` or `{ error: { code, message } }`, built with `ok()` / `fail()` / `readJson()` from `src/lib/server/http.ts`. Schema error messages are short codes the UI translates.
- The browser never talks to Supabase directly (service-role key is server-only).
- Without Supabase env vars the repositories fall back to an in-memory store — keep that fallback in every repository.
- IPs are never stored; only the anonymous hash from `visitorHash()`.

## Styling & animation

- **Server Components by default;** `"use client"` only for interactive islands. Heavy overlays load on demand with `next/dynamic` (see `*-root.tsx` files).
- Feature styles live in `*.module.css` next to the component.
  **IMPORTANT: CSS Module keyframe names are scoped.** A module must define every `@keyframes` it uses — the global keyframes in `motion.css` are not visible to modules.
- **Only animate `transform` and `opacity`** (GPU). Never animate `filter: blur`, `box-shadow`, `background-position` or `mask` on loops; use pseudo-elements + `transform` instead. Glows use `radial-gradient`, not `filter: blur`.
- **Scroll effects use CSS scroll-driven animations:** `.up`, `.up-item` (with `--i` for stagger), `view()` or named timelines. `ClientEffects` provides an IntersectionObserver fallback. `.up-item` uses `translate`/`scale` so hover transforms keep working — do the same for anything that also has a hover `transform`.
- **Pointer effects write CSS variables via `usePointerVars`** (no React re-render).
- Respect `prefers-reduced-motion` (note: scroll-driven animations ignore the global duration override, so disable them explicitly in the module). Keep the `(hover: none)` behaviour for phones. **Mobile must keep the same features as desktop.**
- **Design tokens are CSS variables** on `:root` / `[data-theme="light"]` (`tokens.css`). Use them; Tailwind maps them (`text-muted`, `bg-tile`, `border-line`, `text-accent-ink`, …). Don't hard-code colors that a token covers.
- Theme and language switches run through `runViewTransition` (`shared/utils/view-transition.ts`; the theme circle is started in that helper, the language fade keyframes live in `globals.css`); don't add per-element color transitions that would fight it.
- **Switches (theme / language) and view transitions:** never `await` anything that depends on `requestAnimationFrame` inside a `startViewTransition` callback — rendering (and rAF) is paused until the callback resolves, so it hangs for ~4s. Use `waitForAttribute` (MutationObserver + timer) from `view-transition.ts`. React clears unknown attributes on `<html>` when the locale layout re-mounts, so state kept there (`data-theme`, `data-intro`, `data-switched`) is restored by `RootState`; don't hard-code such attributes on `<html>` in the layout.
- **Looping animations** are paused by `ClientEffects` while their section is off-screen or the tab is hidden (every `main > section` plus any `[data-loop-zone]`). Only time-based loops are paused — never pause scroll-driven animations. Don't keep `will-change` permanently, and cache layout reads (see `usePointerVars`) instead of calling `getBoundingClientRect()` on every pointer move.
- **Keep first-load JavaScript small:** load libraries that are only needed after an interaction (e.g. zod for the guestbook form) with `import()` inside the handler, and keep plain constants out of schema files so client components don't pull zod in.

## Copy

- Arabic text must be natural Modern Standard Arabic, not a literal translation.
- Fatima is presented as a **frontend developer only**.
- Personal info and links live in `src/config/site.ts` — don't scatter them.

## Quality gate

After every change run `pnpm lint`, `pnpm typecheck` and `pnpm build`, and fix **all** errors and warnings before finishing. Format with `pnpm format` (Prettier, width 120, Tailwind class sorting).
