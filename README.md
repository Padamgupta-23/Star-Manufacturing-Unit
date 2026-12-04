# Star Manufacturing Unit India — Frontend

Responsive, mobile-first React + Vite marketing landing page and procurement portal for **Star Manufacturing Unit India**. Built with semantic HTML5, CSS custom properties (design tokens), CSS Modules, and accessible keyboard navigation.

## Features

- **Responsive Design**: Fluid mobile-first layout verified at `375px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.
- **Reusable Semantic Components**:
  - `Header`: Sticky navigation bar with brand lockup, active-page indicators, and a keyboard-operable mobile menu (`aria-expanded`, `Escape` key support).
  - `Hero`: Value proposition, dual CTAs, factory assembly line illustration (`factory.webp`), and operational benchmarks.
  - `Capabilities`: 3-pillar capabilities grid with technical highlights, lead times, and links to dedicated specification pages.
  - `Workflow`: 4-stage production workflow (`01`–`04`) and supported industrial sectors.
  - `Contact` & `Footer`: High-contrast callout banner and 4-column responsive footer.
- **Dedicated Pages (Hash-Routed)**:
  - Home Overview (`#home`)
  - Capabilities Overview (`#capabilities`)
  - Capability Detail Pages (`#capability/precision-fabrication`, `#capability/assembly-support`, `#capability/quality-inspection`)
  - Contact & Facility Operations (`#contact`)
  - Project Inquiry & Online Registration (`#inquiry`, plus static fallback `public/inquiry.html`)

## Tech Stack

- **Framework**: React 18 (`react`, `react-dom`)
- **Build Tool**: Vite 5
- **Styling**: CSS Custom Properties (`src/styles/tokens.css`, `src/styles/global.css`) + CSS Modules (`*.module.css`)

## Project Structure

```text
Frontend/
├── public/
│   ├── assets/              # logo.svg, factory.webp, capability_1-3.svg
│   └── inquiry.html         # Static inquiry details fallback page
├── src/
│   ├── components/          # Header, Hero, Capabilities, Workflow, Contact, Footer
│   ├── data/                # manufacturingData.js
│   ├── pages/               # CapabilitiesPage, CapabilityDetailPage, ContactPage, InquiryPage
│   ├── styles/              # tokens.css, global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js 20+ (or 22+) and npm

### Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment (Vercel / Netlify)

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- All public assets are referenced relative to the deployment root (`/assets/...`, `./inquiry.html`).
