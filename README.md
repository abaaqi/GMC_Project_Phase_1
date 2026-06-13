<div align="center">

# 🌱 MahaFarm

### An AI-empowered automated farm management platform

Turn soil, water, and weather into decisions — automatically.
Built for the way Maharashtra farms.

`React` · `Vite` · `React Router` · `Recharts` · `MERN-ready`

</div>

---

## Overview

**MahaFarm** is a full-stack precision-agriculture platform that helps farmers monitor
their fields, automate irrigation, detect crop disease with computer vision, sell produce
directly to buyers, and ask an AI assistant for guidance — all from one dashboard.

This repository is built as a **portfolio project in three phases**. You are currently
looking at the codebase with **Phase 1 (Frontend) complete**.

| Phase | Scope | Status |
|------:|-------|:------:|
| **Phase 1** | **Frontend** — React UI components, navigation, interaction, design system | ✅ **Done** |
| **Phase 2** | **Backend** — Express routes, controllers, Mongo models, CRUD, auth & sessions | 🔜 Planned |
| **Phase 3** | **Deployment** — env config, CI, and cloud hosting | 🔜 Planned |

---

## ✨ Phase 1 — what's included

A complete, responsive, multi-page React front end with a custom design system.

### Marketing site
- **Landing page** with an animated "living dashboard" hero, feature grid, how-it-works
  loop, impact figures, pricing tiers, and a call-to-action band.

### The app (dashboard shell)
- **Overview** — KPI cards, 24-hour soil-moisture area chart, water-savings bar chart,
  live sensor tiles, alerts feed, automation schedule, and fields needing attention.
- **Crop monitoring** — filterable/searchable field cards with health rings, growth-stage
  and moisture progress, and per-field recommended actions.
- **Disease scan** — drag-and-drop leaf upload with a simulated vision-AI flow that returns
  a diagnosis, confidence, severity, and treatment plan.
- **Weather** — current conditions, a 7-day forecast, and crop-tuned advisories.
- **Marketplace** — produce listings with category filters, live price trends, and an
  in-memory cart.
- **Assistant** — a chat interface with suggestion chips and contextual sample replies.

### Auth & system
- **Login** and **Register** screens with a branded split layout.
- A custom **404** page.

### Design system
- Token-driven CSS (color, type, spacing, radius, shadow) in `src/index.css`.
- Reusable components: stat cards, sensor cards, progress rings/bars, badges, buttons.
- **Signature element:** an animated chartreuse **PulseLine** — the farm's "vital sign."
- Fully responsive, keyboard-focus styles, and `prefers-reduced-motion` support.

---

## 🎨 Design language

| Token | Value | Role |
|-------|-------|------|
| Soil greens | `#0A1610` → `#244B34` | App surfaces & ink |
| Leaf greens | `#1B5E3F` → `#4DAE7C` | Brand |
| Sprout (signature) | `#C8F24B` | "Live data" / AI accent |
| Harvest amber | `#ECA72C` | Warnings, sun, highlights |
| Paper | `#F6F3EA` | Marketing surfaces |

**Type:** Sora (display) · Inter (body) · JetBrains Mono (data).

---

## 🧱 Tech stack

- **React 18** with hooks
- **Vite** for fast dev/build
- **React Router 6** for navigation
- **Recharts** for data visualization
- **lucide-react** for icons
- **Plain CSS** with custom properties (no UI framework — every pixel is intentional)

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

> Requires Node.js 18+.

---

## 📁 Project structure

```
mahafarm/
├── index.html               # Vite entry + font loading
├── package.json
├── vite.config.js
├── .env.example             # Forward-looking config for Phase 2/3
├── public/
│   └── leaf.svg             # Favicon
└── src/
    ├── main.jsx             # App bootstrap + Router
    ├── App.jsx              # Route map
    ├── index.css            # Design tokens + global styles
    ├── data/
    │   └── mockData.js      # All mock data (shaped to match the future API)
    ├── components/
    │   ├── icons.jsx        # Central icon map
    │   ├── PulseLine.jsx    # Signature animated component
    │   ├── ui.jsx           # Logo, StatCard, SensorCard, rings, bars
    │   ├── Navbar.jsx       # Marketing nav
    │   ├── Footer.jsx       # Marketing footer
    │   ├── Sidebar.jsx      # Dashboard sidebar
    │   ├── DashboardLayout.jsx  # App shell (sidebar + topbar + outlet)
    │   └── ScrollToTop.jsx
    └── pages/
        ├── Landing.jsx
        ├── Dashboard.jsx
        ├── CropMonitoring.jsx
        ├── DiseaseDetection.jsx
        ├── Marketplace.jsx
        ├── Assistant.jsx
        ├── Weather.jsx
        ├── Login.jsx
        ├── Register.jsx
        └── NotFound.jsx
```

---

## 🔭 Roadmap

### Phase 2 — Backend
- Express API with REST routes for fields, sensors, alerts, products, and scans
- MongoDB models (Mongoose) mirroring the shapes in `src/data/mockData.js`
- JWT authentication + session management
- Replace mock data and the simulated scan/assistant with live endpoints

### Phase 3 — Deployment
- Environment variables via `.env` (see `.env.example`)
- Production build + static hosting for the client
- API hosting, managed MongoDB, and CI/CD

---

## 📝 Notes

- All data in Phase 1 is **mocked locally** and intentionally shaped like a REST payload, so
  swapping in the Phase 2 API is a drop-in change.
- State is kept **in-memory** (React state) — no browser storage — so the app runs anywhere.
- The disease scan and assistant are **front-end simulations** in Phase 1; the UI is ready
  for real model endpoints in Phase 2.

---

<div align="center">

**MahaFarm** — Cultivated in Maharashtra. 🌾

</div>
