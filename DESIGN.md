# DESIGN: mirilkikani.com redesign (six)

## Brief

Date: 2026-12-17 · Route: Award · Status: waiting for go

## Basics
| Field | Answer |
|---|---|
| What it is for | Personal data analytics portfolio for Werkstudent / internship roles in Germany |
| Who visits | Recruiters, hiring managers, data team leads |
| Main action | See my work, Get in touch, Download CV |
| Pages | All: Home, Work, Work detail, Stack, About, Hiring, Contact, Datenschutz, 404. First pass: Home + intro only |
| Language | EN |
| Stack | Existing Astro project, GSAP for animation, 2D canvas/SVG (no WebGL) |
| Goes live on | Vercel. Work on branch `redesign-six` (preview link); main/live untouched until Miril says "merge" |
| Effort | Quick check version first (Home + intro), then full polish |
| Images | Own project screenshots in public/projects/ |
| Project folder | E:\PROJECTS\portfolio |

## Design direction
- Reference for layout/feel: segmentsix.de (calm editorial layout, six-part hexagon, thin lines). Idea only, no copy of their text, logo, shapes 1:1 or colours.
- Colours: current warm charcoal dark theme + orange #e07a4f as the only theme (drop light/dark toggle).
- Font: IBM Plex Sans / Plex Mono (current).
- Cursor: normal system cursor everywhere.

## Home
- Intro (inspired by inacionakiti.com + asklionel.tech): small dots float in, then form one long horizontal bar chart, then the home page opens. Bold, about 4-5 s, once per visit (sessionStorage). No skip button. Only skipped for prefers-reduced-motion.
- Hero background: the bar chart keeps looping slowly; it freezes on scroll. Buttons always visible: See my work, Get in touch, Download CV.
- Hexagon with 6 segments, method option A: 01 Question, 02 Data, 03 Clean, 04 Analyse, 05 Visualise, 06 Decide. Active segment (orange) cycles every few seconds; centre shows its name.

## Work page
- Big project list (idea from asklionel.tech work page). Simple hover: row highlights, small image fades in. No fancy cursor effect.

## What he already has
- Logo: none (text name)
- Photos: project screenshots
- Text: all current site text and real numbers (keep as is)
- Placeholders: none

## Route choices
Award: 3D/WebGL = no (2D) · Motion = bold intro, calm page · Concept = picked inside awwwards (3 concepts)

## Rules
- Real numbers only. No phone or home address. Never mention the job search automation.
- Keep reduced-motion support, accessibility, current SEO/analytics.

## Concept

Picked: **A "Count every step"** + the six-part hexagon from B (Miril, 2026-12-17).

```
Idea:        the site is a cleaning log: loose rows come in, every rule removes a counted share, one clear bar is left
Metaphor:    a SQL cleaning run on Online Retail II (1,067,371 rows in, 776,577 kept)
Signature:   intro: loose dots (raw rows) float in and settle into the real cleaning bar chart; the counter ticks down to 776,577
Emotion:     calm and exact; mess turning into one answer
Motion verb: settle, like rows sorting into place (slow in, firm stop, no bounce)
Screenshot:  the long orange "kept" bar under the headline, with the grey removal bars above it
```

Anchor: Miril's own rule "Count every step" and the real counts from the Online Retail case study.
Runner-up kept: the hexagon (B) is the method section, 01 Question to 06 Decide.

## Art direction

- **Palette:** ground #181716 · surface #222120 · line #3d3a36 · ink #ece6dc · muted #a39d94 · accent #e07a4f (orange is only for "kept" data, the active hexagon segment and the main button).
- **Type:** IBM Plex Sans 600 for display (tracking -0.035em at hero size, leading 1.02), 400 for body (17px, 1.6). IBM Plex Mono for every number and label, because numbers are the content.
- **Grid:** 12 columns, max 1200px, 20px side margin on phones. Chart bars start at the left page edge (full bleed): the data runs into the page.
- **Shape:** square corners on data (bars, rows), 4px on buttons. Thin 1px lines.
- **Motion:** one ease family (GSAP power3 / CSS cubic-bezier(0.22, 1, 0.36, 1)). Big moves 0.9 to 1.4 s, small 0.16 to 0.32 s, stagger 40 ms. Hovers: bars grow from the left (scaleX), the same verb as the chart.
- **Idle:** hero dots keep falling through the cleaning rows (one GSAP ticker, paused when the hero is scrolled away or under reduced motion). Hexagon active segment moves every 2.8 s.
- **Decisions vs the skill defaults:** intro changed after the jury (Miril, 2026-12-17): the page is readable from the first frame; only the chart band plays (dots settle into the bars, kept count ticks down, about 1.9 s), once per visit, started when the chart is on screen, never under reduced motion. No Lenis: the brief says calm page, native scroll is kinder.

## Composition (Home, first pass)

```
HERO (100svh)          headline left 9 cols, bio 6 cols, 3 buttons
                       ── full-bleed chart: 7 bars (raw, 5 rules, kept) + mono labels
                       caption: source · counts overlap · case study link
METHOD                 hexagon (left 5 cols) | six steps list (right 6 cols)
SELECTED WORK          index rows: title / type / key number; hover: row fills, image fades in
TOOLS                  existing bar list (restyled by tokens)
LIVE RADAR             existing component
STATUS                 short status + buttons
```

Genericness check: a generic model would put a gradient hero with 3 cards. Changed: the hero is the real cleaning chart, the cards became an index list.

## QA log

**Pass 1 (2026-12-17, Home + intro, production build, self-score from screenshots):**
- 0 audit FAILs on Home, 0 axe violations, no overflow, no hidden text under reduced motion, skip link first, every focus visible, scroll 60 fps (phone, throttled), CLS 0.
- Idle motion: yes (dots keep falling at the top of the hero).
- Known trade-off: on a first visit LCP is about 5.3 s (desktop) and 7 s (throttled phone), because the brief's 4.5 s intro hides the headline. Return visits have no intro.
- Fixed in pass 1: phone header was 3 rows and sticky (now 2 compact rows), nav and footer tap targets under 24 px, search button name mismatch (axe serious), "Start here" rows had no hover motion.
- Open for pass 2: the other pages (Work list, case pages, About, 404) still use the old layout on the new colours; on phones the chart sits below the fold after the intro.

**Pass 2 (2026-12-17, after jury 6.8 critic / ~7.9 estimate):** intro shortened to the chart band. Home LCP 0.38 s desktop, 1.85 s throttled phone (was 5.3 s / 7.9 s). 0 axe violations, no overflow, no hidden text under reduced motion.

**Pass 3 (2026-12-17, jury fixes + Miril's hero change):**
- Hero loop: the falling dots became green/red neon line graphs over the top rows (Miril's request; green = rising segment, red = falling). Note: this adds a second and third colour next to the orange; kept inside the chart band only.
- Case study: the white matplotlib chart is now an HTML table drawn as bars (exact numbers from the project README). Pipeline and results are rows, not card grids (no orphans). Phone: table of contents folds into a `<details>`. Desktop: the section you read is marked in the contents.
- Work cards: one real "part of a whole" bar each where an honest ratio exists (Ask the rules 64/70, Conflict News Radar F1 0.77, Online Retail 776,577/1,067,371, Email triage 15/15). Plant Co and Flink have no ratio, so they show their number instead.
- Fixes: inner-page top/bottom space, card number contrast, view-toggle hover, h1 → h3 skips, image width/height, 2×2 numbers on phones.
- Pass 3 QA (fresh crawl + audit): root cause found for "no space under the header" on every page: `.container { padding: 0 … }` overrode `main`'s top/bottom padding. Now `padding-inline`, so inner pages get their space; Home uses a smaller top gap (41px at 1440×900) so the Kept bar stays in the first screen. Date and number ranges use "to" instead of dashes. Audit: 0 FAIL, 1 WARN (/stack lists the same two Power BI projects under several tools; true data, kept).

**Jury 2 fixes (2026-12-17, after critic 6.7):**
- Hero line: moved to its own strip above "Raw rows" (never crosses a bar or a number), one line at a time; green/red kept (Miril's choice).
- Page transitions: arriving at Home revealed before the linked CSS applied, so Chrome aborted the transition ("opt-in disabled"). The `@view-transition` opt-in is now an inline `<style>` first in `<head>`; transitions run into every page (checked with pagereveal in Playwright).
- Text LCP: page headers and the case-study question no longer fade in from opacity 0; Plex 400/600 Latin are preloaded so the earlier paint does not swap-shift. Throttled phone LCP: Work 3.9 → 1.7 s, About 3.7 → 1.8 s, case study 4.0 → 2.4 s (CLS 0.015).

**After jury 2 (2026-12-17, Miril):** green/red line graphs removed; the falling dots idle loop is back (pass 2 design). Short laptop screens (max-height 760px): smaller headline, wider bio, tighter gaps, so 143 to 197 px of the chart shows on load at 1366×657 / 1536×730. Intro starts once 48 px of the chart are visible, and plays on every visit to Home (only reduced motion skips it).

**Pass 4 (2026-12-18):** intro made visible (Miril: "I can't see any animation"; it ran, but only in the chart strip for 1.9 s). Now about 3.4 s: dots scatter over the whole hero, form the six-step hexagon in the open space, then fly into the bars. Text visible from the first frame, so LCP is unchanged. Stack, About, Hiring, Contact and 404 moved to the Home/Work language (shared layer at the end of `global.css`: `.page-kicker`, `.page-title`, `.sec-title`, `.ruled`, `.rule-link`, `.closer`). Checks: audit 0 FAIL / 1 WARN; throttled phone LCP 1.1–1.6 s on every page, CLS ≤ 0.015, axe serious 0.

**Black-screen intro (2026-12-18, Miril):** Home opens on a plain black screen; one dot draws a line graph of the rows left after each rule and leaves dots behind it; the black fades (the page is already rendered under it), and every dot flies to its place in the bars while the kept count ticks down. About 3.9 s, every visit, a click or key skips it, never under reduced motion. Measured: LCP 0.78 s desktop, 1.85 s throttled phone, CLS 0.

**Rising line (2026-12-18, Miril):** the intro line now rises from bottom left to top right with small dips, line only, no X/Y axes or grid, no numbers ("a proper line graph, like it goes up"). It is a shape, not the real counts (rows left after each rule go down, which read as a fall). Same timing and fly-in to the bars. Checked on the production build: no console errors, intro ends cleanly on the full page.

**Phone view (2026-12-18):** on phones the bars sit below the screen, so the dots flew off the bottom. Now, when the bars are not on screen, the dots land in the orange word "decision" instead ("from raw data to a decision"), and the bars fill and the kept count ticks down once the chart is scrolled into view. The line is less steep on narrow screens. "All projects, grouped by kind" and "Back to top" got 24 px+ tap targets. Phone crawl (4x CPU, slow 4G): no sideways scroll on any page, LCP 1.0 to 2.5 s, CLS max 0.015, no console errors.

**Light/dark toggle back (2026-12-19, Miril):** header button (☀ in dark = switch to light, ☾ in light). Dark = the warm charcoal above. Light = bg #f6f1e8, surface #fbf8f2, text #1f1b16, accent-text #b04a22, accent fills #b8532a, track #8f8577 (contrast: text 15.2:1, accent-text 4.9:1, muted 5.3:1, button text 5.3:1, track 3.2:1). First visit follows prefers-color-scheme; a click is saved in localStorage ("theme") and set before first paint, so no flash. Chart dots read their colours from the tokens and repaint on toggle; the intro screen is black in dark, deep paper (#efe8dc) in light. Axe: 0 serious on every page in light. Also: the intro now sends the dots to "decision" whenever the "Kept" bar is below the screen, not only on phones (on 1366x768 the bottom rows sat below the fold and dots flew off).
