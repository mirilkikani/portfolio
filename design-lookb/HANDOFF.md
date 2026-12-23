# Look B design handoff (23.12.2026)

This folder replaces the design direction in the root BRIEF.md and DESIGN.md (both older).

## Files
One `.html` (layout and exact styles) and one `.jpg` (how it should look) per screen.
Main = Home, Home-dark, Work, Work-Table, Work-Matrix, Work-SQL, Search, Stack, About,
Hiring, Contact, Datenschutz, and 6 case studies.

## Rules
- Change design and layout only. Text and numbers come from the current `src/`, unchanged.
- The HTML is a visual reference, not production code. Keep the existing Astro components and logic
  (LiveRadar, SqlConsole, CommandMenu, theme toggle, view switch, analytics).
- Laptop layout is designed (1440 px). Build responsive versions for tablet and phone too.
- Use real screenshots from `public/projects/` where the design has empty picture boxes.

## Tokens
Light: bg #F1EBDD, surface #E8E1D0, ink #1B1B1B, accent #E4572E, accent text #A8340C, dark card #161616
Dark: bg #121212, surface #1C1C1C, ink #F1EBDD, accent #FF7A4D, accent text #FF8A5E, dark card #000000
Fonts (in `public/fonts/`, link `/fonts/fonts.css`): Playfair Display 500 headings,
Space Grotesk 700 numbers, DM Mono 400 labels, Inter 400/500 text. No external font links.

## Behaviour
- Light and dark theme with the toggle.
- Home: 3D card stack. White = Stack, orange = Work, black = Hiring.
- Case studies: "On this page" menu is sticky and jumps to each section.
- Motion: calm. Keep the current scroll reveal, bar growth, page transition and hovers.
  Add a light tilt on project cards. No WebGL. Respect reduced motion.
