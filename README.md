# GOD Skincare & Pharmacy

A full-stack website for **GOD Skincare & Pharmacy** — the first dedicated skincare pharmacy in Madhesh Pradesh, Nepal — with branches in **Janakpur** (flagship), **Bardibas** and **Kathmandu**.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Node.js route handlers**, **SQLite (better-sqlite3)** and **Zod**.

---

## What's inside

### Storefront pages

| Route | What it is |
| --- | --- |
| `/` | Home — parallax hero, brand marquee, category grid, featured products with tabs, "The pharmacy difference" parallax section, branch preview, services, consultation booking, testimonials, journal preview, FAQ |
| `/shop` | Product catalogue with live search, category pills, brand chips, sorting and "show more" pagination (URL-synced) |
| `/shop/[slug]` | Product detail — gallery image, price/discount, skin concern, key ingredients, how to use, availability per branch, quantity stepper, related products |
| `/brands` | Brand stories for Minimalist, The Derma Co., Cetaphil, Pilgrim and Fix Derma, each with its product range |
| `/branches` | All three branches with parallax photos, hours, contact details and embedded maps |
| `/about` | Story, values, team and the pharmacist-led approach |
| `/journal` | Three full skincare guides (routine, sunscreen in Nepal, actives decoded) |
| `/contact` | Branch contact cards, contact form and FAQ |
| `/admin` | Key-protected dashboard: counts + recent consultations, order requests and messages |

### Working features

- **Shopping bag** — slide-over drawer with quantity steppers, `localStorage` persistence, pickup/delivery choice and branch selection. Submits an **order request** (no online payment); the pharmacy confirms by phone.
- **Free consultation booking** — concern, branch, preferred date/time; returns a reference like `GOD-CON-4F2A9C`.
- **Contact form** and **newsletter signup** (duplicate-safe).
- **Admin dashboard** — unlocks with `ADMIN_API_KEY`, reads `/api/admin/summary` via an `x-admin-key` header.
- **SEO** — per-page metadata, Open Graph/Twitter, JSON-LD (`Organization` + three `Pharmacy` entries), `sitemap.xml`, `robots.txt`, web manifest and SVG favicon.

### API (all JSON, wrapped in a typed error handler)

| Method | Endpoint | Notes |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness probe |
| `GET` | `/api/ready` | Readiness probe — checks the database (200/503) |
| `GET` | `/api/products` | Filters: `q`, `category`, `brand`, `featured`, `bestseller`, `sort`, `limit`, `offset` |
| `GET` | `/api/products/[slug]` | Product detail + related products |
| `GET` | `/api/brands` | Brands with their products |
| `GET` | `/api/branches` | All branches |
| `POST` | `/api/consultations` | Booking (rate limit 8/min) |
| `POST` | `/api/orders` | Order request (rate limit 8/min) |
| `POST` | `/api/contact` | Contact message (rate limit 6/min) |
| `POST` | `/api/newsletter` | Subscribe (rate limit 8/min) |
| `GET` | `/api/admin/summary` | Admin dashboard data (`x-admin-key`, rate limit 60/min) |

Successful responses use `{ "data": ... }`; errors use `{ "error": { "code", "message", "details?", "requestId" } }`.

---

## Quick start

Requirements: **Node.js 20.9+** (tested on Node 22).

```bash
cd god-skincare-pharmacy
npm install

# 1. Configure environment
cp .env.example .env.local      # then edit values (see below)

# 2. Run in development
npm run dev                     # http://localhost:3000

# or a production build
npm run build
npm run start
```

The SQLite database is created automatically on first request at `data/god-pharmacy.db`: it migrates the schema and seeds **3 branches, 5 brands, 5 categories and 18 products**.

### Environment variables (`.env.local`)

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Public URL, used in metadata, sitemap and JSON-LD (e.g. `https://godskincare.com.np`) |
| `ADMIN_API_KEY` | in production | Admin dashboard key, min 8 characters. Dev falls back to `god-admin-dev` |
| `DATABASE_PATH` | no | SQLite file path. Defaults to `./data/god-pharmacy.db` |

### Troubleshooting

- **`npm install` fails on `better-sqlite3` with `Could not find any Python installation`** — npm 10 tries to compile it from source even though the package ships prebuilt binaries. Run `npm install --ignore-scripts` (or `npm ci --ignore-scripts`). Nothing in the dependency tree needs an install script.
- **`EADDRINUSE` (port 3000 already in use)** — run `npm run start -- -p 3001`.
- **`npm run db:reset` says the database is locked** — stop the running server first.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm run start` | Production build / server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (flat config, `eslint-config-next`) |
| `npm run db:reset` | Deletes the SQLite files so the next run re-seeds from scratch (stop the server first) |
| `npm run images:optimize` | Converts any source PNGs in `public/images` to sized WebP using `sharp` |

### Admin dashboard

Open `/admin` and enter the value of `ADMIN_API_KEY` (in local development with no env file: `god-admin-dev`). The key is kept in `sessionStorage` and sent as the `x-admin-key` header; the API compares it in constant time.

---

## Project structure

```
god-skincare-pharmacy/
├─ data/                          SQLite database (git-ignored, auto-created)
├─ public/images/                 11 AI-generated WebP photos
├─ scripts/
│  ├─ optimize-images.mjs         sharp PNG → WebP pipeline
│  └─ reset-db.mjs
└─ src/
   ├─ app/
   │  ├─ (pages)                  home, shop, product, brands, branches, about, journal, contact, admin
   │  ├─ api/                     route handlers (controllers)
   │  ├─ layout.tsx, globals.css  fonts, metadata, JSON-LD, Tailwind v4 theme + component classes
   │  ├─ error.tsx, not-found.tsx, robots.ts, sitemap.ts, manifest.ts, icon.svg
   ├─ components/
   │  ├─ home/                    hero, marquee, categories, featured, difference, branches, services, consultation, testimonials, journal, FAQ
   │  ├─ layout/                  navbar (search panel, mobile menu), footer
   │  ├─ cart/                    cart provider (context + localStorage) and drawer
   │  ├─ forms/                   consultation, contact, newsletter
   │  ├─ shop/                    product card, shop filters, add-to-cart
   │  ├─ branches/                branch card + directions/tel helpers
   │  ├─ admin/                   dashboard
   │  └─ ui/                      reveal, parallax, logo, stars, accordion, section heading
   ├─ features/                   one folder per domain: types, schema, repository, service
   │  ├─ products/ branches/ consultations/ orders/ contact/ newsletter/ admin/
   ├─ lib/                        site config, formatting, journal articles, typed API client, utils
   └─ server/
      ├─ db/                      client (singleton, WAL), migrations, seed data, seed runner
      ├─ http/handler.ts          withRoute: request ID, logging, rate limit, error mapping, JSON helpers
      ├─ config/env.ts            Zod-validated environment
      ├─ errors.ts, logger.ts, rate-limit.ts, reference.ts, validation.ts, container.ts
```

**Request flow:** route handler → `withRoute` (request ID, logging, rate limit) → Zod schema → service (business rules) → repository (SQL) → SQLite. Services are wired once in `src/server/container.ts`.

---

## Customising

- **Contact details, phones, emails, hours, addresses** — currently placeholders. Replace them in `src/server/db/seed-data.ts` (branches) and `src/lib/site.ts` (top-level phone/email/socials), then run `npm run db:reset` to re-seed.
- **Products** — edit `src/server/db/seed-data.ts`, or insert rows into the `products` table. Prices are stored as integers in NPR.
- **Design tokens** — colours, fonts, shadows, radii and animations live in the `@theme inline` block at the top of `src/app/globals.css`; reusable classes (`.btn`, `.glass`, `.field`, `.arch`, `.eyebrow`, …) are in `@layer components` in the same file.
- **Parallax** — `<Parallax speed={-26}>` from `src/components/ui/parallax.tsx` writes a `--parallax-y` variable on scroll via `requestAnimationFrame`; all motion is disabled under `prefers-reduced-motion`.
- **Images** — drop new PNGs in `public/images` following the naming prefixes (`hero-`, `store-`, `product-`, `branch-`, `pharmacist-`, `ritual-`) and run `npm run images:optimize`.

---

## Known limitations & next steps

- **Order requests, not payments.** Checkout stores a request and shows a reference; there is no payment gateway. Add eSewa/Khalti/Stripe if online payment is needed.
- **No customer accounts.** The cart lives in the browser's `localStorage`.
- **Admin dashboard is read-only** and single-key. Add per-user auth and status updates (e.g. mark a consultation as completed) for daily operations.
- **SQLite + in-memory rate limiting** suit a single Node process. For multiple instances, move to Postgres/MySQL and a shared rate-limit store (e.g. Redis).
- **Images are AI-generated** for the demo. Replace them with real photos of the branches, team and products before launch.
- **Contact details are placeholders** and must be replaced with real phone numbers, emails and addresses.
- **No test suite** is included; verification was done with `typecheck`, `lint`, a production build, API smoke tests and an end-to-end browser pass.
