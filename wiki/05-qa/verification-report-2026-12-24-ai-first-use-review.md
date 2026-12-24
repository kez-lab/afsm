---
title: Checkout First-Use AI Review 2026-12-24
updated: 2026-12-24
status: ai-review-passed-human-still-required
---

# Checkout First-Use AI Review 2026-12-24

## Result

One constrained AI review of the current Effect-free two-stage Checkout input
(OpenCode agent, model `opencode/deepseek-v4.1-flash-free`, DeepSeek V4.1
Flash 1214 Free) scored Stage 1 `11/11` with no critical misconception and
recorded Stage 2 answers consistent with the evaluation checks. Timings:
Stage 1 ~27 seconds, Stage 2 ~71 seconds.

**Method limitation:** the same agent read the protocol/rubric (including the
Stage 2 gate) after locking Stage 1 and before opening Stage 2, violating the
private-rubric rule. Stage 1 is the usable comprehension datapoint (with
disclosed prior wiki-sync exposure); Stage 2 is rubric-exposed and only an
informational read-through.

Raw evidence:
[Checkout First-Use AI Review Evidence](../../raw/verification/2026-12-24-ai-first-use-review/README.md),
with locked verbatim answers in
[`stage-1-answers.md`](../../raw/verification/2026-12-24-ai-first-use-review/stage-1-answers.md)
and
[`stage-2-answers.md`](../../raw/verification/2026-12-24-ai-first-use-review/stage-2-answers.md).

## What It Supports

- The current Effect-free artifacts expose initialization, main/failure/retry
  paths, request-id stale-result protection, `Handled`/`Ignored`/`Invalid`
  decision policy, restoration-only `PaymentStatusUnknown`, and durable
  `Completed(orderId)` with no separate one-shot completion output.
- Stage 2 answers were consistent with the Command-ownership, result-Event,
  zero-Event screen, state-driven route, and graph/machine/tests checks, but
  the same agent had already read the rubric, so this is not clean Stage 2
  evidence.
- The graph/machine/tests roles were understood as complementary, not
  substitute documentation.

## Findings

1. **Pinned-input integrity defect.** `afsm-first-use-review-input-effect-free/MANIFEST.sha256`
   no longer verifies: `stage-2/README.md` and
   `stage-2/.../CheckoutViewModel.kt` were changed after preparation by
   commits `c72437c` and `682b9ca` without regenerating the manifest, and no
   script/CI check guards the bundle. The preparation report's all-twelve-pass
   claim is stale.
2. **Stale Stage 2 snapshot.** Pinned Stage 2 README/ViewModel predate the
   `0.1.0` docs, `AfsmConfig` failure policy/`commandContext` guidance, and the
   `AfsmCommandScope` handler shape now on `main`. Re-prepare the input and
   verify its manifest before any human session.
3. **Repeated DSL hesitations.** `command { ... }` execution-vs-declaration,
   transition payload visibility of prior `updateData`, and presence of
   contract type declarations in the review unit remain first-read
   hesitations. Tests resolved them correctly; keep as hypotheses for the
   human session, not accepted redesign requirements.
4. **Public doc gap (accepted documentation finding).** The sample does not
   pass the machine `requestId` into `PaymentRepository.submitPayment`, and
   `PaymentStatusUnknown` has no in-machine resolution path. The wiki
   restoration experiment already states that production needs an idempotent
   backend or order-store status query, but public Checkout docs should state
   that unknown-payment resolution and remote idempotency are backend
   responsibilities, not proven by the sample.

## Follow-Up (2026-12-24)

The pinned input was refreshed and its manifest/source-copy parity is now
verified by `scripts/verify-first-use-input.sh` in CI, so the integrity defect
above no longer applies to the current bundle. Public Checkout and restoration
guides now document the backend idempotency and unknown-status resolution
boundary. See
`raw/verification/2026-12-24-first-use-input-refresh/README.md`. This follow-up
does not change the AI evidence boundary or satisfy the human gate.

## Follow-Up (2026-12-25)

The repeated `command { ... }` hesitation is addressed at point of use: public
English/Korean docs, bundled guides, and compiled/sample examples now explain at
the first `command(...) { ... }` block that it records a `Command` value and the
`ViewModel`'s `commandHandler` executes actual work. Vocabulary and runtime
remain unchanged; see `raw/verification/2026-12-25-command-clarity-docs/README.md`.
This does not satisfy the human first-use gate.

## Boundary

This is a prompt-constrained AI review with non-zero prior exposure (the agent
synced the wiki/docs earlier in the same session), rubric exposure before
Stage 2, and parallel file-read timing that is not comparable to a human. It
does not satisfy the human first-use gate or the production-like pilot. A
no-AI Android developer session on a freshly prepared, manifest-verified input
is still required; even a clean AI Stage 2 would need a separate fresh session
without rubric access.
