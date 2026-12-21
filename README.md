# Héros Invisibles — website

Website of the **Héros Invisibles** association, which raises awareness about bipolar disorder and mental health through a yearly running race in Savoie (France).

Static site built with [Astro](https://astro.build). The site content is in French; code and documentation for developers are in English. Project decisions (in French) are in [docs/decisions.md](docs/decisions.md).

## Getting started

Requirements: Node.js 22 or later.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # builds the site into dist/
npm run preview  # serves dist/
```

## Where to change what

| Need | File |
|---|---|
| External links (registration and donation in `actions`, results, regulation PDF), contact email, Instagram, legal notice | `src/config/site.ts` |
| Netlify build settings, security and cache headers | `netlify.toml` |
| Race regulation (PDF) | Edit `regulation/reglement-2027.html`, then run `npm run regulation:pdf` (needs Google Chrome; set `CHROME_PATH` otherwise) |
| Race details (date, location, distances, start times, prices) | `src/content/editions/2027.md` |
| News articles | `src/content/news/*.md` |
| Colors and typography | `src/styles/global.css` |
| Pages | `src/pages/` |

Missing information is rendered on the site with a yellow **[À compléter : …]** marker (see `src/components/Todo.astro`).

## Adding a new race edition

Create `src/content/editions/2028.md` based on `2027.md`. The site automatically displays the most recent edition.

## Conventions

- Code, comments, commit messages and developer docs: English.
- Site content and URLs: French.
