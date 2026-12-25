# Fatima Nasser — Portfolio

The personal website of Fatima Nasser, a frontend developer based in Baghdad. It is a bilingual (English / Arabic) site built with Next.js, React and TypeScript, with a small backend on Supabase.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

**Live site:** [fatima-nasser.vercel.app](https://fatima-nasser.vercel.app) · **Arabic:** [fatima-nasser.vercel.app/ar](https://fatima-nasser.vercel.app/ar)

[![Preview of the portfolio](public/og/en.jpg)](https://fatima-nasser.vercel.app)

## Contents

- [Features](#features)
- [Featured projects](#featured-projects)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Backend](#backend)
- [Environment variables](#environment-variables)
- [Deployment](#deployment)
- [Analytics](#analytics)
- [Performance](#performance)
- [Editing content](#editing-content)
- [Contact](#contact)

## Features

- **English and Arabic**, with full right-to-left support. English is served at `/` and Arabic at `/ar`.
- **Dark and light themes** with animated transitions.
- **A page for every project**, with its own URL, share image and sitemap entry in both languages.
- **A public guestbook** with server-side validation and rate limiting.
- **A built-in CV viewer** with a downloadable PDF.
- **Accessibility:** a skip link, keyboard-friendly dialogs and support for reduced motion.
- **SEO:** structured data, canonical links, a sitemap and per-page share images.
- **A hidden room** for curious visitors to find.

## Featured projects

| Project                                          | Description                    | Main technologies                               |
| ------------------------------------------------ | ------------------------------ | ----------------------------------------------- |
| [Innovate Iraq](https://iraq-innovate.iaict.iq/) | National innovation platform   | Next.js, TypeScript, TanStack Query, Zustand    |
| [ICTJ](https://journal.iaict.iq/)                | Peer-reviewed journal platform | Next.js, TypeScript, Radix UI, TipTap           |
| [AssessIQ](https://skills-system.iaict.iq/)      | Skills assessment platform     | React, TanStack Start, TanStack Query, Zustand  |
| HR ERP System (internal)                         | HR and ERP management platform | React, TanStack Router, TanStack Query, Zustand |
| Accounting System (internal)                     | Accounting module of an ERP    | React, TanStack Router, TanStack Query, Zustand |
| [LOOM](https://loomme.io)                        | Company website                | Next.js, TypeScript, Tailwind CSS, Zustand      |

The case studies are on the [live site](https://fatima-nasser.vercel.app).

## Tech stack

| Area                 | Tools                                                |
| -------------------- | ---------------------------------------------------- |
| Framework            | Next.js 16 (App Router, Turbopack), React 19         |
| Language             | TypeScript (strict mode)                             |
| Styling              | Tailwind CSS v4, CSS Modules, CSS custom properties  |
| Internationalization | next-intl                                            |
| State                | Zustand                                              |
| Validation           | Zod                                                  |
| Database             | Supabase (PostgreSQL), accessed only from the server |
| Analytics            | Umami Cloud                                          |
| Hosting              | Vercel                                               |
| Code quality         | ESLint, Prettier, React Compiler                     |

## Getting started

**Requirements:** Node.js 20.9 or later, and [pnpm](https://pnpm.io) 10.

```bash
git clone https://github.com/fatimanass1/My-Portfolio.git
cd My-Portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

All environment variables are optional for local development. Without Supabase credentials, the API uses a temporary in-memory store.

### Scripts

| Command          | Description                                       |
| ---------------- | ------------------------------------------------- |
| `pnpm dev`       | Start the development server                      |
| `pnpm build`     | Create a production build                         |
| `pnpm start`     | Serve the production build                        |
| `pnpm lint`      | Run ESLint                                        |
| `pnpm typecheck` | Generate route types and run the TypeScript check |
| `pnpm check`     | Run `lint` and `typecheck`                        |
| `pnpm format`    | Format the code with Prettier                     |

## Project structure

The code is organized by feature. `src/app` handles routing only, and each section of the site is a self-contained module with its own components, logic and translations.

```text
src/
├─ app/            Routes, layouts and API route handlers
│  ├─ [locale]/    Pages for English (/) and Arabic (/ar)
│  └─ api/         Guestbook and explorers endpoints
├─ features/       One folder per section of the site
├─ shared/         Components, hooks, stores and strings used by several features
├─ i18n/           next-intl setup and the translation registry
├─ lib/            Generic helpers (lib/server is server-only)
├─ config/         Site details, links and fonts
├─ styles/         Design tokens, shared styles and motion
└─ proxy.ts        Locale routing and redirects
```

A feature contains only the folders it needs. `src/features/guestbook` uses all of them:

```text
guestbook/
├─ components/     UI and its CSS Module
├─ hooks/          UI logic and state
├─ services/       Browser calls to the API
├─ server/         Business rules (service) and data access (repository)
├─ schemas/        Zod schemas shared by the browser and the server
├─ data/ utils/    Constants and helpers
├─ i18n/           en.json and ar.json
└─ index.ts        The public entry point of the feature
```

**Conventions**

- Features never import from each other. They communicate through `src/shared/stores/ui-store.ts`.
- Code outside a feature imports only from its `index.ts` (or `server/index.ts` in route handlers).
- Each new translation namespace is registered in `src/i18n/messages.ts`. The English files define the types, so TypeScript reports unknown translation keys.

The full set of conventions is in [CLAUDE.md](CLAUDE.md).

## Backend

The guestbook and the hidden room store data in Supabase. Each request passes through separate layers:

```text
Browser → services/*.api.ts → app/api/*/route.ts → server/*.service.ts → server/*.repository.ts → Supabase
```

| Layer      | Responsibility                                       |
| ---------- | ---------------------------------------------------- |
| Route      | Handles HTTP and contains no business logic          |
| Service    | Validates input and applies rate limits              |
| Repository | Reads and writes data; the only layer using Supabase |

**Security and privacy**

- The browser never connects to the database. The service-role key stays on the server.
- Row Level Security is enabled on every table with no public policies.
- IP addresses are never stored. Only a salted hash is kept, to limit spam.
- The guestbook accepts up to three notes per visitor every ten minutes.

Responses have the shape `{ data }` or `{ error: { code, message } }`.

### Setting up Supabase

1. Create a project on [supabase.com](https://supabase.com).
2. Open the **SQL Editor**, paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and run it. The script is safe to run again after an update.
3. In **Project Settings → API**, copy the project URL and the `service_role` key into `.env.local`.

To hide a guestbook note, set its `is_visible` column to `false` in the Table Editor.

## Environment variables

[`.env.example`](.env.example) is a documented template. Never commit real values.

| Variable                       | Exposure | Purpose                                                                   |
| ------------------------------ | -------- | ------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Public   | Production URL without a trailing slash; used for canonical links and SEO |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Public   | Umami website ID; leave empty to disable analytics                        |
| `SUPABASE_URL`                 | Server   | Supabase project URL                                                      |
| `SUPABASE_SERVICE_ROLE_KEY`    | Secret   | Full database access                                                      |
| `IP_HASH_SALT`                 | Secret   | Long random string used to hash visitor IP addresses                      |

## Deployment

The site is hosted on Vercel, which detects Next.js automatically, so no extra build configuration is needed.

- A push to `main` deploys to production.
- Any other branch or pull request gets its own preview URL. Previews are not indexed by search engines and do not send analytics.

Add the environment variables in **Project → Settings → Environment Variables**, mark the secret ones as **Sensitive**, and redeploy after changing them. Set the Supabase variables for the **Production** environment only, so that previews use the in-memory store instead of the live database.

## Analytics

The site uses [Umami Cloud](https://umami.is), which is anonymous and works without cookies. It runs only on the production site, loads after the rest of the page and respects the browser's Do Not Track setting. Custom events never include personal data.

To exclude your own visits, open the site once with `?notrack` in each browser you use. To count them again, use `?notrack=off`.

## Performance

- Pages are statically generated, and most components are Server Components.
- The case-study overlay, CV viewer and hidden room load only when opened.
- Scroll effects use CSS scroll-driven animations, with a lightweight fallback for older browsers.
- Animations pause when their section is off-screen.
- Images are served as AVIF or WebP at the right size for each screen.
- Fonts are self-hosted, and Arabic fonts load only when Arabic text is displayed.

## Editing content

| To change                         | Edit                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| Contact details, links, site URL  | `src/config/site.ts`                                                                     |
| Project data and images           | `src/features/work/data/projects.ts`                                                     |
| Project text                      | `src/features/work/i18n/*.json`                                                          |
| Project share images (1200×630)   | `src/features/work/assets/share/` and `src/features/work/data/share-images.ts`           |
| Statistics                        | `src/features/highlights/data/stats.ts`                                                  |
| Home page share images (1200×630) | `public/og/en.jpg` and `public/og/ar.jpg`                                                |
| CV                                | `public/cv/Fatima-Nasser-CV.pdf` and the page images in `src/features/cv-viewer/assets/` |

To add a project, add its slug to `src/features/work/data/slugs.ts`, then add its data, text and share images. Its pages and sitemap entries are created automatically.

## Contact

- **Website:** [fatima-nasser.vercel.app](https://fatima-nasser.vercel.app)
- **LinkedIn:** [in/fatimanasser1](https://www.linkedin.com/in/fatimanasser1/)
- **GitHub:** [@fatimanass1](https://github.com/fatimanass1)
