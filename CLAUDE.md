# CLAUDE.md — Héros Invisibles website

Website of the association **Héros Invisibles**, which raises awareness of bipolar disorder through running races in Savoie. It was founded in memory of Hugo by his sister Julie, who is president, founder and publication director.

Read `docs/decisions.md` (decisions and open points) and `docs/avant-lancement.md` (pre-launch checklist) before starting any task.

## Working rules

- **Do not start implementing until the user says so.** When she describes a need, discuss and propose first. Only change files after a clear go-ahead.
- **Do only what was asked.** Don't add pages, features, dependencies or content on your own initiative. Suggest them instead.
- **Never invent facts** about the association, the race, Hugo or Julie: no dates, prices, times, places, partners, figures, quotes or history. If information is missing, use a visible placeholder (see "Placeholders" below) and say so.
- **Text written by Julie** (« Notre histoire » on `/association`) stays verbatim. Don't rephrase it.
- **Sensitive content** (bipolar disorder, suicide): follow the Papageno approach. Keep the tone factual and hopeful, never describe methods, and keep the help resources visible: **3114** (suicide prevention line) and **15 / 112** (emergencies). Don't remove the help box in the footer.
- Don't use gendered wording when it isn't needed (for example, "personne" rather than "coureuse").
- Questions that are not about the website (race logistics, accounting, etc.) are out of scope.

## Languages

- **Site content and URLs: French.** Use proper French typography: ’ apostrophes, « » quotes with non-breaking spaces, non-breaking space before `: ; ! ?`.
- **Code, comments, identifiers, README, commit messages, PRs: English.**
- `docs/*.md` are working notes for the team, in French.
- Answer the user in French.

## Names (get these right)

- The association: **Héros Invisibles** (never "Les Héros Invisibles").
- The race: **la Course des Héros**. Dimanche 16 mai 2027, La Ravoire (73), two distances: 5 km and 10 km. One race a year.
- Slogan: « Courir pour une belle cause ».
- Contact: `contact@herosinvisibles.fr` · Instagram `@heros.invisibles`.
- Registered office: 166 allée des Treilles, 73490 La Ravoire.

## Stack

- **Astro 7** static site, Node 24. No UI framework, no CSS framework: plain `.astro` components + `src/styles/global.css`.
- Content collections (`src/content.config.ts`, Zod from `astro/zod`): `editions` (one file per race year) and `news` (articles).
- Images go through `astro:assets` (`<Image>`), with sources in `src/assets/`.
- Fonts via Fontsource: Fraunces (titles), Inter (body), Caveat (handwritten accents).
- Planned, **not set up yet, don't set them up without being asked**: Netlify hosting (contact form = Netlify Forms), Decap CMS for 3 non-technical editors with review before publishing, domain on OVHcloud.
- External providers: **Perf Event** (registration and timing), **Monetico Online Asso** (donations, URL set). No Perf Event URL yet.

## Commands

```bash
npm run dev             # http://localhost:4321
npm run build           # must pass before any commit
npm run regulation:pdf  # regenerate the regulation PDF (needs Google Chrome)
```

## Where things live

| What | Where |
|---|---|
| Site name, contact, nav, legal info, external links | `src/config/site.ts` (single source of truth) |
| Registration / donation buttons | `actions` in `site.ts`. While `href` is `null`, `ActionButton` renders a "Bientôt" button with a tooltip. Set the URL to activate it. |
| Volunteer and partner forms (Netlify Forms) | `src/components/InvolvementForm.astro`, used on `/comment-aider` |
| Race page details (courses, practical info, regulation button, missing details of each distance) | Hidden until they are known: set `showRaceDetails` to `true` in `site.ts` |
| Race data (date, distances…) | `src/content/editions/2027.md` |
| News articles | `src/content/news/` |
| Colours, buttons, layout utilities | `src/styles/global.css` (CSS variables `--c-*`) |
| Race regulation | Source `regulation/reglement-2027.html` → PDF `regulation/reglement-course-2027.pdf`. **Not published** while it is a draft: see `links.regulation` in `site.ts` |
| Missing information marker | `src/components/Todo.astro` |
| Netlify build settings and HTTP headers | `netlify.toml` |

## Conventions

- Reuse what exists before creating something new: `ActionButton`, `Todo`, the `.btn*`, `.card`, `.section*`, `.prose` classes, and the palette variables. Don't hardcode colours.
- Header and footer menus both read `nav` from `site.ts`. The "Actualités" tab was removed on purpose; the pages still exist.
- **Placeholders**: in pages, use `<Todo label="…" />` (it renders a yellow `[À compléter : …]`). In the regulation HTML, use `<span class="todo">…</span>`. Never fill a placeholder with a guess.
- **Whitespace gotcha**: when a line of text ends and the next line starts with an inline tag (`<a>`, `<strong>`…), Astro drops the space between them. End the first line with `{' '}`. After a build, check `dist/` for glued words.
- Accessibility: meaningful `alt` text (empty for decorative images), visible focus, links that open a new tab say so in a visually hidden text, and pages must work without JavaScript, except small enhancements.
- Mobile first: check every visual change at about 375 px and at desktop width (header breakpoint: 1160 px).
- When the regulation HTML changes, regenerate the PDF and commit both files.

## Verifying changes

1. `npm run build` passes.
2. For visual changes, run the dev server and check the page in the browser at mobile and desktop widths. Look for horizontal overflow and glued words.
3. Report what was checked, and what wasn't.

## Git and GitHub

- Repo: `heros-invisibles/website` (private), branch `main`. Remote `git@github-perso:heros-invisibles/website.git`, which uses the user's **personal** SSH key through the `github-perso` alias.
- **Never use the GitHub connector/MCP or the `gh` CLI for this repo**: they are tied to the user's work account. Use plain `git` over the `github-perso` remote only.
- Repo-local git config (identity with the GitHub noreply email, personal signing key) is already set. Don't change the global git config, don't modify `~/.ssh/config`, and never handle passphrases: the user types them herself.
- **Commit and push only when the user asks.** Run `npm run build` first. Use English commit messages.
- Never commit `posts/` (Instagram screenshots), `exemples-reglements/` (other organisers' documents), the original images at the root, or secrets. These are already in `.gitignore`.
