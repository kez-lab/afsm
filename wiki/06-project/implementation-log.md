---
title: Implementation Log
updated: 2026-07-25
---

# Implementation Log

## [2026-07-13] Command result dispatcher naming

Change:

- Renamed the second `AfsmCommandHandler.handle` parameter from `dispatch` to
  `dispatchEvent` and made the runtime call it by name.
- Added a named-argument compile check so the public Kotlin source name cannot
  silently drift back.
- Migrated maintained sample, consumer, test, README, walkthrough, public API,
  and canonical Wiki examples while leaving `AfsmHost.dispatch(event)` intact.

Verification:

```bash
./gradlew :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest \
  :sample-shop:testDebugUnitTest --no-daemon
./gradlew :afsm-runtime:apiDump --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Command-result direction is explicit at first read. The JVM binary API dump
  remains unchanged, while Kotlin named calls now expose `dispatchEvent`.
  Runtime behavior, API checks, Maven Local publication, and the clean external
  consumer build all pass.

## [2026-07-13] Conditional-only case DSL

Change:

- Made `case` require a read-only condition and reserved it for graph-visible
  alternatives.
- Changed direct event-scope `updateData`, `command`, `effect`, and
  `transitionTo` statements to accumulate into one unconditional branch.
- Added direct event-scope `command`, removed the conditional/label parameters
  from direct `updateData`, and rejected handlers that mix direct actions with
  `case`, `ignore`, or `invalid` decisions.
- Migrated maintained sample, external consumer, tests, README files, and public
  guides away from anonymous unconditional cases.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest --no-daemon
./gradlew :sample-shop:generateAfsmMmd --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Direct event actions now read and execute as one branch. The generated Auth,
  Checkout, and ProductEditor graph hashes are byte-for-byte unchanged from the
  pre-migration versions. API validation, Maven Local publication, and the clean
  external consumer build all pass through the full release gate.

## [2026-05-26] No-command marker API

Change:

- Added `AfsmNoCommand` to `afsm-core` for machines that never emit
  host-executed work.
- Added core compile checks and an external `consumer-smoke` ViewModel-hosted
  machine that uses `AfsmNoCommand` from Maven Local artifacts.
- Updated beginner and public API docs to present `AfsmNoCommand` alongside
  `AfsmNoEffect`.
- Added the new public marker to `CHANGELOG.md`.

Verification:

```bash
./gradlew :afsm-core:test :afsm-core:apiCheck --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- No-command machines no longer need feature-owned empty command sealed
  interfaces.

## [2026-05-25] invalid transition testing boundary

Change:

- Clarified that `assertInvalid()` belongs in pure machine tests, where
  `machine.transition(...)` returns an inspectable `Invalid` decision.
- Documented that hosted invalid transitions follow
  `AfsmInvalidTransitionPolicy`, with `Throw` as the default runtime behavior.
- Updated README runtime policy wording and modeling rules to connect invalid
  tests, ignored events, and host policy.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers are less likely to copy impossible-flow
  assertions into ViewModel happy-path tests and be surprised by host failures.

## [2026-05-25] ViewModel main dispatcher test rule

Change:

- Replaced repeated `Dispatchers.setMain/resetMain` blocks in the external
  Draft ViewModel consumer tests with a local `MainDispatcherRule`.
- Updated testing and getting-started docs to show the reusable rule pattern
  for `viewModelScope` tests.
- Updated consumer-smoke and release-readiness docs to describe the verified
  dispatcher-rule path.

Verification:

```bash
ANDROID_HOME="$(sed -n 's/^sdk.dir=//p' local.properties | tail -n 1)" ./gradlew -p consumer-smoke :app:testDebugUnitTest --tests 'afsm.consumer.smoke.DraftViewModelTest' --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- First-time Android developers can copy one focused ViewModel test shape
  instead of repeating dispatcher setup in every test body.

## [2026-05-25] render state boundary guidance

Change:

- Added first-use guidance that starts tiny Draft screens with direct
  `DraftState` rendering.
- Documented the trigger for adding a feature-owned render state: repeated
  phase branching, UI action inference, terminal-field hiding, or duplicated
  `phase + data` interpretation in Compose.
- Linked the guidance to existing Auth and Checkout render-state examples.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now have a concrete boundary between the
  machine's Android-facing state and optional UI render models.

## [2026-05-25] no-effect Compose route quickstart bridge

Change:

- Added a getting-started section that connects the no-effect Draft ViewModel
  to a normal Compose route with `collectAsStateWithLifecycle()`.
- Clarified that `afsm-compose` is not needed until a route collects real
  one-shot effects.
- Updated README and the example catalog so the first-use path includes route
  state collection after ViewModel wiring.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now see the first UI handoff before studying
  effect collection or the larger sample routes.

## [2026-05-25] SavedStateHandle initial state quickstart bridge

Change:

- Added an executable `SavedStateHandle` to explicit `DraftState` helper in the
  external `consumer-smoke` quickstart mirror.
- Let `DraftViewModel` accept an explicit initial state while keeping
  `DraftViewModel(repository)` as the default beginner path.
- Added a consumer-smoke ViewModel test proving a restored title seeds
  `Editing` state without starting repository work.
- Updated getting-started, testing, README, consumer-smoke, and release
  readiness docs to make the dynamic initial-state path concrete.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- First-time Android developers now have a tested bridge from
  `SavedStateHandle`/navigation inputs to `afsmHost(machine, initialState)`,
  before they need to study the larger Checkout walkthrough.

## [2026-05-25] first effect onboarding bridge

Change:

- Added a getting-started section for the first migration from `AfsmNoEffect`
  to a real feature `Effect` type.
- Documented the exact handoff from machine effect emission to ViewModel
  `Flow<Effect>` exposure and route-level `CollectAfsmEffects(...)`
  collection.
- Clarified in testing docs that effect emission should be asserted as a pure
  transition before Compose collection is wired.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now have a direct next step after the no-effect
  Draft machine when a screen later needs optional navigation, snackbar, or
  close-screen behavior.

## [2026-05-03] afsm-core minimal Kotlin skeleton

Change:

- Added Gradle root project and wrapper.
- Added `afsm-core` Kotlin/JVM module.
- Implemented v2 core public types in package `afsm.core`.
- Added compile-check source for signup and login flows.

Verification:

```bash
./gradlew :afsm-core:compileTestKotlin --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- `AfsmTransition<S, C, F>` compiles cleanly with screen-local typealiases.
- `AfsmNoEffect` compiles cleanly as a sealed no-effect marker.
- Runtime, ViewModel, and test helper modules are not implemented yet.

## [2026-05-09] afsm-runtime minimal dispatch loop

Change:

- Added `afsm-runtime` Kotlin/JVM module.
- Added coroutine runtime dependency.
- Implemented `AfsmHost`, `AfsmCommandHandler`, `AfsmConfig`, `AfsmEffectDelivery`, invalid transition policy, diagnostics, and logger.
- Added tests for FIFO dispatch, non-reentrant command-dispatched events, state/effect/command order, `Stayed`, `Ignored`, and `Invalid` behavior.

Verification:

```bash
./gradlew :afsm-runtime:test --no-daemon
./gradlew test --no-daemon
./gradlew test --warning-mode all --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- `afsm-runtime` is viable as a low-coupling coroutine module.
- Android ViewModel integration should be a thin wrapper over `AfsmHost`, not part of runtime.

## [2026-05-09] afsm-viewmodel thin helper

Change:

- Added `afsm-viewmodel` Android library module.
- Added `ViewModel.afsmHost(...)`.
- Wired `AfsmHost` to AndroidX `viewModelScope`.
- Added ViewModel usage tests that model the developer-facing adapter code.
- Updated Gradle wrapper to `8.11.1` and added Android Gradle Plugin `8.10.1` for the Android library module.
- Enabled AndroidX through `gradle.properties`.

Verification:

```bash
./gradlew :afsm-viewmodel:testDebugUnitTest --no-daemon
./gradlew test --no-daemon
./gradlew test --warning-mode all --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- The ViewModel integration can stay as a thin extension function.
- The natural ViewModel usage shape is `private val host = afsmHost(...)`, `val state = host.state`, `val effects = host.effects`, and `fun onEvent(event) = host.dispatch(event)`.

## [2026-05-09] sample-shop reference app

Change:

- Added `:sample-shop` Android application module.
- Added Compose Material 3, Navigation Compose, Lifecycle Compose, Room, and KSP dependencies.
- Added Room entities/DAOs/database for users, products, favorites, reviews, and orders.
- Added repository layer and manual `ShopAppContainer`.
- Added Afsm-backed auth flow.
- Added Afsm-backed checkout flow with mock payment failure and retry.
- Added ordinary ViewModel + Flow screens for catalog, product registration, product detail, likes, review registration, and review list.
- Added state machine tests for auth and checkout.
- Added `docs/sample-shop-afsm-guide.md`.
- Increased Gradle JVM heap for app module builds.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest :sample-shop:assembleDebug --warning-mode all --no-daemon
./gradlew test :sample-shop:assembleDebug --warning-mode all --no-daemon
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- `ViewModel.afsmHost(...)` remains readable in real Android ViewModels.
- Afsm is useful for auth and checkout retry flows.
- Ordinary ViewModel + Flow remains preferable for simple Room-backed data screens.

## [2026-05-09] sample-shop sealed FSM rewrite and Android smoke verification

Change:

- Rewrote auth from flat `AuthState` to sealed phases: `Editing`, `Submitting`, and `Authenticated`.
- Added `AuthForm` so text inputs are context data updated by self-transitions.
- Replaced product registration's ordinary ViewModel with an Afsm-backed state machine.
- Added product registration phases for draft saving, mock image upload, review rejection, resubmission, approval, publishing, and completion.
- Added `ProductEditorStateMachineTest`.
- Updated sample documentation and wiki pages.
- Added raw Android CLI verification evidence under `raw/verification/2026-05-09-sample-shop-fsm-smoke/`.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --no-daemon
./gradlew test :sample-shop:assembleDebug --warning-mode all --no-daemon
android run --device=emulator-5556 --apks="/Users/kwak-euijin/Documents/New project 2/sample-shop/build/outputs/apk/debug/sample-shop-debug.apk" --activity=.MainActivity
android layout --device=emulator-5556 --pretty --output=...
```

Result:

```text
BUILD SUCCESSFUL
Android CLI smoke journey PASSED
```

Conclusion:

- The reference app now better separates self-transitions from phase transitions.
- Product registration is the clearest current demonstration of Afsm value.

## [2026-05-09] v3 topology-first API design note

Change:

- Added `wiki/03-engineering/afsm-v3-topology-first-api.md`.
- Compared current v2 ProductEditor reducer implementation with a possible `transition<From, Event, To>` topology-first API.
- Documented graph generation implications and prototype plan.

Verification:

```bash
git diff --check
```

Conclusion:

- v2 should remain the low-level reducer-style engine.
- v3 should be explored as an optional graph-friendly authoring layer before any implementation commitment.

## [2026-05-09] v3 terminology and transition action design note

Change:

- Added `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`.
- Clarified that `Command` is a transition action/output, not another event.
- Defined naming policy for `State`, `Event`, transition action, and `Effect`.
- Documented ProductEditor rename candidates such as `ImageUploadInProgress` plus `StartImageUpload`.

Verification:

```bash
git diff --check
```

Conclusion:

- Afsm can keep normal state-machine semantics while emitting host-executed actions during transitions.
- The next ProductEditor refactor should prove whether clearer names reduce the need for a DSL before graph generation work continues.

## [2026-05-09] ProductEditor transition action naming cleanup

Change:

- Renamed ProductEditor phase states from `UploadingImages`, `SubmittingForReview`, and `Publishing` to `ImageUploadInProgress`, `ReviewSubmissionInProgress`, and `PublishInProgress`.
- Renamed ProductEditor commands from `UploadImages`, `SubmitForReview`, and `PublishProduct` to `StartImageUpload`, `StartReviewSubmission`, and `StartProductPublish`.
- Updated ProductEditor tests and sample documentation.
- Added Android CLI regression evidence under `raw/verification/2026-05-09-product-editor-transition-action-rename-smoke/`.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --no-daemon
./gradlew test :sample-shop:assembleDebug --warning-mode all --no-daemon
android run --device=emulator-5556 --apks="/Users/kwak-euijin/Documents/New project 2/sample-shop/build/outputs/apk/debug/sample-shop-debug.apk" --activity=.MainActivity
android layout --device=emulator-5556 --pretty --output=...
android screen capture --output=...
```

Result:

```text
BUILD SUCCESSFUL
Android CLI smoke journey PASSED
```

Conclusion:

- The naming policy improves code readability without changing ProductEditor behavior.
- The plain Kotlin `when (state)` implementation remains understandable after the terminology cleanup.

## [2026-05-09] v3 topology-first API correction

Change:

- Revised `wiki/03-engineering/afsm-v3-topology-first-api.md` after CEO feedback that the pseudo API still looked like v2 result assembly.
- Replaced the recommended v3 shape from `transition<From, Event, To> { goTo(state, commands, effects) }` to a `from<FromState> { on<Event>().to<ToState>() }` topology companion.
- Kept runtime behavior in plain Kotlin typed receiver functions.

Verification:

```bash
git diff --check
```

Conclusion:

- This intermediate from-state-scoped direction was later superseded by the typed-handler convention, and then by the phased-state profile.
- Graph generation remains a topology metadata concern, while transition execution can remain readable Kotlin code.

## [2026-05-09] v3 typed-handler API correction

Change:

- Revised `wiki/03-engineering/afsm-v3-topology-first-api.md` again after CEO feedback that the previous `from/on/to` correction still introduced a DSL-like authoring surface.
- Documented the preferred v3 direction as plain Kotlin `when` plus concrete State/Event handler signatures.
- Documented that `FromState` and `Event` should come from handler parameters, while `ToState` should come from the `transitionTo` state argument or optional `transitionTo<ToState>`.

Verification:

```bash
git diff --check
```

Conclusion:

- v3 should not require a DSL as the main authoring style.
- This typed-handler direction was later superseded by the phased-state profile, where reducers call `transitionTo(Phase)` and entry policy hides context assembly.

## [2026-05-09] v3 canonical synthesis cleanup

Change:

- Rewrote `wiki/03-engineering/afsm-v3-topology-first-api.md` into a canonical current-direction page titled `Afsm v3 Typed Handler API`.
- Updated `wiki/03-engineering/afsm-v3-terminology-transition-actions.md` to point at the canonical v3 direction.
- Consolidated the accepted direction around plain Kotlin `when`, concrete State/Event handlers, and `transitionTo` next-state extraction.
- Moved rejected `transition<From, Event, To>`, `from/on/to`, and `goTo` ideas into a short `Superseded Ideas` section.
- Added canonical synthesis rules to `AGENTS.md` and `wiki/07-llm/wiki-maintenance-guide.md`.

Verification:

```bash
git diff --check
```

Conclusion:

- Future agents should read the v3 page as the current answer, not reconstruct the answer from previous corrections.
- Design corrections should update canonical synthesis pages directly before appending supporting history.
- The `Afsm v3 Typed Handler API` content was later superseded by `Afsm v3 Phased State API`, and then by `Afsm v3 Executable DSL`.

## [2026-05-09] afsm-core phased-state API spike

Change:

- Added `AfsmPhasedState`, `AfsmPhaseEntry`, `AfsmPhaseEntryPolicy`, and `AfsmPhasedTransitionScope` to `afsm-core`.
- Added `Afsm.phased(state, event, entryPolicy)` as the scope factory.
- Added scope functions for `transitionTo(Phase)`, `updateContext`, `stay`, `ignore`, and `invalid`.
- Added `AfsmPhasedCompileCheckTest` with a ProductEditor-like flow to validate compile ergonomics and behavior.
- Added `kotlin("test-junit5")` to `afsm-core` test dependencies so core API spikes can have executable tests instead of compile-only checks.

Verification:

```bash
./gradlew :afsm-core:compileTestKotlin
./gradlew :afsm-core:test
./gradlew :afsm-core:check :afsm-runtime:test
```

Conclusion:

- `transitionTo(Phase)` works when reducer code runs inside `AfsmPhasedTransitionScope`.
- `PhaseEntryPolicy` can hide context assembly and emit commands from the next context.
- `updateContext { ... }` requires a dedicated single-lambda overload for Kotlin trailing-lambda ergonomics.
- The next proof should apply the phased profile to the real ProductEditor sample before treating the API as stable.

## [2026-05-09] AfsmPhasedStateMachine helper spike

Change:

- Added `AfsmPhasedStateMachine<S, P, X, E, C, F>` to `afsm-core`.
- The helper implements `AfsmStateMachine` and creates `AfsmPhasedTransitionScope` internally.
- Refactored the ProductEditor-like compile check so feature code no longer calls `Afsm.phased(state, event, entryPolicy)` directly.
- Added a focused test that verifies the helper still exposes normal `AfsmStateMachine` behavior while hiding scope creation.

Verification:

```bash
./gradlew :afsm-core:compileTestKotlin
./gradlew :afsm-core:check :afsm-runtime:test
```

Conclusion:

- The desired shape is feasible: reducer code can call `transitionTo(Phase)` directly inside the helper-managed scope.
- Raw type verbosity still exists at the class declaration, so feature-local typealiases or future type reduction remain important.
- The helper introduces inheritance; this should be tested against a real ProductEditor refactor before deciding it is the public recommendation.

## [2026-05-09] ProductEditor phased-state helper spike

Change:

- Refactored real `sample-shop` ProductEditor from sealed state classes carrying `ProductDraft` into `ProductEditorState = ProductEditorPhase + ProductEditorContext`.
- Kept meaningful flow states as phases, including `SavingDraft` and `DraftSaved`.
- Moved `ProductDraft` and validation error data into `ProductEditorContext`.
- Updated reducers to call `transitionTo(ProductEditorPhase.X)` instead of assembling full state objects.
- Added `ProductEditorPhaseEntryPolicy` to update context and emit save/upload/review/publish commands on phase entry.
- Updated ProductEditor UI and tests to consume `state.phase` plus `state.context`.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest'
```

Result:

```text
BUILD SUCCESSFUL
```

Conclusion:

- The helper can make ProductEditor reducer code read more like a state diagram.
- The failed intermediate `saveStatus` context flag shape was rejected because it hid flow states and degraded state-machine readability.
- The remaining API issue is how much `phase/context` boilerplate should be exposed to Android UI code and public documentation.

## [2026-05-09] v3 executable DSL planning

Change:

- Added `wiki/03-engineering/afsm-v3-executable-dsl.md` as the new canonical v3 direction.
- Marked the previous phased-state v3 page as superseded history.
- Updated terminology, current state, open questions, and decision log to reflect the shift from `when + PhaseEntryPolicy` to a scoped executable DSL.
- Added ProductEditor pseudo implementation showing `state`, `on`, `guard`, `updateContext`, `onEnter`, `action`, `effect`, and `transitionTo`.
- Added an implementation plan for a Kotlin compile spike, interpreter spike, graph exporter, ProductEditor migration, and public API naming decision.

Verification:

```bash
git diff --check
```

Conclusion:

- Afsm v3 should make the machine definition itself executable and graphable.
- The next engineering step is a small `afsm-core` or isolated test spike that validates Kotlin DSL ergonomics before changing sample-shop runtime code.

## [2026-05-09] Afsm executable DSL core spike

Change:

- Added `AfsmMachine<P, X, E, A, F>` and `AfsmSnapshot<P, X>` to `afsm-core`.
- Added a minimal executable DSL builder/interpreter with `afsmMachine`, `initial`, `state`, `on`, `onEnter`, `guard`, `otherwise`, `updateContext`, `transitionTo`, `action`, and `effect`.
- Added a ProductEditor-like DSL test proving phase transitions, context assignment, entry actions, typed payload phase access, guard fallback, and effect-only stayed transitions.

Verification:

```bash
./gradlew :afsm-core:compileTestKotlin --no-daemon
./gradlew :afsm-core:test --no-daemon
```

Conclusion:

- The executable DSL direction is viable in Kotlin without source-scanning or a separate graph-only definition.
- The current spike is not public API-final because graph metadata/export, exit actions, duplicate handler validation, and ProductEditor migration remain unresolved.

## [2026-05-09] Afsm executable DSL topology spike

Change:

- Added `AfsmTopology`, `AfsmTopologyState`, `AfsmTopologyTransition`, and `AfsmTopology.toMmd()`.
- Added `AfsmMachine.topology`.
- Refined the executable DSL so event branches are graphable at build time through `transitionTo(...)`, `transitionTo<PayloadPhase>(phase = { ... })`, `stay(...)`, and `otherwise(...)`.
- Updated the ProductEditor-like DSL test to verify Mermaid/topology export without executing sample events.

Verification:

```bash
./gradlew :afsm-core:compileTestKotlin --no-daemon
./gradlew :afsm-core:test --no-daemon
```

Conclusion:

- The executable DSL can now be both runtime behavior and graph source without source scanning or sample-state fixtures.
- Topology currently records state/event edges only; action labels, guard labels, entry rendering, and duplicate declaration diagnostics remain future work.

## [2026-05-09] ProductEditor executable DSL migration

Change:

- Migrated `sample-shop` ProductEditor from `AfsmPhasedStateMachine` and `ProductEditorPhaseEntryPolicy` to the executable DSL.
- Kept the Android-facing state shape as `ProductEditorState = ProductEditorPhase + ProductEditorContext`.
- Wrapped the DSL `AfsmMachine<ProductEditorPhase, ProductEditorContext, ...>` inside `ProductEditorStateMachine` so the existing `AfsmHost` integration still receives `AfsmStateMachine<ProductEditorState, ...>`.
- Added ProductEditor topology assertions and updated sample/wiki documentation.

Verification:

```bash
./gradlew :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --no-daemon
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --no-daemon
```

Conclusion:

- The executable DSL is now validated in a real Android sample flow, not only an isolated core test.
- The next verification gap is Android CLI smoke testing the product registration journey after the migration.

## [2026-05-09] ProductEditor executable DSL Android smoke

Change:

- Ran Android CLI smoke verification against the ProductEditor executable DSL migration.
- Captured layout JSON and annotated screenshots under `raw/verification/2026-05-09-product-editor-executable-dsl-smoke/`.
- Added a QA report linking the evidence.

Verification:

```bash
./gradlew :sample-shop:assembleDebug --no-daemon
android run --device=emulator-5556 --apks=sample-shop/build/outputs/apk/debug/sample-shop-debug.apk --activity=.MainActivity
android layout --device=emulator-5556 --pretty --output=...
android screen capture --annotate --output=...
```

Conclusion:

- The migrated ProductEditor flow works on device through register, draft entry, first rejection, resubmission, approval, publish, and return to catalog.

## [2026-05-09] Afsm DSL API cleanup and `.mmd` generation

Change:

- Removed the superseded phased helper surface from `afsm-core`, including `AfsmPhasedStateMachine` and `Afsm.phased(...)`.
- Renamed the context mutation DSL from `assign` to `updateContext`.
- Renamed the event branch receiver from `AfsmEventBuilder` to `AfsmEventBranchScope` and the transition receiver from `AfsmEventScope` to `AfsmTransitionScope`.
- Replaced `AfsmTopology.toMermaidStateDiagram()` with `AfsmTopology.toMmd()`.
- Added `:sample-shop:generateAfsmMmd`, which generates `sample-shop/build/generated/afsm/mmd/ProductEditorStateMachine.mmd` from the real ProductEditor machine topology.

Verification:

```bash
./gradlew :afsm-core:test --no-daemon
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorMmdExportTest' --no-daemon
./gradlew :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The current public-ish v3 surface is smaller and closer to the user's requested model: executable DSL first, automatic `.mmd` artifact generation, and no phased helper inheritance API.

## [2026-05-09] KSP `.mmd` generation design

Change:

- Added a design for KSP-based automatic `.mmd` generation across multiple Afsm state machines.
- Chose `@AfsmGraph` on `StateMachine` classes as the MVP registration model.
- Added `AfsmGraphSource` as the topology contract for graphable state-machine classes.
- Chose generated registry plus compiled topology execution instead of KSP static DSL parsing.
- Documented MVP registry generation and future Gradle plugin path.

Verification:

- Design-only change; no code verification required.

Conclusion:

- The next implementation spike should add `AfsmGraph`/`AfsmGraphSource`, add `afsm-graph-ksp`, generate a registry from annotated state-machine classes, and replace ProductEditor-only sample generation with registry-driven generation.

## [2026-05-09] KSP `.mmd` generation implementation slice

Change:

- Added graph API types to `afsm-core`: `AfsmGraph`, `AfsmGraphSource`, `AfsmGraphEntry`, `AfsmGraphRegistry`, and `AfsmMmdWriter`.
- Added `afsm-graph-ksp` with `AfsmGraphProcessorProvider` and `AfsmGraphProcessor`.
- The processor discovers `@AfsmGraph` state-machine classes, validates `AfsmStateMachine`/`AfsmGraphSource` conformance and no-required-arg construction, then generates `afsm.generated.AfsmGeneratedGraphRegistry`.
- Annotated `ProductEditorStateMachine` and changed sample `.mmd` export to use the generated registry instead of directly constructing ProductEditor.

Verification:

```bash
./gradlew :afsm-core:test :afsm-graph-ksp:test --no-daemon
./gradlew :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The first KSP loop is working end to end. The remaining proof is to add a second graphable state machine without duplicating topology by hand.

## [2026-05-09] Executable DSL ignore and invalid branches

Change:

- Added `ignore(reason = ...)` and `invalid(reason = ...)` branches to `AfsmEventBranchScope`.
- These branches preserve `AfsmDecision.Ignored` and `AfsmDecision.Invalid` without adding topology edges.
- Added core DSL tests proving the decision behavior and no-edge topology behavior.

Verification:

```bash
./gradlew :afsm-core:test --no-daemon
```

Conclusion:

- The DSL can now migrate existing reducers that distinguish ignored events from invalid transitions without polluting the state diagram.

## [2026-05-09] Auth executable DSL graph migration

Change:

- Migrated `AuthStateMachine` from a `when` reducer to the executable DSL.
- Kept `AuthState` as the Android-facing sealed state while using internal `AuthPhase + AuthContext` for graphable DSL execution.
- Annotated `AuthStateMachine` with `@AfsmGraph`.
- Verified generated registry discovery for both `AuthStateMachine` and `ProductEditorStateMachine`.
- `generateAfsmMmd` now writes both `AuthStateMachine.mmd` and `ProductEditorStateMachine.mmd`.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.auth.AuthStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorMmdExportTest' :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The KSP graph pipeline now proves multiple real state-machine classes without hand-maintained topology duplicates.

## [2026-05-09] Afsm statechart naming and adapter cleanup

Change:

- Renamed the current executable DSL concept from `AfsmMachine` to `AfsmStateChart`.
- Renamed `AfsmSnapshot` to `AfsmChartState` so the phase/context pair reads as state, not as a persistence snapshot.
- Removed the old `AfsmMachine`, `afsmMachine`, and `AfsmSnapshot` names from the current spike API so IDE completion only exposes the statechart terminology.
- Added `AfsmStateChartMachine`, an adapter base that maps one Android-facing state to `AfsmChartState<Phase, Context>` and forwards topology automatically.
- Updated Auth and ProductEditor to use `AfsmStateChartMachine`, removing repeated `topology` forwarding and reducing exposed generic lists through feature-local chart typealiases.
- Clarified `ignore(...)` as an intentional handled no-op, not a replacement for omitted invalid transitions.

Verification:

```bash
./gradlew :afsm-core:test :afsm-graph-ksp:test :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.auth.AuthStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorMmdExportTest' :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The current API now separates host-facing `AfsmStateMachine` from DSL-built `AfsmStateChart`, while keeping Android usage centered on one screen state.

## [2026-05-10] AfsmState phase/context model validation

Change:

- Added `AfsmState<P, X>` as the standard public phase/context state data class in `afsm-core`.
- Deprecated `AfsmChartState<P, X>` as a compatibility alias to `AfsmState<P, X>`.
- Changed `AfsmStateChart` to implement both `AfsmStateMachine<AfsmState<P, X>, E, A, F>` and `AfsmGraphSource`.
- Updated the executable DSL interpreter to use `AfsmState` directly.
- Migrated ProductEditor to `typealias ProductEditorState = AfsmState<ProductEditorPhase, ProductEditorContext>`.
- Replaced the ProductEditor chart adapter mapping with direct chart delegation in `ProductEditorStateMachine`.
- Updated Auth and core DSL tests away from deprecated `AfsmChartState` references.

Verification:

```bash
./gradlew :sample-shop:compileDebugKotlin --no-daemon
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The standard `AfsmState<Phase, Context>` model compiles and reduces ProductEditor boilerplate without breaking runtime behavior or `.mmd` graph generation.
- Kotlin typealiases cannot have same-named default factories, so feature samples should use lower-case factories such as `productEditorState()` for default state construction.
- Custom sealed Android-facing states remain possible through `AfsmStateChartMachine`; ProductEditor now demonstrates the simpler direct state path.

## [2026-05-10] Afsm API hardening loop

Change:

- Added `AfsmReducer<S, E, C, F>` and changed `AfsmHost` / `ViewModel.afsmHost(...)` to use `reducer`.
- Added `AfsmMachine<P, X, E, C, F>` as the DSL-built executable machine name.
- Kept deprecated compatibility aliases for `AfsmStateMachine`, `AfsmStateChart`, `afsmStateChart`, and `AfsmStateChartMachine`.
- Renamed DSL output calls from `action(...)` to `command(...)` in core tests and sample state machines.
- Added flat `onExit` support with deterministic `onExit -> transition block -> onEnter` ordering.
- Added `AfsmDefinitionException` and build-time DSL validation for missing initial state declarations, duplicate state/event declarations, and undeclared transition targets.
- Expanded `AfsmTopologyTransition` with guard, command, effect, transition kind, and fallback metadata.
- Added `AfsmCommandFailurePolicy` plus runtime diagnostics for command-handler failures; cancellation exceptions are rethrown.
- Kept command cancellation explicit in feature commands/events; the runtime does not cancel commands automatically when later events arrive.
- Updated KSP graph validation to require `AfsmReducer` plus `AfsmGraphSource`.
- Migrated Auth, ProductEditor, Checkout, runtime tests, and ViewModel tests to the new names.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest --stacktrace
./gradlew :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --stacktrace
```

Conclusion:

- The hardened API compiles through core/runtime/ViewModel modules and real sample-shop usage.
- Generated graphs still come from the compiled machine topology and are written to `sample-shop/build/generated/afsm/mmd/`.

## [2026-05-11] Public API alias removal and README

Change:

- Removed pre-release compatibility aliases: `AfsmStateMachine`, `AfsmStateChart`, `afsmStateChart`, `AfsmStateChartMachine`, and `AfsmChartState`.
- Added root `README.md` with module overview, reducer example, machine DSL example, ViewModel integration, graph generation, runtime policies, and verification commands.
- Added `docs/afsm-public-api.md` as the current API reference.
- Updated canonical wiki pages away from the removed names where they describe current architecture.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --stacktrace
```

Conclusion:

- New public-facing docs now teach the final pre-release vocabulary and the codebase compiles without the removed aliases.

## [2026-05-11] Maven local publication setup

Change:

- Added common pre-release `group = "io.github.afsm"` and `version = "0.1.0-SNAPSHOT"`.
- Added `maven-publish` publications for `afsm-core`, `afsm-runtime`, `afsm-graph-ksp`, and `afsm-viewmodel`.
- JVM modules publish jars, sources jars, javadoc jars, POMs, and Gradle module metadata.
- `afsm-viewmodel` publishes the Android `release` AAR with sources.
- Updated public docs with local Maven coordinates.

Verification:

```bash
./gradlew publishToMavenLocal --stacktrace
```

Conclusion:

- Local Maven publication succeeds for all library modules; remote publication still needs license, SCM, signing, and final coordinate decisions.

## [2026-05-11] Maven Local consumer smoke

Change:

- Added `consumer-smoke`, a separate Android Gradle build that resolves Afsm only from Maven Local.
- Added a small consumer ViewModel using `ViewModel.afsmHost(...)`, an `AfsmMachine`, a command handler, and `@AfsmGraph` KSP generation.
- Added `scripts/verify-consumer-smoke.sh` to publish local artifacts and compile the consumer build.
- Updated public docs with the consumer smoke release gate.

Verification:

```bash
./scripts/verify-consumer-smoke.sh
```

Conclusion:

- Afsm's current Maven Local artifacts are consumable by an external Android library build, including the Android ViewModel AAR and KSP graph processor.

## [2026-05-11] Release readiness warning triage

Change:

- Investigated `publishToMavenLocal --warning-mode all`.
- Added `docs/release-readiness.md` with the current release gate, remaining product decisions, engineering gates, and known warning policy.

Verification:

```bash
./gradlew publishToMavenLocal --warning-mode all
./gradlew :afsm-runtime:generatePomFileForMavenPublication --warning-mode all --stacktrace
```

Conclusion:

- The remaining Gradle deprecation warning is emitted from Kotlin Gradle plugin POM rewriting for a project dependency, not from direct Afsm build-script usage.
- Current policy is to track it as a Kotlin/Gradle compatibility item and re-check during plugin upgrades rather than weakening publication metadata.

## [2026-05-11] Kotlin explicit API gate

Change:

- Enabled Kotlin `explicitApi()` for `afsm-core`, `afsm-runtime`, `afsm-viewmodel`, and `afsm-graph-ksp`.
- Updated release readiness documentation to mark explicit API mode as part of the current local release gate.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-runtime:compileKotlin :afsm-graph-ksp:compileKotlin :afsm-viewmodel:compileDebugKotlin --stacktrace
```

Conclusion:

- Existing Afsm public declarations already satisfy explicit API requirements.
- Binary API validation remains the next stronger public API stability gate.

## [2026-05-11] Binary API validation gate

Change:

- Added JetBrains binary compatibility validator `0.18.1` to the root build.
- Excluded `sample-shop` from API validation.
- Generated API dumps for `afsm-core`, `afsm-runtime`, `afsm-viewmodel`, and `afsm-graph-ksp`.
- Removed unnecessary ABI exposure for `AfsmEventBranchScope.addDecisionBranch` and `afsmLabelForValue`.
- Updated release docs to include `apiCheck`.

Verification:

```bash
./gradlew apiDump --stacktrace
./gradlew apiCheck --stacktrace
```

Conclusion:

- Public ABI is now tracked before the first public release.
- Remaining `@PublishedApi internal` DSL helpers are intentional ABI support for inline/reified DSL entry points.

## [2026-05-11] Pre-release changelog

Change:

- Added `CHANGELOG.md` with an initial `0.1.0 - Unreleased` entry.
- Linked the changelog from `README.md`.
- Removed the changelog item from the remaining engineering gates in `docs/release-readiness.md`.

Verification:

```bash
git diff --check
```

Conclusion:

- Public release notes now have a durable place before the first published artifact.

## [2026-05-11] Contribution guardrails

Change:

- Added `CONTRIBUTING.md` with engineering principles, development flow, test integrity policy, public API change policy, verification commands, and documentation rules.
- Linked contribution guidance from `README.md`.
- Added contribution guide alignment to release readiness.

Verification:

```bash
git diff --check
```

Conclusion:

- The project now has a public rule set that matches the user's TDD/spec-first expectations and release gate.

## [2026-05-11] One-command local release verification

Change:

- Added `scripts/verify-release-local.sh` as the canonical local release gate.
- Updated README, release readiness docs, and contribution docs to point to the one-command gate.

Verification:

```bash
./scripts/verify-release-local.sh
```

Conclusion:

- Release-facing verification is now harder to run partially by accident.

## [2026-05-11] Maven publication metadata audit

Change:

- Inspected generated Maven Local POMs for `afsm-core`, `afsm-runtime`, `afsm-viewmodel`, and `afsm-graph-ksp`.
- Documented current metadata status in `docs/release-readiness.md`.

Verification:

```bash
sed -n '1,220p' ~/.m2/repository/io/github/afsm/afsm-core/0.1.0-SNAPSHOT/afsm-core-0.1.0-SNAPSHOT.pom
sed -n '1,260p' ~/.m2/repository/io/github/afsm/afsm-runtime/0.1.0-SNAPSHOT/afsm-runtime-0.1.0-SNAPSHOT.pom
sed -n '1,260p' ~/.m2/repository/io/github/afsm/afsm-viewmodel/0.1.0-SNAPSHOT/afsm-viewmodel-0.1.0-SNAPSHOT.pom
sed -n '1,220p' ~/.m2/repository/io/github/afsm/afsm-graph-ksp/0.1.0-SNAPSHOT/afsm-graph-ksp-0.1.0-SNAPSHOT.pom
```

Conclusion:

- POM packaging and internal dependency coordinates are correct for local consumption.
- URL, license, SCM, and developer metadata are intentionally blocked on product ownership decisions.

## [2026-05-11] ProductEditor submit transition readability cleanup

Change:

- Removed the `submitDraft(...)` event-branch helper from `ProductEditorStateMachine`.
- Inlined submit/resubmit `transitionTo(...)` branches in `EditingDraft`, `DraftSaved`, and `Rejected`.
- Kept only context transformation helperization through `normalizeDraftForSubmit()`.
- Updated sample guide and sample wiki guidance to keep graph-relevant transitions visible in event branches.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --stacktrace
```

Conclusion:

- ProductEditor remains behaviorally equivalent while making phase movement easier to read directly from the DSL machine body.

## [2026-05-11] ProductEditor guarded transition cleanup

Change:

- Changed invalid `SubmitClicked` handling from `DraftSaved` to use `otherwise` instead of a second guarded `transitionTo`.
- Kept valid submit as the single phase-changing branch to `ImageUploadInProgress`.
- Display validation errors while in `DraftSaved` so the stayed invalid branch is visible to the user.
- Added unit coverage for invalid submit from a saved draft.
- Updated sample guide and wiki guidance to avoid competing `transitionTo` branches for validation failure.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --stacktrace
```

Conclusion:

- The sample now better communicates the intended Afsm style: success transitions move phases; validation failure is a handled stayed branch.

## [2026-05-11] Afsm DSL KDoc expansion

Change:

- Expanded KDoc for the public Afsm executable DSL in `AfsmMachineDsl.kt`.
- Documented type parameter roles for phase, context, event, command, and effect.
- Documented runtime parameters such as `phase`, `guard`, `block`, `updateContext`, `command`, and `effect`.
- Documented topology-only metadata parameters such as `guardLabel`, `commandLabels`, and `effectLabels`.
- Clarified branch ordering, `otherwise`, `ignore`, `invalid`, and `onExit -> transition block -> onEnter` execution order.

Verification:

```bash
./gradlew :afsm-core:test apiCheck --stacktrace
```

Conclusion:

- The DSL source now explains the public API directly at the call site without changing binary API.

## [2026-05-11] AfsmMachineAdapter removal

Change:

- Removed `AfsmMachineAdapter` from `afsm-core`.
- Migrated Auth from a custom sealed `AuthState` plus adapter mapping to `typealias AuthState = AfsmState<AuthPhase, AuthContext>`.
- Updated Auth ViewModel initial state, Auth transition tests, public docs, changelog, and wiki guidance.
- Moved the authenticated `UserSession` into the `Authenticated` phase payload and cleared Auth form context on success so password input is not retained.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
./gradlew :afsm-core:apiDump --no-daemon
```

Conclusion:

- Auth and ProductEditor now both demonstrate the direct `AfsmState<Phase, Context>` path, removing the last sample need for an adapter base.

## [2026-05-11] AfsmState factory spike

Change:

- Spiked a core `AfsmStateFactory` / `afsmStateFactory(...)` API locally against Auth and ProductEditor.
- Verified that the callable factory shape can preserve `authState()` / `productEditorState()` call sites.
- Rejected the API before keeping it because singleton phase type inference required explicit `<Phase, Context>` arguments and the public API cost outweighed the small local boilerplate reduction.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
```

Conclusion:

- Continue using small feature-local factory functions for default `AfsmState<Phase, Context>` construction.

## [2026-05-11] AfsmGraphReducer feature-boundary cleanup

Change:

- Added `AfsmGraphReducer<S, E, C, F>` to `afsm-core`.
- Made `AfsmMachine<P, X, E, C, F>` extend `AfsmGraphReducer<AfsmState<P, X>, E, C, F>`.
- Refactored Auth/ProductEditor state machines from no-arg classes to singleton objects.
- Changed Auth/ProductEditor machine aliases from five-parameter `AfsmMachine<Phase, Context, Event, Command, Effect>` aliases to four-parameter `AfsmGraphReducer<State, Event, Command, Effect>` aliases.
- Updated ViewModels to use `StateMachine.initialState` and the singleton reducer object.
- Updated consumer smoke to use `AfsmGraphReducer`.
- Kept KSP validation on the underlying `AfsmReducer + AfsmGraphSource` supertypes because KSP does not reliably expose `AfsmGraphReducer` through typealias declarations.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --warning-mode all --no-daemon
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd apiCheck --warning-mode all --no-daemon
./gradlew :sample-shop:assembleDebug --warning-mode all --no-daemon
./scripts/verify-release-local.sh
git diff --check
```

Conclusion:

- The feature-boundary code now reads in terms of screen state instead of repeating the internal phase/context split, while preserving graph generation and runtime behavior.
- The full local release gate still passes after the API cleanup, including Maven Local publication and the external `consumer-smoke` compile/KSP check.

## [2026-05-11] Public API usability hardening pass

Change:

- Recorded the five-perspective public API usability review in the meetings wiki.
- Added `ViewModel.afsmHost(machine = ...)` for graphable machines.
- Updated Auth, ProductEditor, and consumer smoke ViewModels to use the machine overload.
- Changed `AfsmHost` command handling so commands remain sequential but no longer block event reduction.
- Added `AfsmHost.tryDispatch(event)`.
- Bounded the default event queue with `AfsmConfig.eventQueueCapacity = 64`.
- Changed the default invalid transition policy to `Throw`.
- Rewrote README onboarding around the `afsmMachine { ... }` happy path.

Verification:

```bash
./gradlew --stop && ./gradlew :afsm-runtime:clean :afsm-runtime:test --no-daemon
./gradlew :afsm-viewmodel:compileDebugKotlin :sample-shop:compileDebugKotlin --no-daemon
./gradlew :afsm-runtime:apiDump :afsm-viewmodel:apiDump --no-daemon
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest :sample-shop:testDebugUnitTest :sample-shop:compileDebugKotlin --warning-mode all --no-daemon
./gradlew :sample-shop:generateAfsmMmd apiCheck :sample-shop:assembleDebug --warning-mode all --no-daemon
./scripts/verify-release-local.sh
```

Conclusion:

- The standard ViewModel setup is shorter and easier to read.
- Runtime semantics are safer for Android UI responsiveness.
- The full local release gate passes after the docs/API updates, including API validation, sample APK assembly, Maven Local publication, and external consumer smoke.

## [2026-05-11] Public API usability hardening pass v2

Change:

- Added `afsm-compose` with `CollectAfsmEffects(...)` and migrated sample-shop routes away from repeated lifecycle effect collection code.
- Removed the pre-release `AfsmGraphReducer` public name.
- Introduced `AfsmMachine<S, E, C, F>` as the graphable feature-boundary API and `AfsmPhaseMachine<P, X, E, C, F>` as the DSL-built phase/context API.
- Added `ViewModel.afsmHost(machine = ..., initialState = ...)` for dynamic initial state while keeping graph metadata.
- Added `AfsmConfig.commandQueueCapacity` and validation for invalid queue capacities.
- Updated Checkout to use payment request ids and ignore stale command results.
- Enriched topology/MMD output with initial state, entry/exit command/effect labels, and `AfsmMmdOptions.Flow` / `Full`.
- Rewrote public README onboarding and added `docs/testing-guide.md`.
- Updated API dumps and release/consumer documentation.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest :afsm-compose:compileDebugKotlin :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
./gradlew apiDump --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all
```

Conclusion:

- The public API now has a simpler first-contact vocabulary: `AfsmReducer`, `AfsmMachine`, `AfsmPhaseMachine`, `AfsmState`, `AfsmTransition`, `Command`, and optional `Effect`.
- The full local release gate passes after the usability hardening pass, including Maven Local publication and the external consumer smoke compile/KSP check.

## [2026-05-14] Afsm adoption hardening loop

Change:

- Ran a second 10-agent Android developer review and CTO synthesis.
- Added `AfsmDslMarker`.
- Refactored `afsm-core` DSL internals so `addState`, `addBranch`, `addEventDefinition`, and `afsmLabelForClass` no longer appear in the public API dump.
- Changed `AfsmTransition` from public data-class construction to factory-based construction.
- Split `ViewModel.afsmHost(machine = ..., initialState = ...)` from the custom `reducer = ..., initialState = ...` escape hatch.
- Guarded completed Checkout against duplicate pay/retry events and rendered completion state.
- Hardened graph `.mmd` output paths in both `AfsmMmdWriter` and the KSP processor.
- Added `docs/modeling-rules.md` and linked it from README/sample docs.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
./gradlew :sample-shop:testDebugUnitTest :sample-shop:compileDebugKotlin --warning-mode all --no-daemon
./gradlew :afsm-core:test :afsm-graph-ksp:test :sample-shop:generateAfsmMmd apiCheck --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all
```

Conclusion:

- The P0 public ABI leak is fixed and the local release gate still passes.
- Afsm is more credible for internal beta, but runtime pressure tests, restoration/effect policy, graph compile-testing, and Checkout graphability remain before public OSS/stable release.

## [2026-05-14] Runtime pressure and effect lifecycle hardening

Change:

- Added `AfsmCommandQueueOverflowException`.
- Changed accepted command enqueueing from suspending `send` to fail-fast `trySend`.
- Documented command queue overflow behavior in README, public API docs, modeling rules, and runtime wiki.
- Added runtime tests for command queue overflow and default no-replay effect delivery.

Verification:

```bash
./gradlew :afsm-runtime:test --warning-mode all --no-daemon
./gradlew :afsm-runtime:apiDump --warning-mode all --no-daemon
./gradlew apiCheck --warning-mode all --no-daemon
```

Conclusion:

- Afsm now surfaces command pressure as an explicit runtime error rather than risking an event-loop stall.
- Superseded follow-up: command-result event overflow was later resolved by
  `AfsmEventQueueOverflowException` in the 2026-05-20 hardening pass.

## [2026-05-14] Restoration, effect, and command policy guide

Change:

- Added `docs/restoration-effect-command-policy.md`.
- Documented restoreable state versus runtime work, `onEnter` restoration safety, best-effort effects, state-plus-acknowledgement UI work, command result events, request ids, explicit cancellation, and queue pressure.
- Linked the guide from README, public API docs, modeling rules, and sample-shop guide.

Verification:

```bash
./scripts/verify-release-local.sh --warning-mode all
```

Conclusion:

- The pre-release docs now give Android developers a concrete policy for the lifecycle and command questions that were blocking broad adoption confidence.

## [2026-05-14] Graphable Checkout and curated examples

Change:

- Converted Checkout from a custom `AfsmReducer` escape hatch to a graphable `AfsmMachine`.
- Split Checkout into `CheckoutPhase + CheckoutContext` with `CheckoutState = AfsmState<CheckoutPhase, CheckoutContext>`.
- Added `CheckoutRenderState` and `CheckoutState.toRenderState()` so Compose rendering does not need to know every internal phase.
- Annotated `CheckoutStateMachine` with `@AfsmGraph`, producing `CheckoutStateMachine.mmd`.
- Added tests for Checkout topology and updated payment retry/stale-result tests for the phase/context model.
- Added `docs/examples.md` and `docs/checkout-walkthrough.md`.
- Updated README, modeling rules, sample guide, testing guide, and wiki pages to make Auth -> Checkout -> ProductEditor the public example ladder.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest :sample-shop:compileDebugKotlin :sample-shop:generateAfsmMmd --warning-mode all --no-daemon
```

Conclusion:

- Checkout is now the mid-size adoption example for dynamic initial state, loading, retry, stale command results, durable completion, optional effects, and generated state diagrams.

## [2026-05-14] Dedicated walkthroughs for all primary examples

Change:

- Added `docs/auth-walkthrough.md`.
- Added `docs/product-editor-walkthrough.md`.
- Updated `docs/examples.md`, README, and sample guide so Auth, Checkout, and ProductEditor each have a dedicated public walkthrough.

Verification:

```bash
./scripts/verify-release-local.sh --warning-mode all
```

Conclusion:

- The primary examples are now curated as a complete onboarding set rather than being buried inside the sample app guide.

## [2026-05-16] GitHub-facing README and CI

Change:

- Added `.github/workflows/ci.yml`.
- Added README status badges, internal-beta status, quickstart commands, and clearer GitHub first-screen positioning.
- Updated `docs/release-readiness.md` with the private GitHub repo, CI workflow, and badge visibility note.
- Updated `CONTRIBUTING.md` and `CHANGELOG.md`.
- Updated verification scripts so additional Gradle arguments such as `--warning-mode all` are forwarded to all underlying Gradle invocations.

Verification:

```bash
./scripts/verify-release-local.sh --warning-mode all
```

Conclusion:

- The GitHub README now communicates current maturity and the fastest validation path.
- CI and local release verification now share the same command.

## [2026-05-19] Six-agent usability hardening loop

Change:

- Ran six Android-developer usability reviews, implemented the high-signal
  feedback, then ran six post-change reviews.
- Added `state(phase)` and `state<PayloadPhase>()` no-block DSL convenience.
- Updated README first-use onboarding and minimal Draft naming.
- Added `docs/graph-generation.md`.
- Moved Auth screen rendering to `AuthRenderState` and explicit authenticated
  render state.
- Added Checkout `primaryAction` render state and kept payment-in-progress
  button visible.
- Clarified ProductEditor transition execution order and beta adoption policy.
- Updated `CHANGELOG.md`, public API docs, sample guide, example catalog, and
  wiki meeting notes.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
./gradlew :afsm-core:apiDump --warning-mode all --no-daemon
./gradlew apiCheck --warning-mode all --no-daemon
./gradlew :sample-shop:generateAfsmMmd :sample-shop:assembleDebug --warning-mode all --no-daemon
```

Conclusion:

- The first-use path is lighter, sample UI boundaries are more consistent, and
  graph setup is better documented. The next major usability target is a
  first-class graph-generation Gradle plugin.

## [2026-05-19] Graph plugin and ProductEditor render-state loop

Change:

- Added the `afsm-graph-gradle-plugin` included build and Gradle plugin
  artifact with plugin id `io.github.afsm.graph`.
- The graph plugin generates a JUnit4-compatible `AfsmGeneratedMmdExportTest`,
  reuses the selected Android unit-test variant classpath, wires
  `afsm.mmd.outputDir`, and registers `generateAfsmMmd` as a dedicated graph
  export `Test` task.
- Removed the hand-written `ProductEditorMmdExportTest`; sample graph
  generation is now plugin-driven.
- Updated `consumer-smoke` so an external Maven Local Android build applies the
  published graph plugin and runs `:app:generateAfsmMmd`.
- Added `ProductEditorRenderState` plus primary/secondary UI actions so
  `ProductEditorScreen` no longer branches on internal `ProductEditorPhase`.
- Added sample graph registry coverage so Auth, Checkout, and ProductEditor
  graph registration cannot silently regress.
- Hid draft fields in ProductEditor published render state and added render
  mapping tests for rejected, processing, and published UI states.
- Updated release/docs/wiki guidance to make the graph plugin the preferred
  graph-generation path.

Verification:

```bash
./gradlew -p afsm-graph-gradle-plugin clean test --warning-mode all --no-daemon
./gradlew :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
./gradlew :sample-shop:generateAfsmMmd --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The most visible graph-generation boilerplate is now library-owned instead of
  app-owned.
- `generateAfsmMmd` no longer runs the whole app unit-test suite and does not
  force JUnit Platform on existing Android tests.
- The next graph hardening target is processor compile-testing and plugin
  functional tests.

## [2026-05-19] Graph tooling verification hardening

Change:

- Ran a fourth six-agent Android developer review round focused on graph
  plugin/KSP trustworthiness.
- Added `afsm-graph-ksp` functional tests that run a real Kotlin/KSP fixture
  and verify generated registry output plus invalid annotation diagnostics.
- Added `afsm-graph-gradle-plugin` TestKit functional tests for Android
  app/library modules, missing KSP plugin messaging, normal unit-test
  separation, and no-registry `generateAfsmMmd` messaging.
- Removed direct AGP DSL type references from the graph Gradle plugin to avoid
  plugin classloader fragility.
- Made the generated graph export test reflection-based, excluded it from
  ordinary Android unit-test execution, and kept graph generation behind the
  dedicated `generateAfsmMmd` task.
- Updated consumer smoke to assert the generated `.mmd` file exists, starts
  with `stateDiagram-v2`, and contains representative transition lines.

Verification:

```bash
./gradlew :afsm-graph-ksp:test --warning-mode all --no-daemon
./gradlew -p afsm-graph-gradle-plugin test --warning-mode all --no-daemon
./gradlew :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --warning-mode all --no-daemon
```

Conclusion:

- Graph generation now has executable coverage for both processor contracts and
  Gradle plugin UX.
- The next graph-tooling work should focus on multi-variant/multi-module policy
  rather than adding more public API.

## [2026-05-20] Version alignment and command-result pressure hardening

Change:

- Ran a fifth six-agent Android developer usability review focused on external
  setup, public API complexity, graph plugin version behavior, runtime pressure,
  and sample adoption boundaries.
- Moved the shared pre-release version to `gradle.properties` as `afsmVersion`.
- Updated the graph Gradle plugin so its default `afsm-graph-ksp` processor
  coordinate is generated from the shared Afsm version.
- Updated `consumer-smoke` and `verify-consumer-smoke.sh` so the separate build
  verifies the root `afsmVersion` instead of hardcoded stale Maven Local
  coordinates.
- Added fail-fast command-result event overflow handling through
  `AfsmEventQueueOverflowException`, while dropping and logging closed-host
  command results as lifecycle completion.
- Added the `docs/examples.md` adoption decision table to make Auth a syntax
  tutorial and Checkout/ProductEditor the stronger Afsm proof cases.
- Added README Maven Local pilot setup snippets based on `consumer-smoke`.
- Post-review fixes forced `consumer-smoke` to clean and refresh dependencies,
  corrected app-consumer README plugin snippets, corrected the graph setup
  block label, and changed closed-host command result handling to logged drops
  instead of overflow errors.

Verification:

```bash
./gradlew :afsm-runtime:test --tests afsm.runtime.AfsmHostTest.'command result event overflow fails fast instead of suspending command processing' --warning-mode all --no-daemon
./gradlew :afsm-runtime:test --tests "afsm.runtime.AfsmHostTest.command result event after host close is dropped as lifecycle completion" --warning-mode all --no-daemon
./gradlew :afsm-runtime:apiDump --warning-mode all --no-daemon
./gradlew -p afsm-graph-gradle-plugin test --warning-mode all --no-daemon
./gradlew :afsm-runtime:test --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The current hardening pass closes two concrete false-positive/stall risks:
  stale local artifact verification and suspended command-result dispatch.
  The full local release gate passes with the existing documented Gradle
  deprecation warning from Kotlin POM rewriting.

## [2026-05-21] Case-oriented DSL usability pass

Change:

- Added named `case(label, condition = ...) { ... }` event branches to the
  executable DSL.
- Simplified DSL-level `transitionTo(...)` so it only declares phase changes.
- Removed DSL-level `stay(...)` and `otherwise(...)` from the public source
  surface.
- Kept context mutation under `updateContext(...)`, including an overload for
  `updateContext { context, event -> ... }` when event payload is needed.
- Migrated Auth, Checkout, ProductEditor, README, public API docs, walkthroughs,
  and `consumer-smoke` to the case-oriented style.
- Updated API dumps and canonical wiki/decision pages.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
./gradlew :afsm-core:apiCheck --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The graphable DSL no longer requires Android developers to learn `stay` or
  `otherwise` for normal usage.
- `transitionTo` now reads as phase change only, while named cases carry
  conditions, context updates, commands, effects, and graph labels.

## [2026-05-21] Public condition terminology cleanup

Change:

- Renamed `AfsmTopologyTransition.guardLabel` to `conditionLabel`.
- Renamed optional `ignore`/`invalid` branch parameters from `guard` to
  `condition`.
- Updated sample expectations and canonical docs so DSL source, topology
  metadata, and `.mmd` labels use one term.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-core:compileTestKotlin :sample-shop:compileDebugKotlin :sample-shop:compileDebugUnitTestKotlin --no-daemon
./gradlew :afsm-core:apiDump --no-daemon
./gradlew :afsm-core:apiCheck :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The current public surface no longer asks Android users to learn both
  `condition` and `guard` for the same idea.

## [2026-05-21] Explicit validation branch conditions

Change:

- Updated ProductEditor and Auth state-machine examples so invalid form/draft
  branches declare explicit `condition = ...` predicates.
- Updated public walkthroughs and wiki pages to describe no-transition
  validation handling as an explicit condition branch, not a fallback branch.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- The DSL examples now avoid recreating `otherwise` through an unconditional
  final case in validation flows.

## [2026-05-21] Payload factory ordering and graph visibility hardening

Change:

- Changed DSL execution so payload phase factories run after `onExit` and case
  actions instead of before them.
- Added a regression test proving `transitionTo<PayloadPhase> { context }`
  observes context after exit and case updates.
- Updated Checkout missing-product branches to use explicit conditions and
  added no-command/no-effect stayed-branch tests.
- Updated Flow `.mmd` rendering so named no-transition condition cases remain
  visible.
- Fixed public docs that still showed old `transitionTo(...) { ... }` block
  syntax or duplicate command emission.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-core:compileTestKotlin :sample-shop:compileDebugKotlin :sample-shop:compileDebugUnitTestKotlin --no-daemon
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
./gradlew :afsm-core:apiCheck --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The DSL now follows the order users read in source code, and generated flow
  diagrams include meaningful no-transition branch labels.

## [2026-05-21] Graph plugin Flow and Full options

Change:

- Added `afsmGraph.mmdOptions` with default `Flow`.
- Added `-PafsmMmdOptions=Full` override support for the `generateAfsmMmd`
  task.
- Updated generated graph export tests to map `Flow`/`Full` strings to
  `AfsmMmdOptions`.
- Added Gradle TestKit coverage for Full output.
- Updated README and graph docs.

Verification:

```bash
./gradlew -p afsm-graph-gradle-plugin test --warning-mode all --no-daemon
./gradlew :sample-shop:generateAfsmMmd -PafsmMmdOptions=Full --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- Developers can now choose complete graph output from the official Gradle
  entry point instead of writing their own export test.

## [2026-05-21] ProductEditor save event naming cleanup

Change:

- Renamed `ProductEditorEvent.DraftSaved` to
  `ProductEditorEvent.DraftSaveCompleted`.
- Updated the ProductEditor state machine, ViewModel command result dispatch,
  tests, generated graph expectations, and docs.

Verification:

```bash
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- ProductEditor now follows the documented naming rule: phases describe current
  business condition, while result events describe what happened.

## [2026-05-23] Entry and exit action label cleanup

Change:

- Changed entry/exit DSL actions from separate `commandLabels` /
  `effectLabels` parameters to labeled runtime outputs:
  `command(label = "...") { ... }` and `effect(label = "...") { ... }`.
- Removed `Afsm.stay(...)` from the `Afsm` helper object; low-level reducers can
  still use `AfsmTransition.handled(...)`.
- Updated Auth, Checkout, ProductEditor, core DSL tests, README, public API
  docs, graph docs, and walkthroughs.
- Simplified Auth terminal-state no-op declarations and renamed sample
  condition helpers toward domain intent.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-core:compileTestKotlin :sample-shop:compileDebugKotlin :sample-shop:compileDebugUnitTestKotlin --no-daemon
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
./gradlew :afsm-core:apiDump :afsm-core:apiCheck --no-daemon
./gradlew :afsm-runtime:compileTestKotlin :afsm-runtime:test --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- Entry/exit graph labels now stay closer to runtime behavior, and first-use
  examples expose fewer Afsm-only concepts.

## [2026-05-23] First-use API terminology cleanup

Change:

- Renamed public DSL scopes from `state(...)` to `phase(...)`.
- Renamed standard extended state from `context` to `data`.
- Renamed low-level no-phase-change output from `Stayed` /
  `AfsmTransition.stayed(...)` to `Handled` /
  `AfsmTransition.handled(...)`.
- Removed public `AfsmPhaseMachine`; `afsmMachine` now returns
  `AfsmMachine<AfsmState<Phase, Data>, Event, Command, Effect>` directly.
- Added `docs/getting-started.md` and updated README/public docs/sample docs to
  teach the Android-first path before install and graph details.
- Recorded the six-agent first-use review in
  `wiki/08-meetings/2026-05-23-afsm-6-agent-first-use-review.md`.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-core:compileTestKotlin --no-daemon
./gradlew :afsm-runtime:compileTestKotlin :afsm-viewmodel:compileDebugUnitTestKotlin :sample-shop:compileDebugKotlin :sample-shop:compileDebugUnitTestKotlin --no-daemon
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:testDebugUnitTest :sample-shop:testDebugUnitTest --no-daemon
./gradlew :afsm-graph-ksp:test --no-daemon
./gradlew :afsm-core:apiDump --no-daemon
./gradlew :afsm-core:apiCheck --no-daemon
./gradlew :sample-shop:generateAfsmMmd --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The public model now reads as `Phase + Data + Event + Command`, which reduces
  Android-specific naming collisions and removes a beginner-facing `stay`
  concept from the graphable DSL.

## [2026-05-23] Second first-use usability hardening

Change:

- Added read-only DSL receiver scopes for branch conditions and payload phase
  factories: `AfsmConditionScope` and `AfsmPhaseFactoryScope`.
- Changed `case`, conditional `updateData`, `ignore`, `invalid`, and payload
  `transitionTo` overloads to use those read-only scopes instead of the mutable
  transition scope.
- Rewrote `docs/getting-started.md` around the minimal Draft flow before
  Checkout.
- Added everyday API choice tables and phase payload rules to public docs.
- Reduced Checkout `ignore(...)` usage so the sample omits ordinary invalid
  event/phase combinations.
- Added explicit `StateFlow<State>` and `Flow<Effect>` types to sample
  ViewModels.
- Recorded the follow-up six-agent review in
  `wiki/08-meetings/2026-05-23-afsm-6-agent-second-first-use-review.md`.

Verification:

```bash
./gradlew :afsm-core:compileKotlin :afsm-core:compileTestKotlin :afsm-core:apiCheck --no-daemon
./gradlew :afsm-core:apiDump --no-daemon
./gradlew :afsm-core:test :sample-shop:testDebugUnitTest --no-daemon
./gradlew :afsm-core:apiCheck :sample-shop:generateAfsmMmd --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use path now separates graph decisions from mutation, and the docs
  teach a small statechart before asking Android developers to read the
  Checkout or ProductEditor domains.

## [2026-05-25] Draft quickstart consumer compile check

Change:

- Added a `consumer-smoke` mirror of the Draft quickstart machine and
  `DraftViewModel` from `docs/getting-started.md`.
- Annotated the quickstart machine with `@AfsmGraph` so the external consumer
  build also exports `DraftQuickstart.mmd`.
- Extended `verify-consumer-smoke.sh` to assert the quickstart graph contains
  valid-title, missing-title, and save-completed transitions.
- Updated README and release readiness docs to say the first-use guide is
  compiled against Maven Local artifacts.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
git diff --check
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use Draft example now has an external compile and graph-generation
  canary, reducing the risk that public onboarding docs drift from the
  published artifact shape.

## [2026-05-25] Direct command handler lambda examples

Change:

- Updated beginner docs, sample-shop ViewModels, and consumer smoke fixtures to
  pass `commandHandler = { command: Command, dispatch -> ... }` directly.
- Kept `AfsmCommandHandler` as the public runtime type, but removed the wrapper
  import from first-use examples.

Verification:

```bash
./gradlew :sample-shop:compileDebugKotlin --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- First-time Android developers can copy a smaller ViewModel host shape while
  still using the same runtime command handler API.

## [2026-05-25] Getting-started paste checklist

Change:

- Added a `Before You Paste Code` section to `docs/getting-started.md`.
- The section lists required Maven coordinates, Maven Local repository setup,
  AndroidX setup, recommended `DraftStateMachine.kt` / `DraftViewModel.kt`
  split, and the imports needed by each file.
- The guide now explicitly tells first-time users to defer graph generation
  until the machine is useful and tested.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use guide now covers the setup context needed before copying the
  Draft machine and ViewModel snippets.

## [2026-05-25] Draft quickstart save failure path

Change:

- Added `DraftSaveFailed(message)` to the Draft quickstart event contract.
- The Draft machine now handles save failure while in `Saving` by updating
  `DraftData.errorMessage` and returning to `Editing`.
- README, `docs/getting-started.md`, `docs/examples.md`, and the
  `consumer-smoke` Draft quickstart mirror now show command success/failure
  result events instead of a success-only repository call.
- `scripts/verify-consumer-smoke.sh` now asserts the generated quickstart graph
  includes `Saving --> Editing: DraftSaveFailed`.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first copy-paste path now demonstrates the accepted command failure
  policy: expected domain failure returns to the FSM as a typed event from the
  command handler.

## [2026-05-25] Getting-started ViewModel scaffold

Change:

- Replaced the partial `private val host = afsmHost(...)` snippet in
  `docs/getting-started.md` with a complete `DraftViewModel` scaffold.
- The snippet now includes the `DraftRepository` contract,
  `StateFlow<DraftState>` exposure, and `onEvent(event)` forwarding in the same
  code block as the command handler.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- First-time Android developers can paste a complete `DraftViewModel.kt` shape
  from the getting-started guide instead of assembling host/state/event wiring
  from prose.

## [2026-05-25] Getting-started initial entry note

Change:

- Added an explicit note to `docs/getting-started.md` that initial state
  construction does not run `onEnter`.
- The guide now tells first-time users to model startup work as an explicit
  event such as `ScreenEntered`, then transition into a loading phase whose
  `onEnter` emits the command.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The first guide now covers a common Android startup-work confusion before
  users try to put initial repository loading directly in the initial phase's
  `onEnter`.

## [2026-05-25] Testing guide command failure result

Change:

- Expanded `docs/testing-guide.md` from `First Five Tests` to `First Six Tests`.
- Added a command failure result test using the Draft quickstart's
  `DraftSaveFailed("Network unavailable")` path.
- Added command failure result path to README's feature-test checklist.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- First-time users now see that expected command failures should be tested as
  ordinary typed event transitions, not as ViewModel-side state mutation or
  swallowed command handler exceptions.

## [2026-05-25] Command handler default documentation

Change:

- Added KDoc to `AfsmCommandHandler.none()` explaining that it intentionally
  ignores commands and should only be used for no-command machines.
- Added KDoc to `ViewModel.afsmHost(...)` overloads clarifying that callers must
  pass a command handler when machines or reducers emit commands.
- Updated `docs/afsm-public-api.md` to show that Kotlin callers normally pass a
  direct command handler lambda even though the signature type is
  `AfsmCommandHandler<C, E>`.

Verification:

```bash
./gradlew :afsm-runtime:compileKotlin :afsm-viewmodel:compileDebugKotlin --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The API docs now make the default command handler's no-op behavior explicit,
  reducing the chance that first-time Android users accidentally drop emitted
  commands by omitting the host handler.

## [2026-05-25] Graph generation setup checklist

Change:

- Added a `Before You Enable Graph Generation` checklist to
  `docs/graph-generation.md`.
- The checklist tells users to enable graph generation only after the machine
  compiles and has focused transition tests.
- The setup section now shows `mavenLocal()` in both
  `pluginManagement.repositories` and `dependencyResolutionManagement.repositories`
  for Maven Local snapshots.
- The plugin declarations are now labeled as root `build.gradle.kts` setup.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- First-time graph users now get the missing repository setup context before
  applying KSP and the Afsm graph plugin to an Android module.

## [2026-05-25] Checkout ViewModel startup snippet

Change:

- Replaced the `commandHandler = ...` placeholder in
  `docs/checkout-walkthrough.md` with a complete `CheckoutViewModel` startup
  bridge.
- The snippet now shows direct command handler lambda usage, repository result
  dispatch, `StateFlow<CheckoutState>`, `Flow<CheckoutEffect>`, and
  `init { host.dispatch(CheckoutEvent.ScreenEntered) }`.
- Added a note that initial state construction does not run `onEnter`; the
  explicit `ScreenEntered` event moves Checkout from `Idle` to `ProductLoading`.

Verification:

```bash
git diff --check
./gradlew :sample-shop:compileDebugKotlin --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The mid-size production sample now demonstrates the actual Android bridge
  needed for navigation-argument state plus startup loading, instead of hiding
  it behind an ellipsis.

## [2026-05-25] ViewModel integration wiki sync

Change:

- Updated `wiki/03-engineering/afsm-viewmodel-integration.md` to match the
  current `ViewModel.afsmHost(reducer, initialState, ...)` overload order.
- Added the current command handler guidance: Kotlin callers normally pass a
  direct SAM lambda, and `AfsmCommandHandler.none()` intentionally ignores
  commands for no-command machines only.

Verification:

```bash
git diff --check
```

Conclusion:

- The internal engineering synthesis no longer points agents or maintainers at
  a stale reducer overload signature or an underspecified command-handler
  default.

## [2026-05-25] Auth ViewModel wiring snippet

Change:

- Replaced the command-handler comment in `docs/auth-walkthrough.md` with a
  complete `AuthViewModel` wiring snippet from the sample shape.
- The snippet now shows login/register repository calls, session persistence,
  success/failure result events, `StateFlow<AuthState>`, `Flow<AuthEffect>`,
  and `onEvent(event)` forwarding.

Verification:

```bash
git diff --check
./gradlew :sample-shop:compileDebugKotlin --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The smallest real Android walkthrough no longer hides the ViewModel bridge
  behind a comment, keeping the example ladder pasteable from Auth to Checkout.

## [2026-05-25] Minimal Draft example catalog links

Change:

- Updated `docs/examples.md` so the Minimal Draft row points to
  `docs/getting-started.md` and the consumer-smoke `DraftQuickstart.kt` mirror.
- Replaced README-only wording with the current source of truth: the
  getting-started guide plus the Maven Local consumer mirror.

Verification:

```bash
git diff --check
```

Conclusion:

- The example catalog now routes first-time users to the compile-checked Draft
  onboarding path instead of an older README-only description.

## [2026-05-25] Modeling rules reading order

Change:

- Updated `docs/modeling-rules.md` so its `First Reading Order` starts with
  `docs/getting-started.md`.
- Replaced the old `README.md` / `sample-shop Auth` wording with links to the
  current getting-started, examples, Auth, and Checkout docs.

Verification:

```bash
git diff --check
```

Conclusion:

- The modeling rules now route first-time Android developers through the same
  compile-checked onboarding ladder as the example catalog.

## [2026-05-25] Sample guide API feedback sync

Change:

- Updated `docs/sample-shop-afsm-guide.md` so Early API Feedback no longer
  describes `AfsmReducer` as the primary host-facing contract for feature code.
- The guide now states that feature code should normally expose graphable
  `AfsmMachine<State, Event, Command, Effect>` objects, while `AfsmReducer`
  remains the lower-level runtime contract.

Verification:

```bash
git diff --check
```

Conclusion:

- The sample guide now matches the current public onboarding stance: reducers
  exist, but first-time Android feature code should start from graphable
  machines.

## [2026-05-25] Consumer smoke Draft transition tests

Change:

- Added `DraftQuickstartTest` to `consumer-smoke`.
- The tests verify `SaveClicked` enters `Saving` and emits `SaveDraft`, and
  `DraftSaveFailed` returns to `Editing` with `errorMessage`.
- The new failure test exposed a quickstart bug: `updateData(...)` and
  `transitionTo(...)` were declared as two sibling event actions, which meant
  runtime handling stopped after the data-only branch. README, getting-started,
  and the consumer-smoke mirror now wrap those actions in one `case { ... }`.
- Updated `scripts/verify-consumer-smoke.sh` to run `:app:testDebugUnitTest`
  before graph generation.
- Updated consumer-smoke and release-readiness docs to reflect that focused
  Draft quickstart transition behavior is now part of the external consumer
  gate.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use Draft quickstart is now verified as executable behavior in the
  external Maven Local consumer build, not only as compilable code and generated
  graph output.

## [2026-05-25] Case composition rule documentation

Change:

- Added KDoc to `updateData(...)` shorthand overloads explaining that they
  create complete data-only cases.
- Updated getting-started, modeling rules, and public API docs to state that
  events with multiple actions must put those actions in one `case { ... }`.
- The docs now explicitly warn that sibling shorthand calls are separate
  alternatives and first match wins.

Verification:

```bash
./gradlew :afsm-core:compileKotlin --warning-mode all --no-daemon
git diff --check
```

Conclusion:

- The quickstart failure-branch bug now has an explicit public rule attached to
  the DSL, reducing the chance that first-time users write data update and
  phase change as separate sibling alternatives.

## [2026-05-25] First-use effect boundary documentation

Change:

- Updated getting-started to keep the Draft path on `AfsmNoEffect` and tell
  users to add `afsm-compose` only when a screen emits UI one-shot effects.
- Updated public API docs to state that machines without effects do not need the
  Compose helper module.
- Updated README Compose Effects guidance with the optional `afsm-compose`
  dependency and `CollectAfsmEffects` import.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now get a clearer boundary between durable
  state, optional UI effects, and the optional Compose collection dependency.

## [2026-05-25] Getting-started first JVM tests

Change:

- Added a first-test section to `docs/getting-started.md` before ViewModel
  wiring.
- The new section shows the same Draft transition behaviors that
  `consumer-smoke` verifies: SaveClicked emits `SaveDraft`, and
  `DraftSaveFailed` returns to Editing with an error message.
- Linked `docs/testing-guide.md` from the getting-started next-reading list.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now see the intended test loop before Android
  wiring, making the pure state-machine contract easier to lock down early.

## [2026-05-25] Quickstart test dependency wiring

Change:

- Added `testImplementation("junit:junit:4.13.2")` to the quickstart dependency
  checklist because the first Draft tests use JUnit4 imports.
- Added the same explicit test dependency to the external `consumer-smoke`
  fixture instead of relying on incidental transitive classpath behavior.
- Updated README and release-readiness artifact snippets to include the test
  dependency boundary.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The copy-paste quickstart now includes the dependency needed to compile and
  run its first JVM tests.

## [2026-05-25] Draft quickstart mirror formatting

Change:

- Reformatted the `consumer-smoke` Draft ViewModel mirror so the
  `afsmHost(...)` command handler indentation matches `docs/getting-started.md`.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The executable quickstart mirror is easier to compare with the public
  getting-started snippet during future drift reviews.

## [2026-05-25] Low-level Afsm helper KDoc

Change:

- Added KDoc to `Afsm` transition factory helpers.
- The public API now states that `Afsm.transitioned(...)`, `Afsm.ignore(...)`,
  and `Afsm.invalid(...)` are low-level custom reducer helpers.
- The KDoc directs ordinary feature code to the graphable `afsmMachine { ... }`
  DSL and its scoped `transitionTo`, `updateData`, `ignore`, and `invalid`
  helpers.

Verification:

```bash
git diff --check
./gradlew :afsm-core:compileKotlin --warning-mode all --no-daemon
```

Conclusion:

- IDE autocomplete now gives first-time users clearer guidance before they pick
  the lower-level reducer escape hatch.

## [2026-05-25] Effect policy open-question cleanup

Change:

- Moved UI one-shot modeling out of open architecture questions and into the
  resolved list with the current policy: durable progress as state, disposable
  UI one-shots as effects, and lifecycle-durable UI work as state plus
  acknowledgement.
- Moved required navigation durability out of public API open questions because
  Checkout now models completion as durable state and treats the effect as an
  active-route convenience.
- Updated current-state to point at the resolved policy.

Verification:

```bash
git diff --check
```

Conclusion:

- The canonical open-questions page no longer contradicts the current effect
  and navigation guidance shown in public docs.

## [2026-05-25] Example reading path test loop

Change:

- Updated `docs/examples.md` so the recommended reading path includes the first
  Draft JVM tests and `docs/testing-guide.md` before broader sample adoption.
- Updated `docs/modeling-rules.md` so its first reading order matches the
  quickstart test-first onboarding loop.
- Updated current-state to record the aligned reading order.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers are now routed through executable transition
  tests before choosing larger samples.

## [2026-05-25] README first-use test step

Change:

- Added plain JVM transition tests to README's first-use short version before
  `ViewModel.afsmHost(...)` hosting.
- Updated current-state and project log to keep the onboarding order durable.

Verification:

```bash
git diff --check
```

Conclusion:

- The repository first screen now matches the test-first quickstart flow instead
  of making tests look like a later optional step.

## [2026-05-25] Case composition regression test

Change:

- Added an `afsm-core` executable DSL test proving sibling shorthand branches
  are alternatives, not merged actions.
- The test models top-level `updateData { ... }` followed by
  `transitionTo(...)` for the same event and asserts only the first matching
  data-only branch handles the event.

Verification:

```bash
git diff --check
./gradlew :afsm-core:test --warning-mode all --no-daemon
```

Conclusion:

- The quickstart bug exposed by consumer-smoke now has a core-level regression
  test in addition to public documentation.

## [2026-05-25] Draft quickstart validation test

Change:

- Added a missing-title Draft quickstart JVM test to `docs/getting-started.md`.
- Added the same test to the external `consumer-smoke` quickstart fixture.
- The test asserts that `SaveClicked` with an empty title remains in `Editing`,
  sets `Title is required.`, and emits no command.

Verification:

```bash
git diff --check
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use test loop now covers a data-only validation branch, not only the
  successful command path and command failure result path.

## [2026-05-25] README and release quickstart sync

Change:

- Reformatted the README Draft ViewModel snippet so the command-handler block
  matches getting-started and consumer-smoke.
- Updated release-readiness to state that consumer-smoke now covers validation,
  command emission, and save failure recovery.

Verification:

```bash
git diff --check
```

Conclusion:

- The top-level README and release checklist now match the current executable
  quickstart coverage.

## [2026-05-25] Afsm test helper quickstart dogfood

Change:

- Added a new `afsm-test` JVM module with transition assertion helpers.
- Added the module to settings, release verification, Maven Local publishing,
  and API validation.
- Updated the Draft quickstart tests in docs and `consumer-smoke` to dogfood
  `assertTransitioned`, `assertHandled`, `assertPhase`, `assertData`,
  `assertCommands`, and `assertNoCommands`.
- Updated public docs, release readiness, decision log, changelog, and wiki
  current/open-question state.

Verification:

```bash
git diff --check
./gradlew :afsm-test:test --warning-mode all --no-daemon
./gradlew :afsm-test:apiDump --warning-mode all --no-daemon
./gradlew :afsm-test:apiCheck apiCheck --warning-mode all --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
./scripts/verify-release-local.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use test path now has a dedicated helper artifact and executable
  external-consumer coverage, reducing raw transition-structure boilerplate in
  the first tests Android developers copy.

## [2026-05-25] Sample-shop test helper dogfood

Change:

- Added `:afsm-test` as a `sample-shop` unit-test dependency.
- Updated Auth, Checkout, and ProductEditor state-machine tests to use
  `afsm-test` helpers for transition decisions, phases, commands, effects, and
  no-output assertions.
- Kept render-state and topology assertions explicit because they test
  sample-specific UI mapping and graph metadata rather than generic transition
  structure.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --warning-mode all --no-daemon
```

Conclusion:

- The helper API now has both quickstart external-consumer coverage and
  real-sample unit-test dogfooding.

## [2026-05-25] Changelog API vocabulary cleanup

Change:

- Updated the unreleased `CHANGELOG.md` Added section to use the current
  `Handled`, `phase`, and `data` API vocabulary.
- Moved superseded pre-release DSL names such as `Stayed`, `state(...)`,
  `updateContext(...)`, `stay(...)`, and `otherwise(...)` into the Removed
  section so release notes do not teach old names first.
- Updated current-state and chronological wiki logs.

Verification:

```bash
rg -n 'Stayed|state\(phase\)|updateContext|AfsmState<P, X>|AfsmState<Phase, Context>|AfsmPhaseMachine|stay\(|`stay`|otherwise\(|`otherwise`|phase/context' CHANGELOG.md README.md docs/*.md
git diff --check
```

Conclusion:

- First-time Android readers see the current public API vocabulary in release
  notes before any pre-release migration context.

## [2026-05-25] Draft ViewModel consumer test

Change:

- Added `kotlinx-coroutines-test` to the separate `consumer-smoke` Android
  fixture.
- Added Draft ViewModel wiring tests that set a test main dispatcher, dispatch
  UI events through `DraftViewModel.onEvent`, verify repository command calls,
  and assert command-result state updates for success and failure paths.
- Updated `docs/testing-guide.md`, `consumer-smoke/README.md`, and release
  readiness docs so first-time Android developers have a concrete ViewModel
  test pattern after pure machine tests.

Verification:

```bash
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- The first-use path now verifies both pure machine behavior and Android
  ViewModel host wiring from an external Maven Local consumer build.

## [2026-05-25] Getting-started ViewModel test link

Change:

- Added `kotlinx-coroutines-test` to the getting-started dependency checklist.
- Added a short "Add First ViewModel Test" section after the Draft ViewModel
  host example.
- Linked first-time readers to the broader testing guide and the executable
  `consumer-smoke` Draft ViewModel test mirror.

Verification:

```bash
git diff --check
```

Conclusion:

- The first-use guide now keeps the test loop continuous from pure machine
  tests to Android ViewModel host wiring tests.

## [2026-05-25] README ViewModel test link

Change:

- Added the ViewModel wiring test step to README's first-use short path.
- Added README guidance that ViewModel tests should drive `onEvent(event)`,
  verify repository command calls, and observe resulting `state.value`.
- Linked README readers to the testing guide ViewModel section and the
  executable `consumer-smoke` Draft ViewModel test.

Verification:

```bash
git diff --check
```

Conclusion:

- Readers who start at README now see the same machine-test to ViewModel-test
  loop as readers who start in `docs/getting-started.md`.

## [2026-05-25] Command failure boundary consumer test

Change:

- Added an external-consumer Draft command failure policy test that hosts
  `DraftStateMachine` with `AfsmCommandFailurePolicy.Record`.
- Verified that an unexpected thrown `SaveDraft` handler exception records an
  `AfsmDiagnostic` and does not synthesize `DraftSaveFailed`.
- Updated getting-started, testing, restoration/effect/command policy,
  release-readiness, and consumer-smoke docs to keep the boundary visible:
  expected repository failures are typed result events, while unexpected handler
  exceptions are runtime policy cases.

Verification:

```bash
ANDROID_HOME="$(sed -n 's/^sdk.dir=//p' local.properties | tail -n 1)" ./gradlew -p consumer-smoke :app:testDebugUnitTest --tests 'afsm.consumer.smoke.DraftCommandFailurePolicyTest' --no-daemon
ANDROID_HOME="$(sed -n 's/^sdk.dir=//p' local.properties | tail -n 1)" ./gradlew -p consumer-smoke :app:testDebugUnitTest --no-daemon
./scripts/verify-consumer-smoke.sh --warning-mode all --no-daemon
```

Conclusion:

- First-time Android users now see and execute the difference between normal
  command result events and defensive command handler exception policy.

## [2026-05-25] First-use host config guidance

Change:

- Added a getting-started decision table for when to leave `AfsmConfig` at its
  defaults and when to configure hosted runtime policy.
- Updated API and testing docs to keep `AfsmConfig` out of ordinary feature
  tests unless the test target is invalid-transition diagnostics, command
  failure diagnostics, effect delivery, or queue pressure.
- Updated current-state and chronological wiki logs.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now have a short rule for default host config:
  avoid it in the first Draft path, then configure policy only when the host
  behavior itself is the product or test concern.

## [2026-05-25] ViewModel test fixture boundary

Change:

- Clarified that `afsm-test` is a Kotlin-only transition assertion helper
  module.
- Updated getting-started, testing, public API, and consumer-smoke docs so
  `MainDispatcherRule`, fake repositories, and other ViewModel test fixtures
  are clearly owned by the consuming app's tests.
- Updated current-state and chronological wiki logs.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers should no longer expect Afsm to ship Android
  ViewModel test rules when the existing `afsm-test` artifact only covers pure
  transition assertions.

## [2026-05-25] Getting-started minimum path stop point

Change:

- Added a four-step minimum first-use path to `docs/getting-started.md`:
  build the Draft machine, add JVM transition tests, host from a ViewModel, and
  add one ViewModel wiring test.
- Moved the first ViewModel test section before optional Compose route,
  render-state, effect, saved-state, and host config sections.
- Updated README and example/modeling reading orders so they point readers to
  the same minimum path before optional expansions.
- Updated current-state and chronological wiki logs.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers now have a clear stopping point after the
  minimum Draft path, reducing pressure to absorb every optional runtime and UI
  integration topic before the first successful adoption.

## [2026-05-25] README copy-source boundary

Change:

- Clarified that README is the quick map for first-use onboarding, not the
  canonical copy-paste source.
- Pointed first-time Android developers to `docs/getting-started.md` as the
  complete Draft file source because that guide is mirrored in `consumer-smoke`
  and compiled against Maven Local artifacts.
- Updated current-state and chronological wiki logs.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time readers are less likely to copy diverging README snippets when the
  verified getting-started guide is the source of truth for the first Draft
  implementation.

## [2026-05-26] Auth walkthrough Draft bridge

Change:

- Added an explicit `From Draft To Auth` section to `docs/auth-walkthrough.md`.
- Clarified that Auth should be read after the minimum Draft path: machine, JVM
  transition tests, ViewModel host, and one ViewModel wiring test.
- Separated reused Draft concepts from Auth's new concepts: login/register
  guarded cases, session persistence in the command handler, render-state
  mapping, and the first real route effect.
- Updated the example catalog so Auth is positioned as the first real form
  screen after Draft rather than another starting point.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers have a clearer step from copy-paste Draft
  onboarding into the smallest real Android form screen before taking on
  Checkout lifecycle and retry policy.

## [2026-05-26] Checkout walkthrough Auth bridge

Change:

- Added an explicit `From Auth To Checkout` section to
  `docs/checkout-walkthrough.md`.
- Clarified that Checkout should be read after Auth, not as the first
  copy-paste target.
- Separated reused Auth concepts from Checkout's new concepts: navigation
  argument initial state, explicit `ScreenEntered`, `onEnter` commands,
  request ids, stale-result ignores, and durable completion state.
- Updated the durable completion effect snippet to use the current
  `effect(label = ...) { ... }` DSL shape.
- Updated the example catalog so Checkout is positioned as the first mid-size
  lifecycle and async-result policy example after Auth.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time Android developers have a clearer step from Auth into the first
  production-style lifecycle/retry sample before reading the larger
  ProductEditor graph stress test.

## [2026-05-26] Remove hosted CI workflow

Change:

- Deleted `.github/workflows/ci.yml`.
- Recorded the new cost-control policy: run relevant local verification before
  merge instead of relying on hosted GitHub Actions for every PR and push.

Verification:

```bash
git diff --check
```

Conclusion:

- Future pushes and PR updates should no longer start the previous remote
  `Verify release gate` job automatically.

## [2026-07-10] First-use declaration prototypes

Change:

- Added test-only staged type-set, named-channel, and composed-feature machine
  declarations for representative Draft, Auth, and Checkout flows.
- Preserved guarded transitions, entry commands, failure/retry, invalid and
  ignored results, UI effects, payload phases, dynamic initial data, request-id
  matching, durable completion, and topology.
- Reproduced and removed intentional compile failures for partial generic
  arguments, inferred generic feature inheritance, and wrong type channels.

Verification:

```bash
./gradlew :afsm-core:test --tests 'afsm.core.AfsmFirstUseApiExperimentTest'
./gradlew :afsm-core:check
```

Conclusion:

- The exact Candidate B/D syntax is not legal Kotlin; compiling fallbacks are
  safe but introduce new concepts. Candidate E is the next test-first slice.

## [2026-07-10] Direct graphable machine properties

Change:

- Extended `@AfsmGraph` and KSP registry generation to stable top-level machine
  properties, including typealias resolution and focused unsafe-shape errors.
- Migrated Draft, Auth, Checkout, ProductEditor, and external consumer graph
  machines from aliases/delegated objects/factories to direct properties.
- Updated first-use, public API, graph, sample, changelog, and canonical wiki
  guidance to the same declaration shape.

Verification:

```bash
./gradlew :afsm-graph-ksp:check :afsm-core:check
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.auth.AuthStateMachineTest' --tests 'afsm.sample.shop.feature.checkout.CheckoutStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --tests 'afsm.sample.shop.feature.graph.AfsmGraphRegistryTest' :sample-shop:generateAfsmMmd
./scripts/verify-consumer-smoke.sh --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Candidate E is coherent across core, graph tooling, Android sample flows,
  ViewModel dynamic initial state, and a clean external consumer. Human
  first-use preference remains a separate evidence gap.

## [2026-07-10] Lower-camel machine property names

Change:

- Renamed direct machine values to `draftStateMachine`, `authStateMachine`,
  `checkoutStateMachine`, `productEditorStateMachine`, and
  `consumerSmokeMachine`.
- Updated ViewModels, transition tests, KSP generated-reference expectations,
  public docs, and canonical wiki examples while retaining PascalCase source
  file names, graph ids, and MMD output file names.

Verification:

```bash
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- The current declaration reads as Kotlin value composition without changing
  runtime behavior or graph output.

## [2026-07-10] Dynamic initial-state type safety

Change:

- Removed `initialState` from base `AfsmMachine` and added
  `AfsmDefaultMachine` for real static defaults.
- Added `afsmMachine(initialPhase = ...)` for graph topology without runtime
  data and restricted the concise ViewModel host overload to default machines.
- Removed Checkout's placeholder `productId = 0`; its ViewModel remains the
  owner of navigation-derived state.
- Updated static samples/consumer fixtures, API dumps, focused tests, and
  negative compiler-diagnostic evidence.

Verification:

```bash
./gradlew :afsm-core:test :afsm-viewmodel:testDebugUnitTest :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd :afsm-graph-ksp:test
./gradlew :afsm-core:apiDump :afsm-viewmodel:apiDump
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Dynamic features can no longer accidentally use a fake default through the
  concise host overload; the full local release gate and external consumer pass.

## [2026-07-10] Checkout graph-invisible policy coverage

Change:

- Added focused transition tests for pre-load pay/retry handling, terminal
  `ProductUnavailable` invalid input, duplicate in-flight actions, and late
  post-completion payment results.
- Kept the generated graph concise; no production behavior or topology changed.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.checkout.CheckoutStateMachineTest' :sample-shop:generateAfsmMmd --no-daemon
```

Conclusion:

- Checkout's machine, graph, and tests now explain both its macro flow and the
  important graph-invisible handled/ignored/invalid policies.

## [2026-07-10] Checkout ViewModel integration coverage

Change:

- Added four JVM tests over the production Checkout ViewModel and repositories,
  replacing only Room DAOs with recording fakes.
- Covered navigation-derived product id, load result mapping, successful
  payment state/effect, missing-session failure, and missing-product handling.
- Made no production or public API change.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.checkout.CheckoutViewModelTest' --no-daemon
./gradlew :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Checkout now has both pure flow specification and real Android adapter wiring
  evidence; the full local release gate and clean external consumer pass.

## [2026-07-10] Checkout stable process restoration

Change:

- Added minimal product/completed/pending `SavedStateHandle` conversion and a
  SavedState-aware sample ViewModel factory.
- Added restoration-only `PaymentStatusUnknown(requestId)` with no automatic
  command, pay action, or retry action.
- Persisted pending immediately before payment work, completion before success
  dispatch, and cleared pending on normal success/failure.
- Added red/green machine, render-state, and ViewModel tests.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.checkout.CheckoutViewModelTest' --tests 'afsm.sample.shop.feature.checkout.CheckoutStateMachineTest' :sample-shop:generateAfsmMmd --no-daemon
./gradlew :sample-shop:testDebugUnitTest :sample-shop:generateAfsmMmd :sample-shop:assembleDebug --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Candidate B passes repository verification and the external consumer gate.
  Android CLI on-device launch remains blocked by device discovery, and real
  backend payment recovery remains outside the sample proof.

## [2026-07-11] Privacy-safe runtime diagnostics

Change:

- Added diagnostic code, decision, data-policy, and grouped raw-value types.
- Made `TypesOnly` the default and gated raw values behind `IncludeValues`.
- Removed raw top-level getters and the public diagnostic constructor.
- Replaced raw-value runtime/consumer assertions with safe code/type/metadata
  assertions and credential-like privacy tests.
- Regenerated the runtime API dump.

Verification:

```bash
./gradlew :afsm-runtime:test --no-daemon
./gradlew :afsm-runtime:apiDump --no-daemon
./gradlew :afsm-runtime:check :afsm-runtime:apiCheck --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Default diagnostics no longer contain raw domain values, and the full local
  release gate plus clean external consumer pass.

## [2026-07-11] Phase-owned command invocation

Change:

- Added `AfsmInvocationKey`, `AfsmCommandInvocation.Start/Cancel`, and separate
  `AfsmTransition.commandInvocations` output.
- Added `onEnter { invoke(...) }` with automatic source-phase cancellation.
- Tracked invocation jobs under host lifetime while ordinary commands remain
  sequential.
- Rejected cancelled invocation result callbacks and preserved cancellation as
  a non-failure path.
- Added invocation assertions, duplicate-key validation, ProductEditor cancel
  UI/machine/ViewModel coverage, graph notes, and an external consumer test.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-test:test \
  :sample-shop:testDebugUnitTest --no-daemon
./gradlew :sample-shop:generateAfsmMmd --no-daemon
./gradlew :afsm-core:apiCheck :afsm-runtime:apiCheck \
  :afsm-test:apiCheck --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Cooperative local phase-owned cancellation, graph visibility, API checks,
  Maven Local publication, and the clean external consumer pass. Remote
  cancellation and human preference remain outside repository proof.

## [2026-07-11] ProductEditor injected upload boundary

Change:

- Added a feature-owned `ProductImageUploader` suspend interface and explicit
  route-provided demo implementation.
- Replaced the hardcoded ViewModel delay/token with injected upload execution.
- Mapped ordinary exceptions to a fixed safe failure event and rethrew
  cancellation.
- Replaced elapsed-time cancellation testing with controllable start/cancel
  signals and added failure/cancellation classification tests.

Verification:

```bash
./gradlew :sample-shop:testDebugUnitTest \
  :sample-shop:generateAfsmMmd \
  :sample-shop:assembleDebug --no-daemon
./scripts/verify-release-local.sh --no-daemon
```

Conclusion:

- Repository integration, graph, APK, API, Maven Local, and external consumer
  pass. Android CLI install/launch failed after its own emulator-start success,
  so UI journey actions remain unverified.

## [2026-07-11] ProductEditor cancel upload device journey

Change:

- Kept the existing Checkout and ProductEditor implementation unchanged.
- Re-ran emulator start and `android run` inside one persistent shell so the
  AVD process survived across install, layout, screenshot, and interaction
  commands.
- Captured Auth, Catalog, valid draft, upload-in-progress, and post-cancel
  states; verified the draft remained editable after cancellation.

Verification:

```bash
./gradlew :sample-shop:assembleDebug --no-daemon
android describe --project_dir=.
android emulator start --cold medium_phone
android run --device=emulator-5554 \
  --apks=sample-shop/build/outputs/apk/debug/sample-shop-debug.apk \
  --activity=.MainActivity
android layout --device=emulator-5554 --pretty
android screen capture --output=<capture-path>
```

Conclusion:

- The sample's visible local cancellation path passes on the current emulator.
  Real transport cancellation, human comprehension, and production-like pilot
  evidence remain open.

## [2026-07-17] Effect-free output model and Android-style sample boundary

Change:

- Removed the Effect type parameter, transition output, DSL operation,
  topology metadata, runtime stream/config, assertion helpers, marker type, and
  `afsm-compose` module.
- Reduced reducer, machine, transition, host, ViewModel, and external-consumer
  APIs to State/Event/Command.
- Moved Auth and Checkout navigation to durable completion state and kept
  ProductEditor Done as a direct UI callback.
- Replaced sample `onEvent(Event)` UI boundaries with verb-named ViewModel
  methods and renamed feature `Contract.kt` files to `Flow.kt`.
- Rewrote onboarding/public docs around Command ownership and the generated
  graph/machine/tests reading contract.

Verification:

```bash
./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:test \
  :afsm-test:test :afsm-graph-ksp:test :sample-shop:testDebugUnitTest --no-daemon
./gradlew :sample-shop:generateAfsmMmd apiCheck --no-daemon
ANDROID_HOME=/Users/kwak-euijin/Library/Android/sdk \
  ./gradlew -p consumer-smoke -PafsmVersion=0.1.0-SNAPSHOT \
  --refresh-dependencies clean :app:compileDebugKotlin \
  :app:testDebugUnitTest :app:generateAfsmMmd --no-daemon
```

Conclusion:

- Repository, API, graph, Maven Local, and clean external-consumer gates pass.
- Static audit finds zero maintained Effect surface and zero feature Event
  construction in sample screens.
- A fresh controlled human review and production-like pilot remain required.

## [2026-07-17] Bilingual interactive onboarding page

Change:

- Added `docs/index.html` as a dependency-free English/Korean introduction to
  why Afsm exists, the State/Event/Command model, the Android host loop, the
  Draft quickstart, the graph/machine/tests reading contract, and the example
  ladder.
- Added locale-aware language switching, reduced-motion and no-JavaScript
  fallbacks, responsive layouts, and a conceptual Draft simulator that exposes
  Event, Command, and phase changes.
- Linked the page from both READMEs and the Getting Started guide.

Verification:

```text
Inline JavaScript syntax: pass
Relative documentation links: 7 checked, 0 missing
Browser: 1280x720 desktop and 390x844 mobile, 0 horizontal overflow
Interaction: EN/KO switch, missing-title branch, Editing -> Saving -> Saved
Console: 0 warnings or errors
```

Conclusion:

- The public first-use path now has one directly openable bilingual visual
  orientation page before the compile-backed Draft and Android walkthroughs.
- This is repository/browser evidence, not a controlled human first-use result.

## [2026-07-18] Official bilingual documentation hub

Change:

- Replaced the presentation-style introduction with a conventional
  documentation shell: persistent section navigation, page contents, search,
  installation, a five-minute Draft quickstart, fundamentals, Android
  integration, API quick reference, guide routes, and the example ladder.
- Kept the origin story as secondary background and removed the conceptual
  simulator and presentation motion from the primary learning path.
- Preserved English/Korean parity, code-copy controls, keyboard search, and a
  responsive mobile drawer without external assets or dependencies.
- Renamed README and Getting Started links so the entry point is described as
  documentation rather than an interactive introduction.

Verification:

```text
Inline JavaScript syntax: pass
Relative documentation links: 19 checked, 0 missing
Browser: 1280x720 desktop and 390x844 mobile, 0 horizontal overflow
Interaction: EN/KO switch, English/Korean search, code copy, mobile menu open/close
Accessibility: 0 duplicate IDs, 0 unnamed buttons, 0 unnamed links
Console: 0 warnings or errors
```

Conclusion:

- The HTML entry now behaves like an official documentation home rather than a
  product introduction while retaining the Draft-first learning sequence.
- This is repository/browser evidence, not a controlled human first-use result.

## [2026-07-18] Embedded example transition trace lab

Change:

- Replaced the example ladder's direct Markdown actions with inline trace-lab
  launchers for Draft, Auth, Checkout, and ProductEditor.
- Added current phase and formatted `Data` inspection plus ordered Event,
  Guard, Data diff, Phase, Result, State, Command, and Invoke entries.
- Added reset, single-Event stepping, and automatic main-path playback while
  keeping each complete Markdown walkthrough as a secondary link.
- Labeled the browser trace honestly as a JavaScript mirror of the maintained
  Kotlin machine rather than the Kotlin/JVM Afsm runtime itself.
- Corrected Draft Quickstart names in both READMEs, Getting Started, and the
  HTML code samples from the shortened `Save`/`SaveCompleted` form to the
  compile-backed `SaveDraft`/`DraftSaveCompleted`/`DraftSaveFailed` names.

Verification:

```text
Inline JavaScript syntax: pass
Relative documentation links: 16 checked, 0 missing
Desktop: Draft step and automatic path; all four examples reach expected final State
Mobile: 390x844, trace lab width 358px, 0 horizontal overflow
Language: Korean trace summary, Event, State, and Command text verified
Accessibility: 0 duplicate IDs, 0 unnamed buttons, 0 unnamed links
Console: 0 warnings or errors
```

Conclusion:

- Developers can now observe `updateData` and work emission in the same context
  as phase changes instead of leaving the documentation hub immediately.
- This remains a learning trace backed by repository inspection and browser
  verification, not runtime telemetry or controlled human evidence.

## [2026-07-18] User-driven interactive example controls

Change:

- Removed the fixed `Next Event` and automatic main-path controls from the
  embedded example lab.
- Added scenario-specific feature controls: Draft title/save/result, Auth
  mode/form/submit/result, Checkout enter/load/pay/stale/failure/retry/result,
  and ProductEditor form/save/upload/cancel/review/resubmit/publish actions.
- Made every text, password, select, and textarea change dispatch the matching
  value-change Event and append its exact before/after `Data` diff immediately.
- Made available actions phase-dependent and kept external-work results as
  explicit buttons so Command emission and result Event re-entry stay visible.
- Redacted Auth passwords in the Data inspector and trace while preserving
  their length and validation behavior.

Verification:

```text
Draft: live TitleChanged/Data diff, blank-title guard, save failure, retained input
Auth: Register mode, live name/email/password Events, masked Data, failure retry
Checkout: load, pay, stale success Ignored, failure, retry request id 1 -> 2, complete
ProductEditor: live nested form Data, upload, rejection, edit, resubmit, approve, publish
Korean: live Korean input, labels, summary, Result and State messages
Mobile: 390x844, form and console width 356px, 0 horizontal overflow
Accessibility: 0 duplicate IDs, unnamed controls, unnamed buttons, or unnamed links
Console: 0 warnings or errors
```

Conclusion:

- The example now teaches the screen-action -> Event -> Data/phase -> Command
  loop through direct manipulation rather than a pre-recorded sequence.
- This is still a browser mirror of current Kotlin behavior, not execution of
  the Kotlin/JVM runtime or controlled human evidence.

## [2026-07-18] GitHub Pages documentation workflow

Change:

- Added `.github/workflows/pages.yml` to publish the `docs/` directory from
  `main` as the GitHub Pages artifact.
- Scoped workflow permissions to contents read, Pages write, and OIDC token
  write, with a single concurrency group and path-filtered push triggers.
- Used the GitHub API-confirmed current action majors: checkout v7,
  configure-pages v6, upload-pages-artifact v5, and deploy-pages v5.
- Enabled the repository Pages site with `build_type=workflow`.

Verification before first deployment:

```text
GitHub CLI authentication: active account kez-lab
Repository: kez-lab/afsm, public, default branch main
Pages before enablement: 404 Not Found
Pages after enablement: build_type workflow
API-provided URL: http://kez-lab.org/afsm/
```

Conclusion:

- The repository is configured to start its first Pages deployment when the
  workflow reaches `main`.
- The public URL and HTTPS behavior are not considered verified until the
  deployment completes and the rendered site is checked directly.

## [2026-07-18] Public GitHub Pages deployment verified

Verification:

- Pushed `6b900e0` to `origin/main`.
- GitHub Actions run `29631426699` and Pages deployment `5498951966` passed.
- `https://kez-lab.org/afsm/` returned `200 OK`; the default GitHub Pages URL
  redirected to the custom domain.
- Public-browser Draft input emitted the entered Event and Data diff, saving
  reached `Saving`, and `SaveDraft` appeared in the trace.
- Public 1280px desktop and 390px mobile checks had zero horizontal overflow;
  console warnings/errors remained zero.
- README documentation links now target the public HTTPS URL.

Boundary:

- GitHub Pages reported `https_enforced=false`, and enabling it returned a
  missing-certificate error. HTTPS content works through the current custom
  domain path, but GitHub-managed forced redirect is not proven.
- This is deployment/browser evidence, not human first-use or Android pilot
  evidence.

## [2026-07-25] Manual-only Pages deployment

Change:

- Removed the automatic `push` trigger from `.github/workflows/pages.yml`.
- Kept `workflow_dispatch` so the documentation site can still be published
  intentionally.
- Updated the current-state and decision records to make hosted Actions a
  manual deployment step, not part of the default PR or merge path.

Verification:

```bash
git diff --check
```

Conclusion:

- Documentation changes can now be locally verified and merged without starting
  hosted GitHub Actions automatically.

## [2026-07-25] Product Editor onboarding boundary

Change:

- Reframed Product Editor as the final sample after Checkout instead of a first
  Afsm feature template.
- Added a Checkout-to-Product-Editor bridge that separates reusable Android
  boundaries from advanced-only Product Editor concerns.
- Documented that `invoke` is only for phase-owned cooperative work and that
  draft save, review submission, and publish remain ordinary commands.
- Updated the public HTML example ladder so ProductEditor is visibly an
  after-Checkout sample.

Verification:

```bash
git diff --check
ANDROID_HOME="$HOME/Library/Android/sdk" ANDROID_SDK_ROOT="$HOME/Library/Android/sdk" ./gradlew :sample-shop:testDebugUnitTest --tests 'afsm.sample.shop.feature.editor.ProductEditorStateMachineTest' --tests 'afsm.sample.shop.feature.editor.ProductEditorViewModelTest' --no-daemon
```

Conclusion:

- First-time Android developers have a clearer stop rule before copying the
  Product Editor graph and a narrower trigger for phase-owned invocation.

## [2026-07-25] Getting-started restoration stop rule

Change:

- Added a getting-started step that tells first-time users not to restore an
  in-flight command phase until the safe business state is clear.
- Gave the Draft sample concrete restored-state choices for saved, editable,
  and uncertain save outcomes.
- Linked the first path directly to the restoration, command, and UI policy
  guide.
- Reinforced in the policy guide that initial state construction does not run
  `onEnter` and restored state must not hide a new repository-work request.

Verification:

```bash
git diff --check
```

Conclusion:

- First-time users now see the restoration safety boundary before they scale
  from Draft into Checkout-style dynamic initial state.

## [2026-07-25] External Afsm adoption skill

Change:

- Added the English `.agents/skills/use-afsm` skill with UI metadata and
  bundled current-contract and implementation-pattern references.
- Encoded fit assessment, existing-behavior inventory, pure transition TDD,
  Android boundary ownership, restoration safety, generated graph review, and
  consumer verification as one reusable workflow.
- Linked the installable GitHub skill path from the English and Korean README
  entry points.
- Recorded that the skill must inspect the consumer's configured version and
  distribution instead of assuming a public artifact.

Verification:

```bash
uv run --with pyyaml python \
  /Users/kwak-euijin/.codex/skills/.system/skill-creator/scripts/quick_validate.py \
  .agents/skills/use-afsm
./scripts/verify-consumer-smoke.sh --no-daemon
git diff --check
```

Conclusion:

- The standard skill structure validation passes.
- Maven Local publication, the clean separate Android consumer compile, focused
  unit tests, KSP processing, and generated `.mmd` assertions pass.
- Gradle still reports the existing SDK XML version mismatch and deprecation
  warnings; neither warning fails the external consumer gate.

## [2026-08-27] JBR 25 Gradle execution and KSP variant wiring

Change:

- Upgraded the wrapper to Gradle 9.1.0 and refreshed its JAR and launch scripts.
- Aligned the supported Android toolchain at AGP 8.13.2, Kotlin 2.3.21, and KSP
  2.3.10 while retaining JVM 17 compilation targets.
- Replaced deprecated Android `kotlinOptions` blocks with `compilerOptions`.
- Fixed the graph plugin's default KSP processor dependency registration so a
  lazy provider reaches variant processor classpaths before KSP finalizes them.
- Added a TestKit regression for the processor classpath and synchronized the
  separate Maven Local consumer plus public compatibility documentation.

Verification:

```bash
JAVA_HOME='/Applications/Android Studio.app/Contents/jbr/Contents/Home' \
  ./gradlew --version --no-daemon
JAVA_HOME='/Applications/Android Studio.app/Contents/jbr/Contents/Home' \
  ./scripts/verify-release-local.sh --no-daemon
git diff --check
```

Conclusion:

- JBR 25.0.2 launches Gradle 9.1.0 and the complete graph-plugin, module,
  sample, API, Maven Local publication, external consumer, KSP, and graph
  verification gate passes.
- Gradle 10 deprecation and Android SDK XML version warnings remain visible but
  do not fail the Gradle 9.1 release gate.

## [2026-08-28] Afsm IDE graph preview marker and refresh corrections

Change:

- Restricted the graph gutter provider to the Kotlin identifier leaf so one
  `@AfsmGraph` declaration produces one marker instead of duplicate markers
  from nested PSI nodes.
- Wrapped pre-Refresh document saving in an IntelliJ write action, satisfying
  Android Studio 261 threading rules before executing the Gradle task.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration verifyPluginStructure verifyPlugin
```

Conclusion:

- The focused duplicate-marker regression test and the complete plugin unit,
  packaging, and structure checks pass. JCEF rendering remains dependent on
  the IDE runtime providing JCEF.

## [2026-08-28] Afsm IDE preview | JCEF-free Java2D renderer

Change:

- Retained Mermaid `.mmd` as the generated documentation contract but removed
  Mermaid JavaScript, JCEF, and browser-resource packaging from the IDE plugin.
- Added a parser for the constrained `stateDiagram-v2` output written by Afsm,
  plus a deterministic Java2D panel for states, initial state, transitions,
  self transitions, labels, and entry/exit notes.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration verifyPluginStructure verifyPlugin
```

Conclusion:

- The preview now has no browser runtime dependency and can render in the
  Android Studio JBR 25 environment that reports JCEF as unavailable.

## [2026-08-28] Afsm IDE preview | readable parallel transition layout

Change:

- Routed parallel state transitions through separate symmetric curve lanes and
  label positions, placed self-transition loops inside reserved top padding,
  and moved the full graph path from the toolbar label into a tooltip.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test --tests io.github.afsm.ide.AfsmDiagramEdgeLanesTest \
  --tests io.github.afsm.ide.AfsmStateDiagramPanelTest
```

## [2026-08-29] Afsm IDE preview | interactive local graph layout

Change:

- Added draggable Java2D state nodes and draggable transition control handles.
- Preserved generated edge endpoints while nodes move, added Reset Layout, and
  persisted coordinates in project-local IDE workspace properties rather than
  generated or checked-in MMD files.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration verifyPluginStructure
```

## [2026-08-29] Afsm IDE preview | viewport and layout refinement

Change:

- Allocated parallel and reverse-direction transitions as one physical lane
  group so labels and curves no longer converge on the same center line.
- Increased deterministic state spacing, made self-transition paths draggable,
  and sized the canvas from persisted node and control-point extents.
- Added zoom out/in, 100%, Fit, pointer-centered Ctrl/Command-wheel zoom, and
  background-drag panning. New graph selections fit at no more than 100%.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration verifyPluginStructure verifyPlugin
```

- Rendered the checked-in `AuthStateMachine.mmd` to an image and visually
  confirmed that the Login, Register, AuthFailed, and self-transition labels
  occupy separate readable lanes without clipping.

## [2026-08-29] Afsm IDE preview | inspection canvas and ELK layout

Change:

- Replaced fixed row placement with deterministic ELK Layered layout and
  persisted routed sections, with left-to-right and top-to-bottom directions.
- Made Inspect the non-mutating default and restricted node/route movement to
  explicit Arrange mode. Route handles now appear only for the selected
  transition and endpoints remain attached while nodes move.
- Added state and transition selection, connected-topology highlighting,
  semantic event/guard/command label hierarchy, search, focus, compact detail
  inspection, responsive two-row controls, and tighter content-aware canvas
  bounds.
- Added third-party notices and dedicated Android Studio run/test tasks for the
  bundled ELK dependency.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration \
  verifyPluginStructure --rerun-tasks --no-build-cache
./gradlew testAndroidStudio \
  --tests io.github.afsm.ide.AfsmDiagramLayoutEngineTest \
  --tests io.github.afsm.ide.AfsmStateDiagramPanelTest \
  --rerun-tasks --no-build-cache
./gradlew verifyPlugin
```

Conclusion:

- Unit, visual-render, packaging, structure, Android Studio classpath, and
  Plugin Verifier checks pass. Verifier reports Compatible for AI-261 and
  IU-261, and the sandbox Android Studio log contains no Afsm class-loading or
  linkage error.
- The final install, gutter click, Refresh, and hands-on interaction smoke is
  still pending and is not inferred from automated evidence.

## [2026-08-29] Afsm IDE preview | full-width canvas and explicit transition direction

Change:

- Removed the permanent selection inspector and gave the Java2D graph the full
  tool-window width. Selection metadata now appears in a temporary floating
  context chip, while entity hover exposes the complete state or transition
  details.
- Reduced the fixed toolbar to Refresh, search, and graph status. Inspect/
  Arrange, layout direction, Auto Layout, Focus, zoom, 100%, and Fit now live in
  a collapsible bottom-right floating action palette.
- Added source dots, filled target arrowheads, mid-route direction markers,
  thicker fit-scale edge strokes, event-first labels, label hit testing, and
  route-plus-endpoint hover highlighting.
- Removed the canvas-wide instruction tooltip that obscured the diagram.

Verification:

```bash
cd afsm-ide-plugin
./gradlew test buildPlugin verifyPluginProjectConfiguration \
  verifyPluginStructure --rerun-tasks --no-build-cache
./gradlew testAndroidStudio \
  --tests io.github.afsm.ide.AfsmDiagramLayoutEngineTest \
  --tests io.github.afsm.ide.AfsmStateDiagramPanelTest \
  --tests io.github.afsm.ide.AfsmGraphOverlayPaneTest \
  --tests io.github.afsm.ide.AfsmTransitionVisualsTest \
  --rerun-tasks --no-build-cache
./gradlew verifyPlugin --rerun-tasks --no-build-cache
```

Conclusion:

- All commands passed. Plugin Verifier reports Compatible for AI-261 and
  IU-261. The dense Auth render was visually inspected without clipping; long
  transitions expose repeated direction markers and event labels remain tied
  to their routes.
- The final install/click/Refresh/drag/hover smoke remains a human verification
  step.

## [2026-08-29] Release workflow expression parsing fix

Change:

- Passed the manual release version into the validation shell step through
  `AFSM_RELEASE_VERSION`.
- Kept the non-SNAPSHOT shell suffix-removal check in Bash instead of placing
  `${VAR%-SNAPSHOT}` inside a GitHub expression-looking sequence.

Verification:

```text
GitHub Actions run 33191685630 exposed the previous invalid-workflow error:
Unexpected symbol: 'version%-SNAPSHOT'
```

Conclusion:

- Main-branch pushes no longer produce a parser-level failure for the
  manual-only Maven Central workflow.

## [2026-09-09] implementation | Documentation reading and navigation

- Added bilingual body search with excerpts and keyboard navigation, theme switching,
  guide-aware heading URLs/titles, and mobile reading refinements.
- Fixed pre-existing trace initialization ReferenceError with a failing-then-passing
  regression in `scripts/check-docs.mjs`.
- Verified JS syntax, regression, diff whitespace, and local desktop/mobile browser
  interactions; public deployment remains a separate next task.
- Canonical contract: [[02-design/documentation-website|Documentation Website]].

## [2026-09-09] verification | Documentation deployed

- Published `2bd508c` to main; Pages run `34352408410` succeeded.
- Verified https://kez-lab.org/afsm/ with exact HTML/CSS/JS byte comparison,
  Korean body search, keyboard guide navigation, and no browser console errors.
- Evidence: `raw/verification/2026-09-09-docs-deployment/README.md`.

## [2026-12-06] release | Coordinate migration to io.github.kez-lab

Change:

- Migrated the Maven group from `io.github.afsm` to `io.github.kez-lab` and the
  Gradle plugin id to `io.github.kez-lab.afsm.graph` across build files, plugin
  descriptors, docs, examples, and scripts (`e5999d2`).
- Restructured the English and Korean READMEs around the current activation and
  installation flow.

Verification:

- CI run `47650521381` and Pages run `47650521388` succeeded on `e5999d2`.

## [2026-12-21] runtime | Command handler scope receiver

Change:

- Replaced the two-parameter `AfsmCommandHandler.handle(command, dispatch)`
  shape with an `AfsmCommandScope<E>` receiver exposing suspending `send(event)`
  (`a5dd8f6`). Updated the API dump and migrated sample ViewModels, tests,
  docs, and consumer fixtures.

Verification:

- CI run `50797777288` succeeded on `a5dd8f6`.

## [2026-12-24] release | Maven Central 0.1.0 publication and docs

Change:

- Published `0.1.0` on Maven Central under `io.github.kez-lab` (Apache-2.0) from
  tag `v0.1.0` (`a5dd8f6`); GitHub release `v0.1.0` is live.
- Updated READMEs, getting-started, release-readiness, CHANGELOG, and
  `docs/index.html` for Maven Central `0.1.0` installation (`6e41dd6`).

Verification:

- CI run `51587186554` and Pages run `51587186672` succeeded on `6e41dd6`.
- Maven Central POMs for `afsm-core`, `afsm-graph-ksp`,
  `afsm-graph-gradle-plugin`, and the plugin marker returned HTTP 200;
  <https://kez-lab.org/afsm/> returned HTTP 200.
- `./gradlew :afsm-core:test :afsm-runtime:test :afsm-viewmodel:test
  :afsm-test:test` passed on `6e41dd6`.
- Evidence: `raw/verification/2026-12-24-maven-central-0.1.0/README.md`.

## [2026-12-24] usability | Two-stage Checkout AI first-use review

Change:

- Ran one constrained AI review (OpenCode, `opencode/deepseek-v4.1-flash-free`)
  through both Effect-free Checkout first-use stages; Stage 1 `11/11` (~27 s)
  and Stage 2 answers consistent with checks (~71 s). Stage 2 was
  rubric-exposed (same agent read the protocol rubric between stages), so only
  Stage 1 is a usable AI comprehension datapoint; locked answers are under
  `raw/verification/2026-12-24-ai-first-use-review/`.

Findings:

- `afsm-first-use-review-input-effect-free/MANIFEST.sha256` fails for
  `stage-2/README.md` and `stage-2/.../CheckoutViewModel.kt` (changed in
  `c72437c` and `682b9ca` without regeneration; no script guards it).
- The pinned Stage 2 README/ViewModel are stale relative to current `main`
  (pre-0.1.0 wording, old handler shape); re-prepare and manifest-verify before
  a human session.
- Repeated first-read hesitations: `command { ... }` execution vs declaration,
  transition payload visibility, missing type declarations in the unit.
- Accepted doc finding: state publicly that remote payment idempotency and
  `PaymentStatusUnknown` recovery are backend responsibilities not proven by
  the sample.

## [2026-12-24] docs | Refresh first-use input, add gate, document backend boundary

Change:

- Refreshed the two-stage Checkout input to source commit `6d1229e`: updated
  Stage 2 `README.md` and `CheckoutViewModel.kt`, source commit/facilitator
  record, and regenerated `MANIFEST.sha256`.
- Added `scripts/verify-first-use-input.sh` (manifest plus all ten copied-source
  parity checks) and wired it as the first CI job step.
- Updated `docs/checkout-walkthrough.{md,ko.md}` and
  `docs/restoration-command-ui-policy.{md,ko.md}` to state that local
  request-id matching and `PaymentStatusUnknown` do not prove remote
  idempotency or payment recovery; backend status lookup and idempotency are
  required.
- Regenerated the two affected `docs/js/guide-data.js` entries and synced wiki
  current-state, protocol, QA, decision, and raw evidence.

Verification:

- `./scripts/verify-first-use-input.sh` passed (12 manifest entries and all
  copied sources match current files).
- `node scripts/check-docs.mjs` passed (language reset, four examples, and all
  12 EN/KO bundled guides match Markdown sources).
- `bash -n scripts/verify-first-use-input.sh`, `git diff --check`, and
  `./gradlew :sample-shop:verifyAfsmMmd --no-daemon --console=plain` passed.
- Evidence: `raw/verification/2026-12-24-first-use-input-refresh/README.md`.

## [2026-12-25] docs | Explain first command blocks at point of use

Change:

- Added an immediate comment and short explanation at the first
  `command(...) { ... }` block in English/Korean READMEs, guides, the docs hub,
  the `use-afsm` skill, and compiled/sample example state machines.
- Kept `State`/`Event`/`Command`, `command(...)`, and `commandHandler` names;
  documented that the block records a Command value and the ViewModel's
  `commandHandler` executes actual work.
- Regenerated affected bundled guide entries and refreshed the first-use input
  bundle (`README.md`, `CheckoutStateMachine.kt`, metadata, manifest).

Verification:

- `./scripts/verify-first-use-input.sh` passed.
- `node scripts/check-docs.mjs` passed.
- `./gradlew :sample-shop:compileDebugKotlin :sample-shop:testDebugUnitTest
  :sample-shop:verifyAfsmMmd --no-daemon --console=plain` passed.
- `./scripts/verify-consumer-smoke.sh --no-daemon --console=plain` passed.
- Evidence: `raw/verification/2026-12-25-command-clarity-docs/README.md`.
