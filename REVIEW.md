# Review rules

For people and AI reviewers. Review against the version on `main`, not the PR's own copy.

## What failure looks like here

- An account ID, ARN, bucket name, endpoint, domain, email address or real content in a tracked file. The
  repo is public, so a revert doesn't undo it, and CI doesn't scan `docs/` or `*.example.*` files.
- A `PUT /content` that saves without the schema check, or a schema that no longer fits the live document.
  A bad document stops the site from starting for everyone.
- A deploy or Terraform change that overwrites `content.json` or the uploaded images, turns off bucket
  versioning, or replaces a bucket, the user pool or the distribution. Merging applies it at once.
- A write route without the JWT authorizer, self-signup turned on, or MFA no longer required.
- A token in `localStorage`, a cookie or a log.
- A wider IAM policy, deploy-role trust, bucket policy or CORS origin, or `id-token: write` on a job that
  doesn't need it.
- Weaker abuse limits: the API throttles, the contact form's honeypot, or the upload's type, prefix or
  expiry. The contact form sends email, and anyone can call it.
- The site tied to one AWS account, so a fork can't deploy.

`docs/REVIEW_GATE.md` is the full checklist: code quality, match with the design, tests and licenses.

## Findings

- Every finding names a file and line. The summary starts with a count.
- Flag the kind of bug once and list every instance. Never repost a finding.
- After round 2, review only the new diff. After round 3, stop and rethink the approach.
- Every finding is fixed, or resolved with a reason.
- If the repo has `docs/architecture/`: a new app, package, data store or outside service with no change
  to a diagram is Important.
- One concern per PR. A refactor mixed with a feature, or drive-by formatting, is Important.

## Tests

- Tests check behavior through public interfaces, not private details.
- Each test name states the behavior it checks.
- A changed assertion needs a stated reason. One that changes along with the source is Important
  unless the issue says the behavior should change.
- A test that is skipped, deleted or loosened needs a linked issue.
- A test that can't fail is a finding, not coverage. For each new test, name the bug it would catch.

## Paths to skip

Not reviewed line by line, and not counted by the size check (`scripts/ci/pr-size.sh`), which reads
this list: one glob per bullet, in backticks.

- `docs/worklog/**`
- `docs/architecture/*.svg`
