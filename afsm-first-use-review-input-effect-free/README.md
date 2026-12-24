# Effect-Free Checkout First-Use Input

Facilitator-only routing for the current two-stage Checkout review.

## Snapshot

- Source commit: `0728e2ac5f9c6dd4db0fdd98265ceb173e31524d`
- Re-prepared: 2026-12-25 (supersedes the 2026-12-24 snapshot)
- Stage 1: machine, generated graph, and transition tests only
- Stage 2: README, Checkout flow types, ViewModel, restoration, and Compose
  boundary
- Integrity: `MANIFEST.sha256`, verified together with source-copy parity by
  `./scripts/verify-first-use-input.sh` (also run in CI)

The 2026-12-25 refresh copied the first-`command` explanation in `README.md`
and the inline comment in `CheckoutStateMachine.kt` into the bundle and
regenerated the manifest. Behavior and generated graph are unchanged.

The 2026-12-24 refresh replaced the stale Stage 2 `README.md` and
`CheckoutViewModel.kt` (Maven Central `0.1.0` docs, `AfsmConfig` policy, and
`AfsmCommandScope` handler shape) and regenerated the manifest. When any copied
source file changes, re-copy it into this bundle and regenerate the manifest;
otherwise the verification script fails.

The older `afsm-blind-review-input/` directory is an immutable snapshot of the
pre-redesign Effect API used by the 2026-07-11 AI review. Do not substitute it
for this input.

## Release Order

1. Give the participant only `stage-1/`. Start timing when the first artifact
   opens. Do not expose this facilitator README, Stage 2, the repository wiki,
   or other source files.
2. Lock the eleven answers and Stage 1 ratings.
3. Give the participant `stage-2/` while keeping Stage 1 available. Start a new
   timer and keep the no-coaching rule.
4. Lock the eight answers and five Stage 2 ratings before debriefing.
5. Record the session with `facilitator-session-record.md`, then preserve the
   completed record and verbatim answers under a new immutable
   `raw/verification/YYYY-MM-DD-.../` directory.

For a strong isolation claim, copy each stage outside the Afsm checkout before
release or share it as a separate attachment. Opening these directories from
inside the repository is only folder-scoped input; the parent repository may
remain discoverable. Record the actual delivery method.

## Evidence Boundary

This directory proves only that a current, fixed participant input exists. It
is not a human result, does not prove that the redesign resolved the reported
problems, and does not satisfy the production-like pilot gate.
