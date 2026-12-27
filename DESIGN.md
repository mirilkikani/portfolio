# DESIGN: mirilkikani.com, Look B (23.12.2026)

Source of truth: `design-lookb/` (one `.html` for layout and exact styles, one `.jpg` for the look, per screen) and `design-lookb/HANDOFF.md`.
This file replaces the older "six" direction (the old DESIGN.md and BRIEF.md). Branch: `redesign-lookb`. Never deploy from it without Miril's "merge".

## Rules
- Change design and layout only. All words and numbers come from `src/`, unchanged.
- The HTML in `design-lookb/` is a visual reference, not production code. Keep the Astro components and logic
  (AirHero, CleaningChart, LiveRadar, SqlConsole, CommandMenu, theme toggle, view switch, analytics).
- Laptop layout is designed at 1440 px. Tablet and phone are built responsive.
- Real screenshots from `public/projects/` go where the design has empty picture boxes.
- No phone number or home address on the site.

## Themes (toggle in the header, first visit is light)
| Token | Light | Dark |
|---|---|---|
| bg | #F1EBDD | #121212 |
| surface | #E8E1D0 | #1C1C1C |
| ink (text) | #1B1B1B | #F1EBDD |
| accent | #E4572E | #FF7A4D |
| accent text | #A8340C | #FF8A5E |
| dark card | #161616 | #000000 |

Lines: ink at 32% (light) / 30% (dark). Text on orange is always #111. Tokens live in `src/styles/global.css`.

## Fonts (self-hosted in `public/fonts/`, `/fonts/fonts.css`, no external requests)
- Playfair Display 500: headings
- Space Grotesk 700: numbers
- Archivo 700: only the big forecast number on Home
- DM Mono 400: labels, buttons, nav (uppercase), links
- Inter 400/500: body text

## Shapes
Cards radius 14 px, buttons radius 8 px, theme toggle is an icon without a ring (44 px click area). Section titles (h2 with class `eyebrow` or `sec-title`): Playfair, 30 to 42 px, a rule above, a small orange mono number on inner pages (25.12.2026, before: mono 13 px). Small mono labels (p) stay only above a panel with its own headline. Focus ring on the orange panel: ink.

## Home (done, waiting for Miril's OK)
1. Header: logo, mono uppercase nav (active = orange text + 2 px line), theme toggle, "Search Ctrl K".
2. Hero (27.12.2026, replaces the 3D cards, the long intro text and the old opening): the NO2 forecast as a sky, as wide as the screen, under a see-through header. Copy left (6/13), the number right (7/13), then four cities, "Play the day", "Pause motion" and the 24 h curve with the sun as handle. The sky is the same in both themes. The number is solid Archivo 700 that gives off more smoke in dirtier hours (full haze at 40 µg/m³, the same scale every day). Never dots for the number (Miril).
   Opening: the page starts as a dark night sky in both themes (cream paper with black smoke looked wrong, Miril), then the sun burns a hole through it. About 3 s; click, key or scroll skips it.
   Copy: one headline, one sentence, two buttons, one facts line. Contact stays in the menu.
3. Chart "How I clean a million rows": now below Selected work. The bars fill when it comes into view, and dots fall for 6 seconds.
4. How I work: six cards; the active step (orange outline) moves on every few seconds, pauses on hover or focus. (The hexagon of the old design is gone.)
5. Selected work: dark cards with the number in orange. When one card would stand alone in the rows of three, the first project is a wide card with its screenshot (25.12.2026). Other cards: screenshot fades in behind the text on hover; light tilt.
6. Tools I use most: boxes with "n of 6" and a thin bar that grows on scroll.
7. Start here: four cards. Live data: card with the radar list. Status: orange panel.

## Behaviour
- Motion is calm. Kept: scroll reveal, bar growth, count-up, hover fills. Page change (23.12.2026): white, orange and black sweep up over the old page in 0.8 s, then the new page is there. Work: the project cards are dealt in one by one, like playing cards. About: a path beside the timeline draws itself while you scroll. Page titles (all but Home) rise line by line. Added: light tilt on project cards. WebGL only in the Home hero (27.12.2026), with a plain fallback.
- Reduced motion: no intro, no tilt, no transitions (everything static and complete).
- Case studies: the "On this page" menu is sticky and jumps to each section.

## Page status
| Page | Status |
|---|---|
| Home | built, waiting for OK |
| Work (cards, table, matrix, SQL) | built, waiting for OK. SQL opens on the same page (banner → console), not as a separate screen |
| Search | built, waiting for OK |
| Stack | built, waiting for OK |
| About | built, waiting for OK. Quick answers are 2-column cards that still open on click |
| Hiring | built, waiting for OK |
| Contact, Datenschutz | built, waiting for OK |
| 404 | not started (no design; uses the shared styles) |
| 6 case studies | built (one shared template), waiting for OK |

## Open points (differences from the mockups, kept on purpose)
- Header logo stays "Miril.Kikani" (text from `src/`), the mockup shows "MK".
- The hexagon is replaced by six cards, so its centre text ("step 01 of 06") is gone.
