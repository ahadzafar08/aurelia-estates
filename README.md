# Aurelia Estates

A luxury real-estate showcase website (concept project). Visitors land on a cinematic hero with an interactive 3D villa, browse a curated list of properties, open a property page with a gallery and specs, and send an enquiry straight to the agent on WhatsApp.

## Features

- **3D hero** – a procedurally built villa (React Three Fiber) that tilts toward the cursor and floats gently. It is lazy-loaded only when the hero scrolls into view, so it stays out of the initial bundle.
- **Home page** – hero, curated property grid, "about" section, contact footer, floating "Enquire Now" WhatsApp button.
- **Property details page** (`/property/:id`) – hero image, gallery with a full-screen lightbox (prev/next, counter), bedrooms/bathrooms/area, feature list, and a sticky inquiry card.
- **WhatsApp enquiries** – the inquiry form (name, phone, optional message) builds a pre-filled message and opens `wa.me` with the business number from config.
- **Per-page SEO** – `react-helmet-async` sets title, description, Open Graph, Twitter card and canonical tags for each property.
- **Motion** – GSAP and ScrollTrigger drive hero, card, gallery and inquiry-card entrance animations, and the mobile menu.
- **Responsive** – desktop nav plus an animated mobile menu (Escape to close, background scroll lock, `inert` when closed).

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, React Router 7 |
| Build | Vite 8, `@vitejs/plugin-react` |
| Styling | Hand-written CSS in `src/App.css`, Tailwind CSS 4 (`@tailwindcss/vite`) |
| 3D | three, `@react-three/fiber`, `@react-three/drei` |
| Animation | GSAP (+ ScrollTrigger) |
| Icons | lucide-react |
| Head management | react-helmet-async |
| Linting | oxlint |
| Bundle analysis | rollup-plugin-visualizer |

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev        # start the dev server
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run lint       # run oxlint
```

### Bundle analysis

The visualizer plugin only runs when `ANALYZE=true` is set:

```bash
ANALYZE=true npm run build      # macOS / Linux
```

This writes `bundle-analysis.html` and opens it. Note that `npm run analyze` is currently just an alias of `vite build` and does **not** set the variable.

## Project structure

```
.
├── index.html                  # HTML shell, default meta tags, mounts #root
├── vercel.json                 # Rewrites all paths to index.html (SPA routing)
├── vite.config.js              # React + Tailwind plugins, optional visualizer
├── .oxlintrc.json              # Lint rules (rules-of-hooks, only-export-components)
├── public/                     # Static files: favicon.svg, icons.svg, robots.txt
└── src/
    ├── main.jsx                # Entry: StrictMode > HelmetProvider > BrowserRouter > App
    ├── App.jsx                 # Routes, HomePage, lazy-loaded hero scene, home property data
    ├── VillaScene.jsx          # Three.js villa built from primitives (no model files)
    ├── pages/
    │   └── PropertyDetails.jsx # /property/:id – gallery, lightbox, specs, inquiry form, SEO
    ├── components/
    │   ├── Navbar.jsx          # Sticky nav + animated mobile menu
    │   └── PropertyModal.jsx   # Quick-view modal (currently not triggered anywhere)
    ├── config/
    │   └── business.js         # Business name, WhatsApp number, email, phone
    ├── data/
    │   └── properties.js       # Placeholder data (currently unused)
    ├── App.css                 # Main stylesheet (design tokens are inline hex values)
    └── index.css               # Not imported by the app (superseded by App.css)
```

### Routes

| Path | Component |
| --- | --- |
| `/` | `HomePage` (in `App.jsx`) |
| `/property/:id` | `PropertyDetails` – ids: `glass-residence`, `modern-sanctuary`, `hillside-estate` |

Unknown ids render a "Property Not Found" page.

## Configuration

### Business details

Edit `src/config/business.js`:

```js
const business = {
    name: "Aurelia Properties",
    whatsapp: "919876543210", // country code + number, no "+" or spaces
    email: "hello@aurelia.com",
    phone: "+91 98765 43210",
    siteUrl: "https://your-domain.com" // production URL, no trailing slash
};
```

These are demo placeholders. The WhatsApp number is used by the floating button and the inquiry form, `email` by the footer link, and `siteUrl` by the canonical and Open Graph tags.

### Adding or editing properties

Property data currently lives in **two places** that must be kept in sync:

1. `src/App.jsx` – the `properties` array for the home-page cards (id, name, location, price, type, Unsplash photo id).
2. `src/pages/PropertyDetails.jsx` – the full records (image URLs, bedrooms, bathrooms, area, description, features, gallery).

To add a listing, add an entry with the same `id` to both. Images are loaded from Unsplash URLs.

## Deployment

The build output is a static single-page app (`dist/`). Because routing is client-side, the host must rewrite all paths to `index.html`, otherwise refreshing or deep-linking to `/property/...` will 404. `vercel.json` already contains this rewrite for Vercel; other hosts need an equivalent (e.g. a Netlify `_redirects` file).

## Known issues and cleanup ideas

Found while reviewing the code; none of these block running the project.

- **Placeholders to replace before going live** – all in `src/config/business.js`: `siteUrl` (feeds the canonical and `og:url` tags), `whatsapp`, `email` and `phone` are demo values.
- **Duplicated data** – see above. `src/data/properties.js` is unused and uses a different shape (numeric price, `id: 1`); consolidating on one shared module would remove the duplication.
- **Dead code** – `PropertyModal` is rendered on the home page but `selectedProperty` is never set, so it never opens. `src/index.css` is not imported.
- **Unused dependency** – `r3f-perf` is listed in `package.json` but not imported.
- **Heavy 3D chunk** – the built `VillaScene` chunk is about 900 kB on disk (from the existing `dist/`), mostly three.js. It is lazy-loaded, but worth watching on mobile.
- **No tests** – there is no test setup.
- **Housekeeping** – `dist/`, `.idea/` and `bundle-analysis.html` are committed in the zip. `dist` and `.idea` are in `.gitignore`; `bundle-analysis.html` is not.

## License

No license specified. Property images are hot-linked from Unsplash; check their license terms before commercial use.
