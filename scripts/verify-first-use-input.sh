#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INPUT_DIR="$ROOT_DIR/afsm-first-use-review-input-effect-free"
FEATURE_DIR="sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout"

cd "$INPUT_DIR"
if command -v shasum >/dev/null 2>&1; then
  shasum -a 256 -c MANIFEST.sha256
elif command -v sha256sum >/dev/null 2>&1; then
  sha256sum -c MANIFEST.sha256
else
  echo "Missing shasum or sha256sum" >&2
  exit 1
fi

failures=0
check_copy() {
  local copy="$1" source="$2"
  if ! cmp -s "$INPUT_DIR/$copy" "$ROOT_DIR/$source"; then
    echo "FAIL: $copy differs from $source" >&2
    failures=$((failures + 1))
  fi
}

check_copy "stage-1/checkout-first-use-participant-task.md" \
  "docs/checkout-first-use-participant-task.md"
check_copy "stage-1/sample-shop/build/generated/afsm/mmd/CheckoutStateMachine.mmd" \
  "sample-shop/afsm-graph/CheckoutStateMachine.mmd"
check_copy "stage-1/sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachine.kt" \
  "$FEATURE_DIR/CheckoutStateMachine.kt"
check_copy "stage-1/sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt" \
  "sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt"

check_copy "stage-2/README.md" "README.md"
check_copy "stage-2/checkout-android-integration-participant-task.md" \
  "docs/checkout-android-integration-participant-task.md"
check_copy "stage-2/$FEATURE_DIR/CheckoutFlow.kt" "$FEATURE_DIR/CheckoutFlow.kt"
check_copy "stage-2/$FEATURE_DIR/CheckoutViewModel.kt" "$FEATURE_DIR/CheckoutViewModel.kt"
check_copy "stage-2/$FEATURE_DIR/CheckoutRestoration.kt" "$FEATURE_DIR/CheckoutRestoration.kt"
check_copy "stage-2/$FEATURE_DIR/CheckoutScreen.kt" "$FEATURE_DIR/CheckoutScreen.kt"

if [[ "$failures" -ne 0 ]]; then
  echo "First-use input is stale. Re-copy the listed source files into afsm-first-use-review-input-effect-free and regenerate MANIFEST.sha256." >&2
  exit 1
fi

echo "PASS: first-use input manifest and source-copy parity verified"
