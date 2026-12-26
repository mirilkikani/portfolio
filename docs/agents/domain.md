# Domain Docs

How the engineering skills read this project's domain docs.

## Before exploring, read these

- `GLOSSARY.md` at the root, or `GLOSSARY-MAP.md` if it exists (it points at one `GLOSSARY.md` per context; read the relevant ones).
- `docs/adr/`: ADRs that touch the area you are about to work in.

If they don't exist, carry on silently. `grill-me` creates them when terms or decisions get settled.

## Use the glossary's words

Name domain concepts (ticket titles, test names, proposals) exactly as `GLOSSARY.md` defines them. Don't drift to words it lists under `_Avoid_`. A needed concept missing from the glossary is a gap: note it.

## Flag ADR conflicts

If your output contradicts an ADR, say so openly:
> _Contradicts ADR-0007 (…), but worth reopening because…_
