# 6 — Before/after screenshots on UI PRs

**Branch:** `ci/6-pr-screenshots` · **Started:** 2026-12-19 · **Last touched:** 2026-12-19

## Next action

The owner merges the PR; then the same setup moves to the next repo with a UI.

## Plan

Done when the issue's list holds.

## Decisions

- 2026-12-19 — both sides are captured in the same CI run and compared, so there are no baseline images to keep in git.
- 2026-12-19 — images go to `refs/screenshots/pr-<n>`: GitHub has no API to attach an image to a comment, and a branch would clutter the list and every clone.
- 2026-12-19 — capture and posting are separate jobs, so npm packages never run beside a token that can write.
- 2026-12-19 — no new dependency: Playwright and the example content were already here.

- 2026-12-19 — small, faint differences are ignored: on CI the edges of rotated elements vary by up to 130 pixels between runs. An exact compare reported 5 screens on a PR that changed none.

- 2026-12-19 — Snake is left out until #9: its board size really does vary, a bug these screenshots found.

## Assumptions not yet verified

## Done

- Two local runs gave identical images for all 22; a test color change was found on exactly the 12 dark ones.

## Not verified
