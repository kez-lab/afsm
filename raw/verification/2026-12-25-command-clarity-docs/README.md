# First-Command Explanation Documentation Refresh

Date: 2026-12-25

Source commit: `0728e2ac5f9c6dd4b0fdd98265ceb173e31524d`

## Classification

Documentation and example-comment change only. There is no DSL, public API,
runtime, sample behavior, or first-use human result change.

## Change

- Added an immediate comment and short explanation at the first
  `command(...) { ... }` block in the English/Korean READMEs, Getting Started,
  Modeling Rules, Auth/Checkout walkthroughs, Public API reference, examples
  guide, Sample Shop guide, documentation hub quickstart, and `use-afsm` skill
  reference.
- Updated the same point-of-use explanation in the compiled Draft quickstart,
  consumer smoke machine, and Auth/Checkout/ProductEditor sample state machines.
- The explanation states that the `command(...) { ... }` block records a
  `Command` value in the transition result; actual execution is performed by
  the `ViewModel`'s `commandHandler`.
- Kept `Command`, `command(...)`, and `commandHandler` vocabulary. No DSL
  rename or API shape was changed.
- Regenerated the affected bundled bilingual guide entries in
  `docs/js/guide-data.js`.
- Refreshed copied `README.md` and `CheckoutStateMachine.kt` in
  `afsm-first-use-review-input-effect-free/`, updated the bundle's recorded
  source commit to `0728e2a`, and regenerated `MANIFEST.sha256`.

## Verification

```text
$ ./scripts/verify-first-use-input.sh
./README.md: OK
./facilitator-session-record.md: OK
./stage-1/checkout-first-use-participant-task.md: OK
./stage-1/sample-shop/build/generated/afsm/mmd/CheckoutStateMachine.mmd: OK
./stage-1/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachine.kt: OK
./stage-1/sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt: OK
./stage-2/README.md: OK
./stage-2/checkout-android-integration-participant-task.md: OK
./stage-2/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutFlow.kt: OK
./stage-2/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutRestoration.kt: OK
./stage-2/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutScreen.kt: OK
./stage-2/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutViewModel.kt: OK
PASS: first-use input manifest and source-copy parity verified

$ node scripts/check-docs.mjs
PASS: initial language reset and all four example initializations
PASS: bundled guide data matches all 12 EN/KO Markdown sources
```

- `./gradlew :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest
  :sample-shop:verifyAfsmMmd --no-daemon --console=plain` — `BUILD SUCCESSFUL`.
- `./scripts/verify-consumer-smoke.sh --no-daemon --console=plain` — `BUILD
  SUCCESSFUL`.
- `git diff --check` passed.

## Boundary

This refresh only clarifies the existing command-recording boundary at the
first `command` block in public docs and examples. It does not decide whether
the wording is sufficient; the no-AI two-stage human session and
production-like pilot remain open product gates.
