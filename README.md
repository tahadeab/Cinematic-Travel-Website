# Northstar Travel

Northstar is a polished, editorial-style travel discovery experience for curious travellers. It turns a simple destination catalogue into a useful starting point for planning meaningful trips, with search, category filters, destination guides, saved journeys, and an email signup interaction.

## Features

- Responsive cinematic landing page with editorial travel copy.
- Search destinations by city, country, region, or travel mood.
- Filter the collection by trip style, including culture, coastal escapes, road trips, and adventure.
- Open a destination guide modal with highlights, duration, rating, and practical context.
- Save favourite destinations with browser `localStorage` persistence.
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
- `index.html` — metadata and application entry point.

## Notes

Destination imagery is loaded from Unsplash at runtime. For production deployment, replace these URLs with an approved image CDN or owned assets to ensure long-term availability and licensing control.

## License

MIT. See `LICENSE`.

## Author

Taha Deab
