# Selinova Tech · NexusMarket

Professioneller Marktplatz zum Kaufen und Mieten von Webseiten, SaaS-Produkten, Apps und digitalen Assets.

**NexusMarket** ist eine moderne Webanwendung, die auf den ursprünglichen statischen HTML-Prototypen (in `/designs`) basiert.

## Features (MVP)

- **Mainboard** – Durchsuchbare & filterbare Übersicht aller Angebote (Verkauf + Miete)
- **Detailseiten** – Reiche Produktseiten mit Kennzahlen, Tech-Stack, Verträgen und CTA
- **Admin Panel** – Interne Verwaltung: Angebote ansehen, löschen, Typ umschalten, Mock-Statistiken
- **Vollständig responsive** und getreues Dark-Theme-Port des Original-Designs (Cyan + Purple Akzente)
- Zentrale Datenquelle in TypeScript (`src/data/listings.ts`)

## Tech Stack

- Vite + React 19 + TypeScript
- React Router v7
- Tailwind CSS (mit erweitertem NexusMarket Theme)
- Lucide Icons (ersetzt Font Awesome)
- Reine Komponenten + CSS Custom Properties (Design Tokens 1:1 aus den Prototypen)

## Schnellstart

```bash
npm install
npm run dev
```

Öffnet automatisch `http://localhost:5173`

- `/` → Mainboard mit Filtern & Suche
- `/angebot/:slug` → Detailansicht eines Angebots
- `/admin` → Admin-Dashboard (mit Tabellen, CRUD, Anfragen, Verträge)

## Projektstruktur

```
.
├── designs/                 # Original statische Prototypen (Referenz)
│   ├── mainboard.html
│   ├── admin-panel.html
│   └── mainboard-unterseite*.html
├── src/
│   ├── components/          # Navbar, ListingCard, Footer...
│   ├── data/
│   │   └── listings.ts      # 16 reale Angebote (aus Prototypen extrahiert)
│   ├── pages/
│   │   ├── Mainboard.tsx
│   │   ├── ListingDetail.tsx
│   │   └── Admin.tsx
│   ├── types/
│   └── App.tsx + main.tsx
├── index.html
├── vite.config.ts
└── tailwind.config.js
```

## Nächste Schritte (Empfehlungen)

1. **Echtes Backend** hinzufügen (z.B. Supabase / PocketBase / Node API)
2. **Auth** (Login für Verkäufer + Admin)
3. **Bilder / Screenshots** der Assets in den Cards & Details
4. **Formulare** (Kontakt, Angebot einstellen, Vertrag hochladen)
5. **Echte Filter** persistieren + URL-Sync
6. **Deployment** auf Vercel / Netlify / Azure Static Web Apps

## Original Prototypen

Die Dateien in `designs/` sind die ursprünglichen, von Hand gebauten High-Fidelity HTML-Mockups. Sie dienen als visuelle und inhaltliche Referenz.

---

**Selinova Tech** – 2026
