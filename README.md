# Northstar Travel

[![CodeQL](https://github.com/tahadeab/travel-discovery/actions/workflows/codeql.yml/badge.svg)](https://github.com/tahadeab/travel-discovery/actions/workflows/codeql.yml)

Northstar is a polished, editorial-style travel discovery experience for curious travellers. It turns a simple destination catalogue into a useful starting point for planning meaningful trips, with search, category filters, destination guides, saved journeys, social sharing, and an interactive custom trip builder.

## Features

- Responsive cinematic landing page with editorial travel copy.
- Search destinations by city, country, region, or travel mood.
- Filter the collection by trip style, including culture, coastal escapes, road trips, and adventure.
- Open a destination guide modal with highlights, duration, rating, and practical context.
- Save favourite destinations with browser `localStorage` persistence.
- Build a custom trip plan through a four-step flow covering destination, travel style, duration, travellers, and departure date.
- Share destinations with the Web Share API, copy-link fallback, X, Facebook, and WhatsApp.
- SEO metadata, Open Graph previews, Twitter cards, canonical URL, `robots.txt`, and `sitemap.xml`.
- Mobile navigation, accessible labels, focus states, reduced-motion support, and responsive layouts.
- Lightweight client-side implementation with no backend or API keys required.

## Local development

### Requirements

- Node.js 18 or newer
- npm

### Run the project

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production checks

```bash
npm run lint
npm run build
npm run preview
```

## Technology

React, Vite, Tailwind CSS, Framer Motion, React Icons, and Unsplash image URLs.

## Project structure

- `src/App.jsx` — application data, layout, interactions, and reusable destination card.
- `src/App.css` — visual system, responsive layout, and accessibility-friendly states.
- `src/index.css` — global resets and focus styles.
- `index.html` — metadata, social preview tags, and application entry point.
- `public/sitemap.xml` and `public/robots.txt` — search engine discovery files.
- `vercel.json` — Vercel build and static output configuration.

## Deployment

The project is configured for Vercel. Import the GitHub repository, keep the framework as Vite, use `npm run build` as the build command, and set `dist` as the output directory. The included `vercel.json` already contains these settings. The canonical and social URLs currently point to `https://northstar-travel.vercel.app/`; update them in `index.html`, `public/sitemap.xml`, and `public/robots.txt` if a different production domain is selected.

## Notes

Destination imagery is loaded from Unsplash at runtime. For production deployment, replace these URLs with an approved image CDN or owned assets to ensure long-term availability and licensing control.

## License

MIT. See `LICENSE`.

## Author

Taha Deab
