# 🌾 KisanSetu — Bridging Farmers to Markets

KisanSetu (किसानसेतु, "farmer's bridge") is a farmer-first web application that connects Indian farmers directly to markets. It bundles a produce marketplace, live mandi price tracking with trend charts, hyperlocal weather advisories, government scheme discovery and an expert advisory forum into a single responsive React app.

> **Demo build** — all data is illustrative seed data persisted to `localStorage`. In production the price/weather feeds would connect to AGMARKNET / e-NAM / IMD APIs.

## ✨ Features

| Module | What it does |
| --- | --- |
| **Marketplace** | Browse/search/filter produce lots by crop, category, state & organic flag; publish your own listing via a validated form; mark sold or delete; "contact farmer" flow |
| **Mandi Prices** | Daily min/max/modal prices across major mandis, sortable & filterable, best-rate badges, 30-day trend chart per commodity (Recharts) |
| **Weather** | District-wise current conditions + 7-day forecast with farm-specific advisories (spraying, irrigation, harvest windows) |
| **Schemes** | PM-KISAN, PMFBY, KCC, e-NAM, Soil Health Card, PM-KUSUM, SMAM, PKVY, AIF — benefits, eligibility checklists and official portal links |
| **Advisory** | Ask-the-expert Q&A forum plus a directory of agronomists with ratings, languages and callback requests |
| **Accounts** | Register/sign-in (farmer or buyer role), protected dashboard with listing stats, lot management and market snapshot |

## 🛠 Tech Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org) (strict)
- [Vite 5](https://vitejs.dev) — dev server & build
- [Tailwind CSS 3](https://tailwindcss.com) — custom `brand`/`harvest` palettes
- [React Router 6](https://reactrouter.com) — client routing with protected routes
- [Recharts](https://recharts.org) — price trend charts
- [lucide-react](https://lucide.dev) — icon set
- Service layer over `localStorage` with simulated latency (no backend needed)

## 🚀 Getting Started

Prerequisites: **Node.js ≥ 18**

```bash
npm install     # install dependencies
npm run dev     # start dev server → http://localhost:5173
```

Other scripts:

```bash
npm run typecheck   # strict TypeScript project-references check
npm run build       # type-check + production build into dist/
npm run preview     # serve the production build locally
```

### Demo credentials

```
Email:    demo@kisansetu.in
Password: kisan1234
```

(Or register any new farmer/buyer account — it is stored in your browser only.)

## 🔑 Demo account

| Field | Value |
| --- | --- |
| Email | `demo@kisansetu.in` |
| Password | `kisan1234` |

The login page has a one-click **"Fill demo credentials"** button.

## 📁 Project Structure

```
kisansetu/
├── index.html                  # entry HTML (fonts, favicon, meta)
├── package.json
├── vite.config.ts
├── tsconfig.json               # project references
├── tsconfig.app.json           # src compiler options (strict)
├── tsconfig.node.json          # vite.config.ts options
├── tailwind.config.js          # brand palette, fonts, shadows, animations
├── postcss.config.js
└── src/
    ├── main.tsx                # ReactDOM bootstrap
    ├── App.tsx                 # router + layout shell
    ├── index.css               # Tailwind layers, keyframes, scrollbar
    ├── types/                  # domain interfaces (User, Listing, MandiPrice…)
    ├── data/                   # seed datasets
    │   ├── crops.ts            # 34 crops w/ categories, seasons, gradients
    │   ├── listings.ts         # 14 marketplace seed lots
    │   ├── mandiPrices.ts      # 31 mandi rows + deterministic history gen
    │   ├── schemes.ts          # 9 central schemes, fully detailed
    │   ├── weather.ts          # 39 district climate profiles + generator
    │   └── experts.ts          # expert directory + seeded Q&A
    ├── services/               # async API-style services (localStorage-backed)
    │   ├── storage.ts          # safe JSON helpers, delay, uid
    │   ├── authService.ts      # register/login/session/profile
    │   ├── listingService.ts   # CRUD for marketplace lots
    │   ├── priceService.ts     # filtering, sorting, trends, top movers
    │   ├── weatherService.ts   # report generation
    │   ├── schemeService.ts    # catalogue queries
    │   └── advisoryService.ts  # questions, answers, experts
    ├── contexts/
    │   └── AuthContext.tsx     # global auth state (login/register/logout)
    ├── components/
    │   ├── layout/             # Navbar (responsive), Footer
    │   ├── routing/            # ScrollToTop, ProtectedRoute
    │   ├── marketplace/        # CropCard, ListingForm
    │   └── ui/                 # Button, Input, Select, Textarea, Modal,
    │                           # Card, Badge, Spinner, StatCard, EmptyState,
    │                           # SectionHeading, TrendPill, CropAvatar, PriceChart
    ├── pages/
    │   ├── HomePage.tsx        # hero, features, movers strip, steps, stories, CTA
    │   ├── MarketplacePage.tsx
    │   ├── MandiPricesPage.tsx
    │   ├── WeatherPage.tsx
    │   ├── SchemesPage.tsx
    │   ├── AdvisoryPage.tsx
    │   ├── LoginPage.tsx
    │   ├── RegisterPage.tsx
    │   ├── DashboardPage.tsx   # protected
    │   └── NotFoundPage.tsx
    └── utils/
        ├── cn.ts               # class-name composer (clsx)
        └── format.ts           # INR currency, dates, time-ago, initials
```

## 🧭 Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Landing page | Public |
| `/marketplace` | Produce marketplace (`?sell=1` opens the sell form) | Public (selling requires login) |
| `/prices` | Live mandi prices + trend charts | Public |
| `/weather` | District forecast & advisories | Public |
| `/schemes` | Government scheme explorer | Public |
| `/advisory` | Expert Q&A and directory | Public |
| `/login`, `/register` | Auth screens | Public |
| `/dashboard` | Farmer/buyer dashboard | Protected |

## ⚠️ Disclaimer

Scheme details are summarised for demonstration. Always verify eligibility and apply through the official portals linked on each card. Never pay agents who claim to process applications for a fee.
