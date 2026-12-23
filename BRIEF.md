> OLD (17.12.2026). Replaced on 23.12.2026 by the Look B design: see DESIGN.md and design-lookb/HANDOFF.md. Do not build from this file.

# Build Brief: mirilkikani.com redesign ("six")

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
