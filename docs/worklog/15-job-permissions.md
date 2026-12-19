# 15 — Give each job only the permissions it uses

**Branch:** `ci/15-job-permissions` · **Started:** 2026-12-19 · **Last touched:** 2026-12-19

## Next action

The owner merges, then checks that the deploy run on `main` still signs in to AWS.

## Plan

Done when the workflow defaults to `contents: read` and only `plan` and `deploy` have `id-token: write`.

## Decisions

- 2026-12-19 — the role's trust in `infra/oidc.tf` is unchanged: this PR is the workflow only, so there is nothing for Terraform to apply.

## Not verified

- The `deploy` job: it only runs on `main`.
