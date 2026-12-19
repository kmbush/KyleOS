# 11 — Architecture diagrams

**Branch:** `docs/11-architecture-diagrams` · **Started:** 2026-12-19 · **Last touched:** 2026-12-19

## Next action

The owner looks at both drawings in the PR, light and dark, then merges.

## Plan

Done when the issue's list holds.

## Decisions

- 2026-12-19 — the drawings go in the README, because this repo has no `ARCHITECTURE.md`. They replace its Mermaid chart, and the containers one replaces the chart in `docs/DESIGN.md`.
- 2026-12-19 — no third diagram: the deploy is one arrow in the context drawing.
- 2026-12-19 — left out to stay under nine shapes: the optional custom domain, the cache invalidation after a save, and the token check in front of the API. The README and `docs/DESIGN.md` say the last two in words.

## Assumptions not yet verified

## Done

- Every box and arrow traced to code.
- `docs/DESIGN.md` said the contact form is limited per IP, and that a Lambda puts uploads in S3. The code has one throttle shared by all callers, and the browser does the upload.
- Both checked in Chromium on light and dark pages at README width.

## Not verified

- Drawing on a Mac: rounding there could differ from CI's.
