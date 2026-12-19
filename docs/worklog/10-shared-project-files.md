# 10 — Shared project files

**Branch:** `chore/10-shared-project-files` · **Started:** 2026-12-19 · **Last touched:** 2026-12-19

## Next action

The owner checks `.github/risk-paths` and the failure list in `REVIEW.md`, merges, then sets the required checks and the name pattern.

## Plan

Done when the issue's list holds.

## Decisions

- 2026-12-19 — no `docs/adr/`: decisions already live in `docs/DESIGN.md`. No `screenshots/` folder either: this repo's captures are in `apps/web/screenshots/`.
- 2026-12-19 — `docs/REVIEW_GATE.md` stays the full checklist. `REVIEW.md` adds what could hurt this site, and the list of paths the size check skips.
- 2026-12-19 — `scripts/ci/screenshots.sh` takes the shared copy. It began here and was tuned after runs in another repo: a few strong pixels, or differences under 1%, no longer count.
- 2026-12-19 — the screenshots workflow also runs when its script or its own file changes.
- 2026-12-19 — `*.example.*` files are high risk, because the leak check skips them.
- 2026-12-19 — `CLAUDE.md` said the repo is private, that work goes phase by phase, and that Phase 3 waits for answers. All three were out of date, so they are gone.

## Assumptions not yet verified

## Done

- The checks in `CLAUDE.md` pass, and two screenshot runs gave 22 matching images.
- 30 sample changes through `scripts/ci/risk.sh` got the label meant for them.

## Not verified

- The risk label: its workflow only runs once it is on `main`.
