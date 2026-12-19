# Contributing

1. Start from an issue that says what is wrong, where, and when it is done.
2. Branch off `main`: `feat/`, `fix/`, `chore/`, `docs/`, `security/` or `ci/`, then the issue number and
   a short name.
3. Commit as `type: what changed`. No AI trailers.
4. Follow `CONVENTIONS.md`, and run the checks listed in `CLAUDE.md`.
5. Open a PR and fill in its template. Keep it to one concern; over 1,000 reviewable lines fails the
   size check.

CI labels each PR with its size and its risk. `.github/risk-paths` holds the paths behind the risk
label, and `REVIEW.md` the review rules. The maintainer merges.
