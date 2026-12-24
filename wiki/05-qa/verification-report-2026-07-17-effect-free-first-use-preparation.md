---
title: Effect-Free First-Use Preparation 2026-07-17
updated: 2026-12-24
status: prepared-awaiting-human
---

# Effect-Free First-Use Preparation 2026-07-17

## Result

A two-stage, commit-pinned Checkout participant input is prepared for the
current Effect-free revision. Stage 1 preserves the comparable
machine/graph/tests comprehension task. Stage 2 separately tests Command
ownership, graph-purpose documentation, durable state-driven UI reaction, and
whether the sample still feels like a required MVI event architecture.

The manifest, source-copy parity, generated graph, question counts, zero-Effect
Stage 1 surface, zero-Event screen boundary, verb-named ViewModel methods, and
README reading contract all pass preparation checks.

## Evidence Boundary

This is a passed preparation gate, not a passed usability gate. No human
participant, timing, answers, ratings, or facilitator-intervention record exists
yet. It does not satisfy the controlled first-use or production-like pilot
requirements.

Raw evidence:
[Effect-free first-use preparation](../../raw/verification/2026-07-17-effect-free-first-use-preparation/README.md).

Participant input:
[`afsm-first-use-review-input-effect-free`](../../afsm-first-use-review-input-effect-free/README.md).

## Later Integrity and Refresh Notes (2026-12-24)

The manifest and snapshot status recorded here is from preparation time. On
2026-12-24, `MANIFEST.sha256` failed for two Stage 2 entries
(`stage-2/README.md`, `stage-2/.../CheckoutViewModel.kt`) changed by later
commits, and the snapshot README/ViewModel were stale relative to `main`. The
2026-12-24 lesson is preserved in
`raw/verification/2026-12-24-ai-first-use-review/README.md`.

The bundle has since been refreshed from `6d1229e`:
`stage-2/README.md` and `CheckoutViewModel.kt` match current docs/code,
`MANIFEST.sha256` was regenerated, and
`scripts/verify-first-use-input.sh` verifies the manifest plus every copied
source file; CI runs it before building. Public Checkout and restoration guides
now state the backend idempotency and `PaymentStatusUnknown` resolution
boundary. The refreshed preparation gate passes; no human result exists. See
`raw/verification/2026-12-24-first-use-input-refresh/README.md`.
