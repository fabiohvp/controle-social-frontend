# Controle Social — Frontend

[🇧🇷 Português](README.md) | 🇺🇸 English

**App:** https://controle-social-frontend.vercel.app/

## My goal

Recreate the **Painel de Controle** (Control Panel) of the Court of Accounts of the State of Espírito Santo, Brazil (TCE-ES) using Next.js, keeping the same content and business rules as the original site ([paineldecontrole.tcees.tc.br](https://paineldecontrole.tcees.tc.br)).

## Purpose of the panel

The Painel de Controle consolidates data that public bodies submit through the CidadES platform, plus data from other sources (IBGE, INEP, PNUD, TSE).

Its purpose is to bring transparency to public management in Espírito Santo and support **social control** (citizen oversight). Anyone can check, year by year, how the State and its 78 municipalities collect revenue, spend money and meet legal limits. Main areas:

- **Municipality and State** — overview, fiscal management (Fiscal Responsibility Law, debt, health, education, FUNDEB), budget management and public pension funds (RPPS).
- **Budget execution** — revenue, expenses and reports.
- **Payroll** — employment records, earnings/deductions, leaves, hires and terminations.
- **Thematic areas** — health, education, social assistance, sanitation, public procurement, parliamentary amendments and more.
- **Audits, rankings and consolidated indicators** — IEGM, IEGE, comparisons between municipalities.
- **Accountability and reporting obligations** — data submissions and monitoring of rulings.
- **Bulletins, public works, projections and "Mayor for a day"**.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 3, `clsx`, `tailwind-merge` |
| Charts | Apache ECharts 6 |
| Client state | Jotai + React Context |
| Maps | Google Maps (geocoding through an API route) |
| UI | `react-icons`, `react-tooltip`, `react-responsive-carousel` |
| Tests | Vitest |
| Code quality | ESLint (`eslint-config-next`) + Prettier |
| Deploy | Vercel |

Data comes from the TCE-ES Painel de Controle API.

## Patterns and conventions

### Architecture

- **App Router with Server Components by default.** Data is fetched on the server; interactive components are marked with `"use client"`.
- **Kebab-case routes** in Portuguese (`/municipio/[ano]/[municipio]/gestao-fiscal/...`). Legacy URLs are redirected in `next.config.js`.
- **Per-section page registry (`routes.ts`).** Each section declares every page of the official site. The `implementado` flag controls whether the item shows in the sidebar and breadcrumbs. See [docs/ARQUITETURA-MUNICIPIO-ESTADO.md](docs/ARQUITETURA-MUNICIPIO-ESTADO.md) (Portuguese).
- **Section layouts** render `DashboardLayout`, sidebar and breadcrumb. A page returns only its content.
- **Private `_components/` folders** hold components used by a single route.
- **Safe fetch** with `fetchJson` (`src/shared/api.ts`): uses React `cache` and returns `null` on error, 204 or invalid JSON, so SSR does not break.

## Structure

```
src/
├── app/          routes (App Router) and API routes (src/app/api)
├── components/   global components (charts, sidebar, breadcrumb, layout…)
├── shared/       utilities, API access, global state, page registry
├── providers/    React contexts
├── hooks/        reusable hooks
├── formatters/   number and text formatting
├── theme/        color palette (kept in sync with Tailwind)
└── types/        shared types
docs/             architecture, rankings, indicators, legacy comparison
scripts/          value validation and legacy-site comparison
```

## Getting started

Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Create a `.env.local` with `API_PROTOCOL`, `API_URL`, `API_VERSION`, `API_GOOGLE_MAPS_KEY`, `VERCEL_PROTOCOL` and `VERCEL_URL`.

| Script | Description |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` / `npm start` | production build and server |
| `npm run lint` | ESLint |
| `npm test` | Vitest tests |
| `npm run analyze` | bundle size analysis |
| `npm run validate:values` | checks values and legal limits against the TCE-ES API (Python) |

## Libraries used

- [Next.js](https://nextjs.org/) — React framework (App Router, SSR, API routes)
- [React](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — static typing
- [Apache ECharts](https://echarts.apache.org/) — charts
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Jotai](https://jotai.org/) — client state
- [React Icons](https://react-icons.github.io/react-icons/) — icons
- [React Tooltip](https://react-tooltip.com/) — tooltips
- [Vitest](https://vitest.dev/) — tests
