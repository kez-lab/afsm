# Afsm Consumer Smoke

This is a separate Android Gradle build that verifies Afsm can be consumed from Maven Local without depending on repository project modules.

Run from the repository root:

```bash
./scripts/verify-consumer-smoke.sh
```

The script reads `afsmVersion` from the repository root `gradle.properties`,
publishes that version to Maven Local, passes it into this separate build as
`-PafsmVersion=...`, refreshes dependencies, and cleans this fixture before
compiling and generating graphs. That prevents the smoke test from accidentally
using older Maven Local artifacts or stale generated `.mmd` output after a
version bump.

The smoke build covers:

- `io.github.kez-lab:afsm-core`
- `io.github.kez-lab:afsm-runtime`
- `io.github.kez-lab:afsm-test`
- `io.github.kez-lab:afsm-viewmodel`
- `io.github.kez-lab:afsm-graph-ksp`
- `io.github.kez-lab.afsm.graph` Gradle plugin
- JUnit quickstart test dependency wiring
- Draft quickstart transition tests and Afsm test helpers from the Maven Local artifacts
- Draft ViewModel command-handler tests with `kotlinx-coroutines-test`
- Draft ViewModel main dispatcher rule wiring for `viewModelScope` tests
- Draft explicit initial state from `SavedStateHandle` tests
- Draft command failure policy coverage for unexpected handler exceptions
- Published-runtime diagnostic privacy coverage: the default command-failure
  record exposes safe code/type fields and has no raw Draft values
- Published `invoke` DSL, runtime phase-exit cancellation, and
  `assertCommandInvocations` coverage from a separate upload fixture
- A local ViewModel test fixture boundary: `afsm-test` supplies transition
  assertions, while dispatcher rules and fake repositories live in the
  consuming app's tests

It intentionally stays small. The goal is dependency, plugin, KSP, graph
generation, quickstart transition and ViewModel wiring behavior, and API
consumption verification, not sample app behavior coverage.

Current compatibility baseline:

- Gradle 9.1.0 (verified on Gradle JDK 25)
- JVM target 17
- Kotlin 2.3.21
- Android Gradle Plugin 8.13.2
- KSP 2.3.10
- compileSdk/targetSdk 36
- minSdk 23
