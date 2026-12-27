# mirilkikani.com

My portfolio website: **https://www.mirilkikani.com**

**Goal:** show recruiters in under a minute what I can do with data, and let them check every number.
Each project page has the question, the data, the pipeline, trade-offs, results with real numbers and what went wrong.

![Preview of the home page](public/og.png)

## What is on the site

| Page | What it shows |
|---|---|
| Home | My NO₂ forecast as the first screen: drag the sun through the day and the sky and the number change with it. Then a scroll story from raw rows to one decision, my six-step method, selected work, the real cleaning run of my Online Retail project as a bar chart (1,067,371 rows in, 776,577 kept), top tools, and live data from Conflict News Radar |
| Work | 7 case studies as cards, a sortable table or a skills matrix, plus a **SQL console**: query my portfolio with real SQLite in the browser |
| Case studies | Question, data, pipeline, step by step, trade-offs, results, what went wrong, what I learned |
| Stack | Every tool, counted from the projects, with the projects that use it |
| About · Hiring · Contact | Path from Surat to Essen, how I work, quick answers, role and availability, CV download |

## How it works

- **One data file drives the site.** `src/data/projects.ts` holds every project, number and tool. The Home page, Work views, Stack page, Ctrl+K search, SQL database and sitemap are all built from it, so a number can never differ between pages.
- **SQL console:** [sql.js](https://github.com/sql-js/sql.js) (SQLite compiled to WebAssembly, MIT licence). It loads only when a visitor opens the console.
- **Live radar card:** at build time the site reads the latest results of my [Conflict News Radar](https://github.com/mirilkikani/conflict-news-radar) from its public repo. Visitors' browsers never contact GitHub.
- **Forecast on the first screen:** at build time the site reads the newest forecast from my [NRW Air Quality](https://github.com/mirilkikani/nrw-air-quality) repo (branch `live`). If GitHub does not answer or a value is missing, a saved copy is used. The page always shows the date of its numbers. The sky follows the hour and the real sunrise and sunset, the haze follows the forecast. It is drawn with WebGL in two small shaders, without a 3D library.
- **Static site:** Astro builds plain HTML; Vercel deploys every push to `main`.

## Design decisions

- **Two themes, one orange accent:** warm paper (light, the default) and near-black (dark). The ◐ button switches and remembers the choice. A brighter orange is used only for decoration and a darker one for small text, so all text reaches at least 4.5:1 contrast in both themes.
- **Fonts:** Playfair Display for headlines, Inter for text, DM Mono for labels, Space Grotesk for numbers, Archivo for the big forecast number. All self-hosted (no Google Fonts).
- **Animations** (the sun burns through the night sky when Home opens, about 3 s, scroll reveal, count-up numbers, a three-colour sweep between pages, project cards dealt in one by one, a path on About that draws itself, rising page titles) are skippable with a click, key or scroll, and switched off for visitors who ask their system for reduced motion. The headline is on screen from the first frame, and a button pauses the moving sky. Without WebGL the page shows the same number on a plain sky.
- **Privacy:** no cookies, no tracking across sites. Visitor counts use cookieless Vercel Web Analytics; details on the [Datenschutz page](https://www.mirilkikani.com/datenschutz). No phone number or address on the site.

## What went wrong

- My first colour scheme (dark navy, then charcoal with bright teal) looked like a generic AI template. I moved to warm paper and ink.
- A broken edit in the theme script stopped one build. Vercel kept the previous version online, so visitors never saw it; I now check the dev server for errors before every push.
- An editor saved an old open copy of a file over a newer version. Lesson: close changed files without saving before pulling in new changes.
- The live radar data stood still for a few days in December 2026, because the news API returned no new data to GitHub's servers. The card always shows the date of its data.
- The radar card showed the newest day, which was sometimes still incomplete: 21 December 2026 went from 22 to 157 headlines one run later. It now shows the last full day, and the radar's daily job starts a new build of this site.

## Project structure

```
src/
  data/projects.ts        all projects, numbers, tools, case studies
  layouts/BaseLayout.astro header, footer, theme switch, scripts, SEO tags
  components/             AirHero (first screen), Dive (scroll story), CleaningChart, MethodHex, WorkIndex, ProjectCard, Meter, SegmentChart, CommandMenu (Ctrl+K), SqlConsole, LiveRadar
  pages/                  index, work/, stack, about, hiring, contact, datenschutz, 404, sitemap.xml
  styles/global.css       colours (light/dark), motion
public/
  cv/                     web CV (PDF, without phone and photo)
  projects/               screenshots (WebP)
  sql/                    sql.js engine
```

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Tools

Astro, TypeScript, CSS, WebGL (first screen), GSAP (chart animation), sql.js (SQLite/WebAssembly), Vercel, Vercel Web Analytics, Cloudflare (domain and DNS), Git and GitHub.

## Credits

- Project data: my own projects; public datasets are credited on each case study page.
- sql.js: MIT licence (`public/sql/LICENSE.txt`). Playfair Display, Inter, DM Mono and Space Grotesk: SIL Open Font License (`public/fonts/`).
