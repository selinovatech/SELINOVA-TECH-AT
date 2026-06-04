# Selinova Tech · NexusMarket

Professioneller Marktplatz zum Kaufen und Mieten von Webseiten, SaaS-Produkten, Apps und digitalen Assets (17+ Assets).

**Live-fähig**: React + TypeScript Marketplace + **18 souveräne Standalone-HTML-Demos** (public/demos + designs/) + vollständiges Admin-Panel (geschützt) + dynamische Verträge mit echten Preisen.

## Wichtige Features (Launch-Ready)

- React Mainboard + Detailseiten mit Filtern, Kampagne (-75% bis 01.09.2026), Premium-Domain Badges
- **Vollständige Verträge** (Angebotsblatt, Kaufvertrag, Mietvertrag, NDA, Übergabeprotokoll) — Preise **explizit mit einkalkuliert**, 50/50 Split, asset-spezifische Beschreibungen (kein MUSTER-Text), Wien-Gerichtsstand, DSGVO
- **18 interaktive Demos** (inkl. AETHER Music Studio mit MP3-Upload, Player, Playlists, Analytics + mobile Bottom-Nav)
- **Admin** (fero1160?! / selina192338) – Base64-obfuskiert in den statischen Dateien, Role-Check, Inquiries, Contract-Generation
- **Visitenkarten** (Vorder- + Rückseite 90x55mm) mit echtem Logo + QR-Code zu allen Unterseiten (PNG-Exporte liegen bei)
- QR-Selector + Konami-Code (↑↑↓↓←→←→BA) in index.html → admin-login.html
- Alle Unterseiten mit korrekten zukünftigen Sub-Domain-Titeln (shop-fashion.co.at, doner-app.at, assetmarkt.at etc.), Impressum + DSGVO pro Seite, Logo überall
- Kein "demo"-Text mehr, alle Forms & Buttons produktionsbereit

## Tech Stack

- Vite + React 19 + TypeScript + React Router v7 + Tailwind v3
- jsPDF (dynamische, asset-spezifische PDFs mit Preisen + Logo)
- Lucide Icons
- Statische souveräne HTMLs (Tailwind CDN + Vanilla JS) parallel zum React-App

## Lokaler Start

```powershell
npm install
npm run dev
```

React-App: `http://localhost:5173`

Wichtige statische Seiten (werden auch deployed):
- `designs/index.html` (mit Konami)
- `static/unterseite1.html` … `static/unterseite16.html` (production static sales pages)
- `designs/admin-login.html` / `designs/admin-panel.html`
- `designs/visitenkarte.html`
- `designs/angebote-qr-selector.html`
- `public/demos/aether-music-studio.html` (und 17 weitere)

## Build & Deployment (Vercel)

```powershell
npm run build
```

Der Build kopiert automatisch `static/` nach `dist/static/`, sodass **beides** funktioniert:

- React-SPA unter `/` und `/angebot/*` etc.
- Direkte statische HTMLs unter `/static/unterseiteN.html`, `/demos/*.html`, `/static/visitenkarte-vorne.png` etc. (bessere Ordnerstruktur für Produktion)

**vercel.json** + angepasster Build-Script + bereinigte **.vercelignore** (Bilder/Logos/PNGs/SVGs werden mitgenommen) sind entscheidend dafür, dass nach dem Deploy alles korrekt angezeigt wird.

## GitHub-Repo-Struktur (was hochgeladen werden muss)

```
.
├── index.html                 # Vite/React Einstieg (wird zur SPA-Shell)
├── package.json               # WICHTIG: build-Skript mit static/ Copy nach dist/static/
├── vercel.json                # SPA-Fallback (statische Dateien haben Vorrang)
├── .vercelignore              # Bereinigt – keine Bilder blocken!
├── netlify.toml
├── src/                       # Komplette React-App (Listings, Verträge mit Preisen, Admin, Kampagne...)
├── public/
│   ├── demos/                 # 18 vollständige interaktive HTML-Demos (AETHER, DÖNERO, Fitness, Immobilien etc.)
│   └── images/                # Produkt-Vorschau-Bilder
├── static/                    # Statische Sovereign-Versionen (werden 1:1 deployed unter /static/)
│   ├── unterseite1.html … unterseite16.html   # Korrekte <title> = zukünftige Domains (shop-fashion.co.at etc.)
│   ├── admin-login.html + admin-panel.html    # Vollständig, verschlüsselte Credentials
│   ├── visitenkarte.html + visitenkarte-*.png # Mit Logo + QR (druckfertig)
│   ├── angebote-qr-selector.html
│   ├── kampange.html
│   ├── static-index.html      # Mit Konami-Code (↑↑↓↓←→←→BA) → admin
│   ├── logos/                 # 16 individuelle Asset-Logos (SVGs)
│   └── mainboard.html         # Übersicht (Referenz)
├── *.md                       # LAUNCH_ROADMAP, 24H_LAUNCH_PLAN, PROJECT_SUMMARY, README
└── (keine dist/, keine node_modules/, keine riesigen generierten PDFs/EXEs)
```

**Wichtig für korrekte Anzeige nach Deploy:**
- Die Ordner `static/` und `public/demos/` + `public/images/` **müssen** im Repo sein.
- Der Build-Befehl in package.json **muss** die Kopie von `static/` nach `dist/static/` machen.
- .vercelignore darf keine *.png / *.svg / Bilder blockieren.

## Admin-Zugang (statisch + React)

Statische Versionen: `static/admin-login.html` / `static/admin-panel.html`  
React: `/admin` (nach Login persistiert in localStorage)

Zugangsdaten (Base64-obfuskiert in den HTML-Dateien):
- User: fero1160?!
- Pass: selina192338

## Verträge

Alle Verträge werden clientseitig mit jsPDF erzeugt und enthalten:
- Den exakten Gesamtkaufpreis / Mietpreis des jeweiligen Assets
- 50 % bei Vertragsschluss + 50 % bei Übergabe
- Speziell auf das Angebot zugeschnittene Beschreibungen (z. B. 28 Filialen + Punjab-Brand für DÖNERO, 80k Traffic + DR45 für Blog etc.)
- Domain-Transfer-Klauseln bei Premium-Domains
- Logo + korrekte Stammdaten (Wien, DSGVO, 14/30 Tage)

---

**Selinova Tech** – Launch 2026 | selinova-tech.at (nach DNS)
