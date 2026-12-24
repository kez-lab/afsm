# First-Use Input Refresh and Checkout Backend Boundary Evidence

Date: 2026-12-24

Repository baseline: `6d1229e23a4e357c14e09e4592933c4eaf33b139`

## Classification

This is preparation-maintenance and public-documentation evidence. It is not a
participant session and adds no human first-use result.

## Input Refresh

- Replaced the stale Stage 2 `README.md` and `CheckoutViewModel.kt` in
  `afsm-first-use-review-input-effect-free/` with the baseline sources (Maven
  Central `0.1.0` docs, `AfsmConfig`, and the `AfsmCommandScope` handler shape).
- Updated the bundle's source commit and facilitator record to the baseline and
  regenerated `MANIFEST.sha256` for all twelve listed files.
- Added `scripts/verify-first-use-input.sh`, which checks the manifest and every
  copied input against its current source file.
- Added the verification script as the first CI job step in
  `.github/workflows/ci.yml`, before any Gradle build.

## Public Documentation

- `docs/checkout-walkthrough.md` and `docs/checkout-walkthrough.ko.md` now state
  that the sample's `requestId` matching is local only: `CheckoutViewModel` does
  not pass `requestId` to `PaymentRepository.submitPayment`, and the repository
  does not provide remote deduplication or status lookup.
- `docs/restoration-command-ui-policy.md` and
  `docs/restoration-command-ui-policy.ko.md` now state that
  `PaymentStatusUnknown(requestId)` is a safety hold, not a recovery mechanism;
  production backends own idempotency and payment/order status resolution.
- Updated the `checkout-walkthrough` and `restoration-command-ui-policy` bundled
  entries in `docs/js/guide-data.js` from their Markdown sources.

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

- `bash -n scripts/verify-first-use-input.sh` passed.
- `./gradlew :sample-shop:verifyAfsmMmd --no-daemon --console=plain` passed.
- `git diff --check` passed.
- No Kotlin/API/runtime behavior changed; production module tests were not
  rerun for this documentation/input maintenance change.

## Boundary

The refreshed bundle passes preparation integrity and is ready for a controlled
no-AI human two-stage session. The 2026-12-24 AI review remains supporting
evidence only, and the long-term product goal still requires that human session
and a production-like pilot.
