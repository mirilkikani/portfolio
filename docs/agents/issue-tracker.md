# Issue tracker: Local Markdown

Issues and specs for this project live as markdown files in `.scratch/`.

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- The spec is `.scratch/<feature-slug>/spec.md`
- Tickets are one file each at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`, never one combined file
- State is a `Status:` line near the top of each file (`ready-for-agent`, `in-progress`, `done`)
- Comments append at the bottom under `## Comments`

## When a skill says "publish to the issue tracker"

Create a new file under `.scratch/<feature-slug>/` (create the folder if needed).

## When a skill says "fetch the ticket"

Read the file at the given path. Miril normally passes the path or the ticket number.
