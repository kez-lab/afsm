# Afsm Release Readiness

Afsm `0.1.0` is published on **Maven Central** and verified through both the
local release gate and external Maven Central consumption
(`./scripts/verify-central-release.sh 0.1.0`).

## Local release gate

```bash
./scripts/verify-release-local.sh --no-daemon
```

This gate verifies:

- core, runtime, test, ViewModel, KSP, and graph-plugin tests,
- sample compilation, feature tests, and `.mmd` generation,
- binary API dumps,
- Maven Local publication,
- a clean separate Android build consuming published artifacts,
- Draft quickstart transition and ViewModel wiring behavior,
- command failure diagnostics and privacy defaults,
- phase-owned invocation cancellation from an external consumer.

Hosted CI runs library, graph-plugin, sample, API, graph-baseline, and Maven
Local consumer checks on pushes and pull requests. This local release gate
additionally verifies Maven Local publication and the clean consumer build, and
remains the authoritative publication gate.

## Current artifacts

```kotlin
implementation("io.github.kez-lab:afsm-core:0.1.0")
implementation("io.github.kez-lab:afsm-runtime:0.1.0")
implementation("io.github.kez-lab:afsm-viewmodel:0.1.0")
testImplementation("io.github.kez-lab:afsm-test:0.1.0")
```

Graph tooling:

```kotlin
plugins {
    id("com.google.devtools.ksp")
    id("io.github.kez-lab.afsm.graph") version "0.1.0"
}
```

The plugin aligns `afsm-graph-ksp` with its own Afsm version.

## Compatibility baseline

| Item | Version |
|---|---|
| Gradle | 9.1.0 |
| Gradle execution JDK | 25 (verified with Android Studio JBR 25.0.2) |
| JVM bytecode target | 17 |
| Kotlin | 2.3.21 |
| Android Gradle Plugin | 8.13.2 |
| KSP | 2.3.10 |
| compileSdk / targetSdk | 36 |
| minSdk | 23 |

## What repository verification does not prove

Green builds prove implementation consistency. They do not prove first-use
comprehension, team adoption value, or production pilot outcomes.

The 2026-07-17 relayed human feedback is useful directional evidence but lacks
the participant/task/timing metadata required to count as a controlled
first-use session. The prior constrained AI review also remains AI evidence.

Before claiming product-goal completion, run:

1. a controlled no-coaching
   [Checkout flow-comprehension task](checkout-first-use-participant-task.md)
   followed by the separately timed
   [Android-boundary task](checkout-android-integration-participant-task.md)
   against the commit-pinned current Effect-free revision,
2. the canonical
   [production-like pilot protocol](../wiki/06-project/production-like-pilot-protocol.md)
   with a real Android feature and comparator.

## Internal pilot contract

- Assign an engineering owner.
- Choose a complex flow, not a trivial screen.
- Record baseline comprehension/review evidence.
- Pre-register success and stop criteria.
- Keep Afsm isolated to a feature module for rollback.
- Run the pilot app tests and this repository gate before upgrading.

## Public release automation

`v<version>` is released only through the manual
[Maven Central workflow](../.github/workflows/release.yml). It runs the local
release gate, signs every published file, uploads a Central Portal bundle with
automatic publishing, then compiles the separate consumer against Maven
Central with `mavenLocal()` disabled.

The workflow requires the protected `maven-central` environment to provide
`CENTRAL_USERNAME`, `CENTRAL_PASSWORD`, `SIGNING_KEY`, and `SIGNING_PASSWORD`.
The GPG public key must be discoverable by Maven Central before the first
release. Artifact versions are immutable after publication.
