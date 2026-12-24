# Wiki Log

## [2026-05-25] documentation | Invalid transition testing boundary

- Source: First-use invalid transition policy review.
- Action: Clarified that `assertInvalid()` is pure-machine coverage while
  hosted invalid transitions use `AfsmInvalidTransitionPolicy` and throw by
  default.
- Updated: `README.md`, `docs/testing-guide.md`,
  `docs/modeling-rules.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] test+docs | ViewModel main dispatcher test rule

- Source: First-use ViewModel test ergonomics review.
- Action: Replaced repeated `Dispatchers.setMain/resetMain` blocks in the
  consumer-smoke Draft ViewModel tests with a reusable `MainDispatcherRule` and
  documented the same pattern in the public testing guide.
- Updated: `consumer-smoke/`, `docs/testing-guide.md`,
  `docs/getting-started.md`, `docs/release-readiness.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Render state boundary guidance

- Source: First-use render-state boundary review.
- Action: Documented when to pass `DraftState` directly and when to add a
  feature-owned render state, then linked the rule to Auth and Checkout
  examples.
- Updated: `README.md`, `docs/getting-started.md`,
  `docs/modeling-rules.md`, `docs/auth-walkthrough.md`,
  `docs/examples.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | No-effect Compose route quickstart bridge

- Source: First-use route wiring review after the Draft ViewModel path.
- Action: Added a no-effect Compose route example that collects
  `viewModel.state`, passes state to a stateless screen, and sends UI callbacks
  through `viewModel.onEvent(...)`.
- Updated: `README.md`, `docs/getting-started.md`, `docs/examples.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] test+docs | SavedStateHandle initial state quickstart bridge

- Source: First-use dynamic initial-state review.
- Action: Added a consumer-smoke `SavedStateHandle` to explicit Draft
  `initialState` test and documented the same path in the getting-started,
  testing, README, consumer-smoke, and release-readiness docs.
- Updated: `consumer-smoke/`, `docs/getting-started.md`,
  `docs/testing-guide.md`, `docs/release-readiness.md`, `README.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | First effect onboarding bridge

- Source: First-use effect/Compose onboarding review.
- Action: Added a concrete `AfsmNoEffect` to feature `Effect` migration path,
  including durable state plus optional effect emission, ViewModel exposure,
  route-level collection, and a testing-guide reminder to assert effects in
  pure transition tests.
- Updated: `docs/getting-started.md`, `docs/testing-guide.md`,
  `docs/examples.md`, `README.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-01] ingest | Android ViewModel FSM discussion

- Source: `raw/conversations/2026-05-01-android-viewmodel-fsm-discussion.md`
- Action: Captured the conversation that established the need for an Android-specific FSM approach on top of ViewModel.
- Updated: `wiki/00-context/current-state.md`, `wiki/03-engineering/android-fsm-architecture.md`, `wiki/03-engineering/state-event-command-effect.md`, `wiki/03-engineering/viewmodel-fsm-boundaries.md`, `wiki/03-engineering/testing-strategy.md`, `wiki/06-project/decision-log.md`.

## [2026-05-01] llm-ops | Initialize LLM Wiki structure

- Source: `raw/sources/2026-05-01-llm-wiki-pattern.md`
- Action: Created project wiki structure, index, maintenance guide, and agent instructions.
- Updated: `AGENTS.md`, `wiki/index.md`, `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/log.md`.

## [2026-05-01] planning | Android FSM runtime roadmap

- Source: `raw/conversations/2026-05-01-android-viewmodel-fsm-discussion.md`
- Action: Added a phased roadmap for moving from per-screen FSMs to a small Android-specific FSM runtime.
- Updated: `wiki/03-engineering/fsm-runtime-roadmap.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-01] ingest | Android official architecture guidance

- Source: `raw/sources/2026-05-01-android-official-docs-fsm-research.md`
- Action: Researched official Android docs through Android CLI and distilled constraints for ViewModel-backed FSM architecture.
- Updated: `wiki/03-engineering/android-official-guidance.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-01] ingest | Android coroutine and flow testing guidance

- Source: `raw/sources/2026-05-01-android-official-docs-fsm-research.md`
- Action: Added lifecycle-aware coroutine, dispatcher injection, coroutine testing, and Flow/StateFlow testing guidance for FSM command execution.
- Updated: `wiki/03-engineering/android-official-guidance.md`, `wiki/03-engineering/testing-strategy.md`, `wiki/03-engineering/fsm-runtime-roadmap.md`, `wiki/log.md`.

## [2026-05-01] ingest | Android saved state guidance

- Source: `raw/sources/2026-05-01-android-official-docs-fsm-research.md`
- Action: Added official saved state and `SavedStateHandle` constraints for FSM restoration policy.
- Updated: `wiki/03-engineering/android-official-guidance.md`, `wiki/03-engineering/fsm-runtime-roadmap.md`, `wiki/00-context/open-questions.md`, `wiki/log.md`.

## [2026-05-01] llm-ops | Current state updated after Android research

- Source: `wiki/03-engineering/android-official-guidance.md`
- Action: Updated current project state to reflect that official Android architecture, coroutine, testing, and saved state research has been ingested.
- Updated: `wiki/00-context/current-state.md`, `wiki/log.md`.

## [2026-05-01] llm-ops | Add task handoff recommendation rule

- Source: user instruction
- Action: Added a rule that completed tasks should end with a short recommendation for the next concrete task.
- Updated: `AGENTS.md`, `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/log.md`.

## [2026-05-01] decision | Android FSM library product goal

- Source: user instruction from CEO
- Action: Promoted the project from architecture exploration to a reusable Android FSM library goal and added product/delivery planning pages.
- Updated: `wiki/01-product/android-fsm-library-strategy.md`, `wiki/03-engineering/library-delivery-plan.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-01] planning | Signup identity retry reference flow

- Source: user request
- Action: Selected signup + identity verification + retry as the first reference flow and documented State/Event/Command/Effect policy.
- Updated: `wiki/03-engineering/reference-flow-signup-identity-retry.md`, `wiki/index.md`, `wiki/03-engineering/library-delivery-plan.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-01] planning | Afsm public API draft

- Source: user request
- Action: Added initial Afsm public API proposal with naming, dependency policy, module boundaries, core/runtime/ViewModel/test APIs, and MVP exclusions.
- Updated: `wiki/03-engineering/afsm-public-api-draft.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/01-product/android-fsm-library-strategy.md`, `wiki/03-engineering/library-delivery-plan.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-01] planning | Signup StateMachine pseudo implementation

- Source: user request
- Action: Added Kotlin-like pseudo implementation for the signup identity retry reference flow to validate `AfsmTransition<S, C, F>` ergonomics.
- Updated: `wiki/03-engineering/signup-state-machine-pseudo-implementation.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-01] meeting | Afsm API pseudo implementation review

- Source: Android architecture and Kotlin API reviewer agent outputs
- Action: Recorded review consensus that the direction is promising but not implementation-ready until `Stayed`, effect delivery, dispatch serialization, command behavior, and saved state restoration semantics are clarified.
- Updated: `wiki/08-meetings/2026-05-01-afsm-api-pseudo-implementation-review.md`, `wiki/00-context/open-questions.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-03] planning | Afsm public API draft v2

- Source: user request
- Action: Added implementation-candidate API draft v2 covering `Stayed`, `AfsmNoEffect`, effect delivery semantics, dispatch serialization, and MVP command execution policy.
- Updated: `wiki/03-engineering/afsm-public-api-draft-v2.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-03] implementation | afsm-core minimal Kotlin skeleton

- Source: user request
- Action: Added Gradle wrapper, root Kotlin project, `afsm-core` module, v2 core public API source files, and compile-check usage for effectful and no-effect flows.
- Updated: `settings.gradle.kts`, `build.gradle.kts`, `afsm-core/`, `wiki/03-engineering/afsm-core-compile-validation.md`, `wiki/06-project/implementation-log.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] implementation | afsm-runtime dispatch loop

- Source: user request
- Action: Added `afsm-runtime` with `AfsmHost`, command handling, effect delivery, diagnostics, invalid transition policy, and tests proving serialized dispatch and decision behavior.
- Updated: `settings.gradle.kts`, `afsm-runtime/`, `wiki/03-engineering/afsm-runtime-dispatch-loop.md`, `wiki/06-project/implementation-log.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] llm-ops | AI engineering guardrails

- Source: user request
- Action: Added project-scoped AI engineering and TDD guardrails that protect tests as executable specification and define failure triage before test edits.
- Updated: `AGENTS.md`, `wiki/07-llm/ai-engineering-guardrails.md`, `wiki/03-engineering/testing-strategy.md`, `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] implementation | afsm-viewmodel helper

- Source: user request
- Action: Added `afsm-viewmodel` as an Android library module with `ViewModel.afsmHost(...)`, AndroidX Lifecycle dependency, ViewModel usage tests, and Gradle Android configuration.
- Updated: `settings.gradle.kts`, `build.gradle.kts`, `gradle/wrapper/gradle-wrapper.properties`, `gradle.properties`, `afsm-viewmodel/`, `wiki/03-engineering/afsm-viewmodel-integration.md`, `wiki/06-project/implementation-log.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] implementation | sample-shop reference app

- Source: user request
- Action: Added `:sample-shop` Compose + Room app with Afsm-backed auth and checkout flows, ordinary ViewModel-backed catalog/product/review screens, JVM state machine tests, and sample usage documentation.
- Updated: `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `sample-shop/`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/06-project/implementation-log.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] implementation | sample-shop sealed FSM rewrite

- Source: user request
- Action: Rewrote auth as a sealed phase FSM and rewrote product registration as a richer Afsm review/publish flow with tests and documentation.
- Updated: `sample-shop/`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/log.md`.

## [2026-05-09] verification | sample-shop FSM smoke test

- Source: `raw/verification/2026-05-09-sample-shop-fsm-smoke/`
- Action: Ran Android CLI smoke test for signup and product registration review/publish flow on `emulator-5556`; captured layout JSON and final screenshot evidence.
- Updated: `raw/verification/2026-05-09-sample-shop-fsm-smoke/`, `raw/README.md`, `wiki/05-qa/verification-report-2026-05-09-sample-shop-fsm-smoke.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-09] planning | v3 topology-first API comparison

- Source: user request
- Action: Added ProductEditor-based v2 vs v3 design comparison for a possible `transition<From, Event, To>` API that can generate state diagrams from declared edge metadata.
- Updated: `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] planning | v3 transition action terminology

- Source: user discussion
- Action: Clarified that Afsm commands are transition actions emitted by the machine, documented Event/Action/Effect directionality, and defined ProductEditor naming candidates.
- Updated: `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`, `wiki/03-engineering/state-event-command-effect.md`, `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | ProductEditor transition action naming cleanup

- Source: user request
- Action: Renamed ProductEditor phase states and commands to `ImageUploadInProgress`/`StartImageUpload`, `ReviewSubmissionInProgress`/`StartReviewSubmission`, and `PublishInProgress`/`StartProductPublish`; updated tests and documentation.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] verification | ProductEditor transition action rename smoke

- Source: `raw/verification/2026-05-09-product-editor-transition-action-rename-smoke/`
- Action: Ran Gradle unit/build verification and Android CLI smoke journey for signup plus product registration after ProductEditor naming cleanup.
- Updated: `raw/verification/2026-05-09-product-editor-transition-action-rename-smoke/`, `raw/README.md`, `wiki/05-qa/verification-report-2026-05-09-product-editor-transition-action-rename-smoke.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/log.md`.

## [2026-05-09] planning | v3 topology-first API correction

- Source: user feedback on `wiki/03-engineering/afsm-v3-topology-first-api.md`
- Action: Corrected the v3 topology-first pseudo API away from `transition<From, Event, To>` plus `goTo(state, commands, effects)` and toward a `from<FromState> { on<Event>().to<ToState>() }` topology companion with plain Kotlin typed receiver reducers.
- Updated: `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] planning | v3 typed-handler API correction

- Source: user feedback recalling the prior no-DSL discussion
- Action: Corrected the v3 topology-first page again to prefer plain Kotlin `when`, concrete State/Event handler signatures, and `transitionTo` next-state extraction instead of a `from/on/to` DSL companion.
- Updated: `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] maintenance | v3 canonical synthesis cleanup

- Source: user feedback about poor conversation/wiki sync and fragmented v3 documentation
- Action: Rewrote the v3 page as the canonical `Afsm v3 Typed Handler API` synthesis and added rules requiring future design corrections to update canonical pages, not only append logs.
- Updated: `AGENTS.md`, `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`, `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] decision | v3 phased state with hidden entry policy

- Source: user discussion on abstract state diagrams, phase-only transitions, and hidden context update rules
- Action: Reworked the canonical v3 direction from typed sealed-state handlers to a phased-state profile where reducers call `transitionTo(Phase)` and feature-local `PhaseEntryPolicy` owns context normalization plus command/effect entry rules.
- Updated: `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | afsm-core phased-state spike

- Source: user request to validate `AfsmPhasedState`, `AfsmPhaseEntryPolicy`, `transitionTo(Phase)`, and `updateContext` as real Kotlin code
- Action: Added a minimal phased-state API spike to `afsm-core`, executable ProductEditor-like tests, and verification notes.
- Updated: `afsm-core/`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | AfsmPhasedStateMachine helper

- Source: user request to hide direct `Afsm.phased(...)` setup and let reducers call `transitionTo(Phase)` directly
- Action: Added `AfsmPhasedStateMachine`, refactored the phased compile check to use the helper, and documented the API ergonomics finding.
- Updated: `afsm-core/`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | ProductEditor phased-state helper spike

- Source: user request and correction that only real data should be separated from state
- Action: Refactored ProductEditor to `State = Phase + Context`, kept flow states such as `SavingDraft` and `DraftSaved` as phases, moved `ProductDraft` into context, and made reducers call `transitionTo(ProductEditorPhase.X)` while phase entry policy updates context and emits commands.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] decision | v3 executable statechart DSL

- Source: user request to rely on deeper FSM analysis and external references for the best Android FSM structure
- Action: Added the canonical `Afsm v3 Executable DSL` plan, superseded the phased-state helper as the public v3 recommendation, and recorded the implementation plan for DSL compile/interpreter/graph/ProductEditor migration spikes.
- Updated: `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/afsm-v3-topology-first-api.md`, `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Afsm executable DSL core spike

- Source: `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`
- Action: Added a minimal executable DSL builder/interpreter and ProductEditor-like tests for phase transitions, context assignment, entry actions, guard fallback, typed payload phases, and effect emission.
- Updated: `afsm-core/`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Afsm executable DSL topology spike

- Source: `afsm-core/src/main/kotlin/afsm/core/AfsmTopology.kt`
- Action: Added static topology metadata and Mermaid export, then refined the DSL branch shape so graph edges are declared at build time rather than inferred from runtime-only `transitionTo` calls.
- Updated: `afsm-core/`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | ProductEditor executable DSL migration

- Source: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`
- Action: Migrated ProductEditor from the phased helper to the executable DSL, preserved `State = Phase + Context`, added topology assertions, and updated sample documentation.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] verification | ProductEditor executable DSL smoke

- Source: `raw/verification/2026-05-09-product-editor-executable-dsl-smoke/`
- Action: Ran Android CLI smoke journey after the ProductEditor executable DSL migration and captured layout/screenshot evidence for register, review rejection, resubmission, approval, publish, and catalog return.
- Updated: `raw/verification/2026-05-09-product-editor-executable-dsl-smoke/`, `raw/README.md`, `wiki/05-qa/verification-report-2026-05-09-product-editor-executable-dsl-smoke.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Afsm DSL API cleanup and mmd generation

- Source: user feedback on `.mmd`-only graph output, `assign`, `AfsmPhasedStateMachine`, and `AfsmEventBuilder`.
- Action: Removed the phased helper API from current core code, renamed unclear DSL terms, switched topology rendering to `toMmd()`, and added a sample Gradle task that writes the ProductEditor state graph as a `.mmd` file.
- Updated: `afsm-core/`, `sample-shop/build.gradle.kts`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorMmdExportTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/afsm-phased-core-spike.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] planning | KSP mmd generation design

- Source: user request to design KSP-based automatic `.mmd` discovery for multiple state machines.
- Action: Corrected the KSP graph generation design to annotate `StateMachine` classes, generate a registry, execute real compiled topology through `AfsmGraphSource`, and write one `.mmd` per registered machine.
- Updated: `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | KSP mmd generation slice

- Source: `afsm-graph-ksp/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`
- Action: Implemented `@AfsmGraph` class discovery, generated graph registry code, registry-driven `.mmd` writing, and ProductEditor annotation-based graph export.
- Updated: `afsm-core/`, `afsm-graph-ksp/`, `sample-shop/build.gradle.kts`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorMmdExportTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Executable DSL ignored and invalid branches

- Source: `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`
- Action: Added `ignore(...)` and `invalid(...)` DSL branches so reducers can preserve non-graph transition decisions while keeping diagrams focused on real state transitions.
- Updated: `afsm-core/`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Auth graphable DSL migration

- Source: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/AuthStateMachine.kt`
- Action: Migrated Auth to the executable DSL, annotated it with `@AfsmGraph`, and verified `generateAfsmMmd` emits both Auth and ProductEditor `.mmd` files from the generated registry.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/AuthStateMachine.kt`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorMmdExportTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-09] implementation | Afsm statechart naming cleanup

- Source: user feedback on `AfsmStateMachine`/`AfsmMachine`, single-state Android usage, topology forwarding, `ignore(...)`, and repeated generic lists.
- Action: Renamed the executable DSL concept to `AfsmStateChart`, introduced `AfsmChartState`, added `AfsmStateChartMachine`, migrated Auth/ProductEditor adapters, and synchronized the canonical v3 wiki guidance.
- Updated: `afsm-core/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/AuthStateMachine.kt`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-10] implementation | AfsmState phase/context model validation

- Source: user request to verify whether all Afsm state should use `phase + context`.
- Action: Added `AfsmState<P, X>` as the standard phase/context state data class, deprecated `AfsmChartState`, made `AfsmStateChart` implement `AfsmStateMachine<AfsmState<P, X>, ...>` and `AfsmGraphSource`, migrated ProductEditor to a typealias plus chart delegation, and verified `.mmd` generation still works.
- Updated: `afsm-core/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/AuthStateMachine.kt`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `afsm-core/src/test/kotlin/afsm/core/AfsmExecutableDslCompileCheckTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-10] planning | Afsm reference architecture review

- Source: user request to compare Afsm against external state-machine and reducer references.
- Action: Added a reference review comparing current Afsm to XState, SCXML, Tinder StateMachine, KStateMachine, Redux, Elm, Square Workflow, and Android guidance; identified API hardening priorities before public release.
- Updated: `wiki/03-engineering/afsm-reference-architecture-review.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/log.md`.

## [2026-05-10] implementation | Afsm API hardening loop

- Source: user request to unify command terminology, rename `AfsmStateMachine`/DSL concepts, add DSL validation, add `onExit`, expand topology metadata, and define command failure/cancellation policy.
- Action: Implemented `AfsmReducer`, `AfsmMachine`, `command(...)`, `onExit`, `AfsmDefinitionException`, richer topology metadata, `AfsmCommandFailurePolicy`, sample migrations, and verification for core/runtime/ViewModel/sample-shop.
- Updated: `afsm-core/`, `afsm-runtime/`, `afsm-viewmodel/`, `afsm-graph-ksp/`, `sample-shop/src/main/kotlin/`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/afsm-reference-architecture-review.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Public API alias removal and README

- Source: user request to decide when to remove deprecated aliases and prepare public README/API docs.
- Action: Removed pre-release aliases from source, added root README and public API reference, and synchronized canonical wiki pages with the current `AfsmReducer` / `AfsmMachine` API vocabulary.
- Updated: `README.md`, `docs/afsm-public-api.md`, `afsm-core/`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/01-product/android-fsm-library-strategy.md`, `wiki/03-engineering/android-fsm-architecture.md`, `wiki/03-engineering/afsm-viewmodel-integration.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/03-engineering/afsm-reference-architecture-review.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Maven local publication setup

- Source: release-readiness autopilot loop after public README/API docs.
- Action: Added Maven Local publication metadata for the four library modules and verified `publishToMavenLocal`.
- Updated: `build.gradle.kts`, `afsm-core/build.gradle.kts`, `afsm-runtime/build.gradle.kts`, `afsm-viewmodel/build.gradle.kts`, `afsm-graph-ksp/build.gradle.kts`, `README.md`, `docs/afsm-public-api.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Maven Local consumer smoke

- Source: release-readiness autopilot loop after Maven Local publication setup.
- Action: Added a separate Android consumer build that resolves Afsm from Maven Local, compiles ViewModel integration, and runs the KSP graph processor.
- Updated: `consumer-smoke/`, `scripts/verify-consumer-smoke.sh`, `README.md`, `docs/afsm-public-api.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Release readiness warning triage

- Source: release-readiness autopilot loop after consumer smoke.
- Action: Investigated Gradle deprecation warnings and documented the current local release gate, remaining product decisions, and warning policy.
- Updated: `docs/release-readiness.md`, `README.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Kotlin explicit API gate

- Source: public API stability autopilot loop.
- Action: Enabled Kotlin explicit API mode for all Afsm library modules and documented it as a release gate.
- Updated: `afsm-core/build.gradle.kts`, `afsm-runtime/build.gradle.kts`, `afsm-viewmodel/build.gradle.kts`, `afsm-graph-ksp/build.gradle.kts`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Binary API validation gate

- Source: public release-readiness autopilot loop and JetBrains binary compatibility validator documentation.
- Action: Added binary API validation, generated module API dumps, trimmed avoidable `@PublishedApi` ABI exposure, and added `apiCheck` to release verification.
- Updated: `build.gradle.kts`, `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`, `afsm-core/api/`, `afsm-runtime/api/`, `afsm-viewmodel/api/`, `afsm-graph-ksp/api/`, `README.md`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Pre-release changelog

- Source: release-readiness autopilot loop after binary API validation.
- Action: Added the initial changelog and linked it from public docs.
- Updated: `CHANGELOG.md`, `README.md`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Contribution guardrails

- Source: user emphasis on TDD/spec-based project flow and release-readiness autopilot loop.
- Action: Added public contribution rules covering engineering principles, test integrity, API changes, verification, and documentation.
- Updated: `CONTRIBUTING.md`, `README.md`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | One-command local release verification

- Source: release-readiness autopilot loop after contribution guardrails.
- Action: Added a canonical one-command local release verification script and updated public docs to use it.
- Updated: `scripts/verify-release-local.sh`, `README.md`, `CONTRIBUTING.md`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Maven publication metadata audit

- Source: release-readiness autopilot loop after local verification script.
- Action: Inspected generated Maven Local POMs and documented which remote-publication metadata remains blocked on product decisions.
- Updated: `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | ProductEditor submit transition readability cleanup

- Source: user feedback that `submitDraft` hurt readability in `ProductEditorStateMachine.kt`.
- Action: Inlined submit/resubmit phase transitions and limited helpers to context transformations.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | ProductEditor guarded transition cleanup

- Source: user feedback that two consecutive `transitionTo` calls looked unlike a state machine.
- Action: Replaced invalid saved-draft submit transition with an `otherwise` stayed branch, surfaced the validation error in `DraftSaved`, and added unit coverage.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorScreen.kt`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Afsm DSL KDoc expansion

- Source: user feedback that Afsm DSL KDoc did not explain function parameters.
- Action: Added detailed KDoc for public DSL builders, branch APIs, scopes, runtime parameters, and topology metadata parameters.
- Updated: `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | AfsmMachineAdapter removal

- Source: user request to remove `AfsmMachineAdapter` and report any remaining boilerplate.
- Action: Removed the adapter from `afsm-core`, migrated Auth to direct `AfsmState<AuthPhase, AuthContext>` usage, refreshed API dump, and synchronized public/wiki docs.
- Updated: `afsm-core/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/auth/AuthStateMachineTest.kt`, `CHANGELOG.md`, `docs/afsm-public-api.md`, `docs/sample-shop-afsm-guide.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] decision | AfsmState factory spike

- Source: user request to validate whether `authState()` / `productEditorState()` boilerplate should be commonized.
- Action: Spiked `AfsmStateFactory`, found the required explicit singleton phase type arguments too costly, rejected the public API, and documented the conclusion.
- Updated: `docs/sample-shop-afsm-guide.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | AfsmGraphReducer feature-boundary cleanup

- Source: user request to reduce `ProductEditorMachine` / `AuthMachine` five-generic typealias repetition and continue senior-level API hardening.
- Action: Added `AfsmGraphReducer`, made `AfsmMachine` extend it, migrated Auth/ProductEditor/consumer-smoke graphable machines to state-based aliases and singleton objects, updated docs/wiki guidance, and re-ran the local release gate including Maven Local consumer smoke.
- Updated: `afsm-core/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/auth/AuthStateMachineTest.kt`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`, `consumer-smoke/`, `README.md`, `docs/afsm-public-api.md`, `docs/sample-shop-afsm-guide.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/01-product/android-fsm-library-strategy.md`, `wiki/03-engineering/android-fsm-architecture.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] meeting | Afsm Public API Usability Review

- Source: user request to run five sub-agent reviews of public API complexity and usability.
- Action: Recorded the review verdict, common findings, runtime risks, and usability hardening plan.
- Updated: `wiki/08-meetings/2026-05-11-afsm-public-api-usability-review.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-05-11] implementation | Public API usability hardening

- Source: Afsm public API usability review and user request to prioritize simple, understandable usage.
- Action: Added `ViewModel.afsmHost(machine = ...)`, changed standard sample usage to the simpler overload, hardened `AfsmHost` command/event/invalid defaults, refreshed README onboarding, and updated API docs/wiki.
- Updated: `afsm-runtime/`, `afsm-viewmodel/`, `sample-shop/`, `consumer-smoke/`, `README.md`, `docs/afsm-public-api.md`, `docs/sample-shop-afsm-guide.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-runtime-dispatch-loop.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-11] meeting | Afsm 10-agent usability POC

- Source: user request to run 10 Android developer POC reviews before deciding the next public structure.
- Action: Recorded cross-agent adoption verdict, common usability risks, release blockers, and next structure direction.
- Updated: `wiki/08-meetings/2026-05-11-afsm-10-agent-usability-poc.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-11] implementation | Afsm usability hardening v2

- Source: user request to execute the full improvement plan after the 10-agent POC review.
- Action: Added `afsm-compose`, renamed the graphable public boundary to `AfsmMachine`, introduced `AfsmPhaseMachine`, added dynamic initial-state hosting, bounded command queue capacity, documented request-id stale command handling through Checkout, improved MMD output, and refreshed public onboarding docs.
- Updated: `afsm-core/`, `afsm-runtime/`, `afsm-viewmodel/`, `afsm-compose/`, `sample-shop/`, `consumer-smoke/`, `README.md`, `CHANGELOG.md`, `docs/`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/01-product/android-fsm-library-strategy.md`, `wiki/03-engineering/`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-14] meeting | Afsm 10-agent CTO review

- Source: user request to keep looping until global Android developers would feel Afsm is attractive for complex screens.
- Action: Recorded the follow-up 10-agent review and CTO synthesis, including internal-beta verdict, release blockers, accepted/deferred feedback, and execution order.
- Updated: `wiki/08-meetings/2026-05-14-afsm-10-agent-cto-review.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-14] implementation | Afsm adoption hardening loop

- Source: `wiki/08-meetings/2026-05-14-afsm-10-agent-cto-review.md`.
- Action: Hardened public ABI, guarded Checkout completion, hardened MMD output paths, added modeling rules, updated public docs, and verified the local release gate.
- Updated: `afsm-core/`, `afsm-graph-ksp/`, `afsm-runtime/`, `afsm-viewmodel/`, `sample-shop/`, `README.md`, `docs/`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-14] implementation | Runtime pressure and effect lifecycle hardening

- Source: CTO execution order item for runtime pressure and lifecycle tests.
- Action: Added fail-fast command queue overflow handling, documented the policy, and added tests for command queue saturation plus default no-replay effect delivery.
- Updated: `afsm-runtime/`, `README.md`, `docs/afsm-public-api.md`, `docs/modeling-rules.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-runtime-dispatch-loop.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-14] documentation | Restoration, effect, and command policy

- Source: CTO execution order item for restoration/effect/command policy guide.
- Action: Added a public Android-facing policy guide and linked it from onboarding docs.
- Updated: `docs/restoration-effect-command-policy.md`, `README.md`, `docs/afsm-public-api.md`, `docs/modeling-rules.md`, `docs/sample-shop-afsm-guide.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-14] implementation | Graphable Checkout and curated examples

- Source: user request to improve and curate usage examples until Afsm feels attractive for complex Android screens.
- Action: Converted Checkout to a graphable phase/context machine, added generated graph coverage, created an example catalog and Checkout walkthrough, and updated public onboarding docs.
- Updated: `sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt`, `README.md`, `docs/examples.md`, `docs/checkout-walkthrough.md`, `docs/modeling-rules.md`, `docs/sample-shop-afsm-guide.md`, `docs/testing-guide.md`, `wiki/03-engineering/afsm-example-catalog.md`, `wiki/03-engineering/sample-shop-reference-app.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-14] documentation | Primary example walkthroughs

- Source: follow-up review of the example catalog after Checkout was promoted.
- Action: Added dedicated Auth and ProductEditor walkthroughs, then linked all three primary walkthroughs from README, the example catalog, the sample guide, and wiki.
- Updated: `docs/auth-walkthrough.md`, `docs/product-editor-walkthrough.md`, `docs/examples.md`, `README.md`, `docs/sample-shop-afsm-guide.md`, `wiki/03-engineering/afsm-example-catalog.md`, `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-16] implementation | GitHub README and CI

- Source: user request to proceed with GitHub first-screen polish after creating the private repository.
- Action: Added GitHub Actions CI, README badges/quickstart/status, release-readiness CI documentation, and Gradle-argument forwarding in verification scripts.
- Updated: `.github/workflows/ci.yml`, `README.md`, `docs/release-readiness.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `scripts/verify-release-local.sh`, `scripts/verify-consumer-smoke.sh`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-19] implementation | Six-agent usability hardening loop

- Source: user request to continue `/goal 12` style usability loops with six Android developer subagents per round.
- Action: Ran six initial usability reviewers and six post-change reviewers, added terminal-state DSL convenience, simplified README first-use onboarding, clarified graph generation setup, aligned Auth/Checkout render-state sample boundaries, documented ProductEditor execution order, and added internal beta pilot criteria.
- Updated: `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`, `afsm-core/api/afsm-core.api`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/`, `README.md`, `CHANGELOG.md`, `consumer-smoke/README.md`, `docs/`, `wiki/08-meetings/2026-05-19-afsm-6-agent-usability-loop.md`, `wiki/index.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-19] implementation | Graph plugin and ProductEditor render-state loop

- Source: follow-up six-agent usability review finding that `.mmd` generation still required app-owned export wiring and ProductEditor exposed internal FSM phase details to Compose.
- Action: Added `io.github.afsm.graph` Gradle plugin, migrated `sample-shop` and `consumer-smoke` graph generation to the plugin, added ProductEditor render-state mapping, and refreshed public docs/wiki.
- Updated: `afsm-graph-gradle-plugin/`, `settings.gradle.kts`, `sample-shop/build.gradle.kts`, `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/`, `consumer-smoke/`, `scripts/verify-release-local.sh`, `scripts/verify-consumer-smoke.sh`, `README.md`, `CHANGELOG.md`, `docs/`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-19] implementation | Graph tooling verification hardening

- Source: fourth six-agent usability review after graph Gradle plugin introduction.
- Action: Added KSP processor functional tests, graph Gradle plugin TestKit functional tests, normal unit-test/export-test separation, no-registry failure messaging, and consumer-smoke `.mmd` file assertions.
- Updated: `afsm-graph-ksp/`, `afsm-graph-gradle-plugin/`, `scripts/verify-consumer-smoke.sh`, `docs/graph-generation.md`, `docs/release-readiness.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-ksp-mmd-generation.md`, `wiki/06-project/implementation-log.md`, `wiki/08-meetings/2026-05-19-afsm-6-agent-usability-loop.md`, `wiki/log.md`.

## [2026-05-20] implementation | Version alignment and command-result pressure hardening

- Source: fifth six-agent usability review focused on external setup, graph version behavior, runtime pressure, and sample adoption clarity.
- Action: Added shared `afsmVersion`, generated the graph plugin's default processor coordinate from that version, made `consumer-smoke` verify the current version with a clean dependency-refreshed fixture build, added command-result event overflow fail-fast handling, and improved README/example adoption guidance.
- Updated: `gradle.properties`, `build.gradle.kts`, `afsm-runtime/`, `afsm-graph-gradle-plugin/`, `consumer-smoke/`, `scripts/verify-consumer-smoke.sh`, `README.md`, `docs/`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`, `wiki/08-meetings/2026-05-19-afsm-6-agent-usability-loop.md`, `wiki/log.md`.

## [2026-05-21] implementation | Case-oriented DSL usability loop

- Source: user feedback that the public DSL direction is good, but `stay`,
  `otherwise`, and `transitionTo { updateContext(...) }` feel hard for Android
  developers.
- Action: Accepted breaking API cleanup, added the `case(...)` event-branch API,
  kept context changes under `updateContext(...)` including an event-aware
  `updateContext { context, event -> ... }` overload, added direct effect
  helpers, and began migrating samples to the style where `transitionTo` only
  means phase change.
- Updated: `afsm-core/src/main/kotlin/afsm/core/AfsmMachineDsl.kt`,
  `afsm-core/src/test/kotlin/afsm/core/AfsmExecutableDslCompileCheckTest.kt`,
  `consumer-smoke/app/src/main/kotlin/afsm/consumer/smoke/ConsumerSmoke.kt`,
  `sample-shop/src/main/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachine.kt`,
  `sample-shop/src/main/kotlin/afsm/sample/shop/feature/auth/AuthStateMachine.kt`,
  `sample-shop/src/main/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachine.kt`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-21] implementation | Public condition terminology cleanup

- Source: follow-up review of the case-oriented DSL public API vocabulary.
- Action: Renamed public topology metadata from `guardLabel` to
  `conditionLabel`, aligned `ignore`/`invalid` optional predicates with
  `condition = { ... }`, and updated canonical docs/wiki wording.
- Updated: `afsm-core/`, `sample-shop/`, `docs/`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-21] implementation | Explicit validation branch conditions

- Source: follow-up review of validation cases after removing DSL-level
  `otherwise`.
- Action: Made Auth and ProductEditor invalid validation branches declare
  explicit `condition = ...` predicates, and updated public examples/wiki.
- Updated: `sample-shop/`, `afsm-core/src/test/kotlin/afsm/core/AfsmExecutableDslCompileCheckTest.kt`,
  `docs/`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/03-engineering/sample-shop-reference-app.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-21] implementation | Payload factory ordering and graph visibility hardening

- Source: six-agent Android developer usability review of the case-oriented
  DSL.
- Action: Moved payload phase factory execution after exit/case actions, made
  named no-transition condition cases visible in Flow `.mmd`, fixed Checkout
  missing-product conditions/tests, and corrected public docs.
- Updated: `afsm-core/`, `sample-shop/`, `README.md`, `docs/`,
  `wiki/index.md`,
  `wiki/00-context/current-state.md`, `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/03-engineering/afsm-v3-terminology-transition-actions.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-05-21-afsm-6-agent-dsl-usability-review.md`,
  `wiki/log.md`.

## [2026-05-21] implementation | Graph plugin Flow and Full options

- Source: six-agent graph usability review finding that `Full` was available in
  core but not from `generateAfsmMmd`.
- Action: Added `afsmGraph.mmdOptions`, `-PafsmMmdOptions=Full`, generated test
  option mapping, TestKit coverage, and docs.
- Updated: `afsm-graph-gradle-plugin/`, `README.md`, `docs/afsm-public-api.md`,
  `docs/graph-generation.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-21] implementation | ProductEditor save event naming cleanup

- Source: six-agent DSL usability review finding that `DraftSaved` was both a
  phase and an event.
- Action: Renamed the ProductEditor save-result event to `DraftSaveCompleted`
  while keeping `DraftSaved` as the phase.
- Updated: `sample-shop/`, `afsm-core/src/test/kotlin/afsm/core/AfsmExecutableDslCompileCheckTest.kt`,
  `docs/product-editor-walkthrough.md`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-23] implementation | Entry command label usability cleanup

- Source: user review that Afsm still does not feel natural for Android
  developers and that separate `commandLabels` metadata is hard to justify.
- Action: Changed entry/exit DSL actions so graph labels are declared on the
  actual `command(label = ...) { ... }` / `effect(label = ...) { ... }`
  statements, removed beginner-facing `Afsm.stay(...)`, simplified Auth no-op
  enumeration, and renamed sample condition helpers toward domain intent.
- Updated: `afsm-core/`, `sample-shop/`, `README.md`, `docs/`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-05-23] implementation | First-use API terminology cleanup

- Source: six-agent review from the perspective of Android developers seeing
  Afsm for the first time.
- Action: Renamed first-use public vocabulary to `phase`, `data`, and
  `handled`; removed public `AfsmPhaseMachine`; added an Android-first getting
  started guide; updated samples, tests, docs, and canonical wiki pages.
- Updated: `afsm-core/`, `afsm-runtime/`, `afsm-viewmodel/`,
  `afsm-graph-ksp/`, `sample-shop/`, `consumer-smoke/`, `README.md`, `docs/`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/03-engineering/`, `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-05-23-afsm-6-agent-first-use-review.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-05-23] implementation | Second first-use usability hardening

- Source: follow-up six-agent review from first-time Android developer,
  architecture, Kotlin API, sample POC, docs, and CTO/adoption perspectives.
- Action: Made DSL branch predicates and payload phase factories read-only,
  moved getting-started to a minimal Draft-first flow, clarified API choice and
  phase payload rules, reduced Checkout `ignore(...)` enumeration, and made
  sample ViewModel state/effect types explicit.
- Updated: `afsm-core/`, `sample-shop/`, `README.md`, `docs/`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-05-23-afsm-6-agent-second-first-use-review.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-05-25] implementation | Draft quickstart consumer compile check

- Source: API usability review of whether a first-time Android developer can
  paste the getting-started Draft machine and ViewModel without hitting API
  drift.
- Action: Mirrored the Draft quickstart in `consumer-smoke`, annotated it for
  graph export, and extended consumer smoke verification to check its `.mmd`
  output.
- Updated: `consumer-smoke/`, `scripts/verify-consumer-smoke.sh`, `README.md`,
  `docs/getting-started.md`, `docs/release-readiness.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] implementation | Direct command handler lambda examples

- Source: API usability review of the first ViewModel code Android developers
  copy from README/getting-started.
- Action: Replaced beginner-facing `AfsmCommandHandler { ... }` wrapper usage
  with direct `commandHandler = { command: Command, dispatch -> ... }` lambdas
  in docs, sample ViewModels, and consumer smoke fixtures.
- Updated: `sample-shop/`, `consumer-smoke/`, `README.md`, `docs/`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Getting-started paste checklist

- Source: API usability review of where first-time Android developers pause
  before pasting the Draft machine into an app module.
- Action: Added dependency, AndroidX, file-layout, and import checklists at the
  start of `docs/getting-started.md`, and explicitly deferred graph generation
  until after the machine is useful.
- Updated: `docs/getting-started.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Draft command failure path

- Source: API usability review of the first repository-backed Draft example.
- Action: Added `DraftSaveFailed(message)` to the quickstart contract, modeled
  `Saving -> Editing` failure recovery with `errorMessage`, and changed the
  ViewModel command handler to dispatch success/failure result events.
- Updated: `README.md`, `docs/getting-started.md`, `docs/examples.md`,
  `consumer-smoke/`, `scripts/verify-consumer-smoke.sh`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Getting-started ViewModel scaffold

- Source: API usability review of the `DraftViewModel.kt` paste path in
  `docs/getting-started.md`.
- Action: Replaced the partial host-only snippet with a full `DraftViewModel`
  scaffold including repository contract, `StateFlow<DraftState>`, and
  `onEvent(event)` forwarding.
- Updated: `docs/getting-started.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Getting-started initial entry note

- Source: API usability review of how first-time users start initial repository
  work from a machine.
- Action: Added a note that initial state construction does not run `onEnter`;
  startup work should come from an explicit event such as `ScreenEntered`.
- Updated: `docs/getting-started.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Command failure test guidance

- Source: API usability review of the first machine test path after adding
  `DraftSaveFailed`.
- Action: Added command failure result testing to `docs/testing-guide.md` and
  README's feature-test checklist.
- Updated: `README.md`, `docs/testing-guide.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] api-docs | Command handler default behavior

- Source: API usability review of `ViewModel.afsmHost(...)` signatures and the
  `AfsmCommandHandler.none()` default.
- Action: Added KDoc and public API documentation that the default command
  handler intentionally ignores commands and is only for no-command machines;
  Kotlin callers should normally pass a direct command handler lambda.
- Updated: `afsm-runtime/`, `afsm-viewmodel/`, `docs/afsm-public-api.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Graph generation setup checklist

- Source: API usability review of the first graph/KSP setup path after the
  getting-started guide defers graph generation.
- Action: Added a preflight checklist and documented Maven Local repository
  setup for both plugin and dependency resolution in `docs/graph-generation.md`.
- Updated: `docs/graph-generation.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Checkout ViewModel startup snippet

- Source: API usability review of the Checkout walkthrough after adding the
  getting-started initial-entry note.
- Action: Replaced `commandHandler = ...` with a complete ViewModel startup
  bridge that dispatches `ScreenEntered` and shows command result handling.
- Updated: `docs/checkout-walkthrough.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] wiki | ViewModel integration sync

- Source: Stale API check after documenting `AfsmCommandHandler.none()` and
  direct command handler lambdas.
- Action: Updated `wiki/03-engineering/afsm-viewmodel-integration.md` to match
  the current reducer overload order and command-handler default guidance.
- Updated: `wiki/03-engineering/afsm-viewmodel-integration.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Auth ViewModel wiring snippet

- Source: API usability review of the smallest real Android walkthrough.
- Action: Replaced the command-handler comment with a full `AuthViewModel`
  wiring snippet that dispatches typed success/failure events.
- Updated: `docs/auth-walkthrough.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Minimal Draft example links

- Source: API usability review of the example catalog after strengthening the
  getting-started and consumer-smoke Draft path.
- Action: Updated the Minimal Draft row and description to point to
  `docs/getting-started.md` and the consumer-smoke `DraftQuickstart.kt` mirror.
- Updated: `docs/examples.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Modeling rules reading order

- Source: API usability review of stale first-reading links after the Draft
  quickstart became the canonical first-use path.
- Action: Updated `docs/modeling-rules.md` to start with
  `docs/getting-started.md`, then examples, Auth, and Checkout.
- Updated: `docs/modeling-rules.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Sample guide API feedback sync

- Source: Stale wording scan after aligning public onboarding around
  `AfsmMachine<State, Event, Command, Effect>`.
- Action: Reframed `AfsmReducer` as a lower-level runtime contract in
  `docs/sample-shop-afsm-guide.md`.
- Updated: `docs/sample-shop-afsm-guide.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] verification | Consumer smoke Draft tests

- Source: API usability review of whether the Draft quickstart failure path was
  executable in the external consumer gate.
- Action: Added consumer-smoke JVM tests for Draft command emission and save
  failure recovery, made `verify-consumer-smoke.sh` run them, and fixed the
  quickstart failure branch so `updateData` and `transitionTo` run in the same
  `case`.
- Updated: `consumer-smoke/`, `scripts/verify-consumer-smoke.sh`,
  `README.md`, `docs/getting-started.md`, `docs/release-readiness.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Case composition rule

- Source: Follow-up after consumer-smoke tests exposed the sibling
  `updateData` / `transitionTo` quickstart bug.
- Action: Documented that multi-action event handling must use one
  `case { ... }`, and that top-level shorthand calls are separate alternatives.
- Updated: `afsm-core/`, `docs/getting-started.md`,
  `docs/modeling-rules.md`, `docs/afsm-public-api.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Effect boundary in first-use docs

- Source: Follow-up API usability review of the first-time Android developer
  path.
- Action: Documented that `AfsmNoEffect` is the starting point for screens with
  no UI one-shot output, and that `afsm-compose` is only needed when a Compose
  route collects effects.
- Updated: `README.md`, `docs/getting-started.md`, `docs/afsm-public-api.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | First quickstart JVM tests

- Source: Follow-up API usability review of the first-time Android developer
  path.
- Action: Added the first two Draft transition tests to getting-started before
  ViewModel wiring, matching the consumer-smoke executable quickstart tests.
- Updated: `docs/getting-started.md`, `docs/testing-guide.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] docs+fixture | Quickstart test dependency

- Source: Follow-up after adding first JUnit quickstart tests.
- Action: Added explicit JUnit dependency guidance to quickstart docs and the
  consumer-smoke fixture.
- Updated: `README.md`, `docs/getting-started.md`,
  `docs/release-readiness.md`, `consumer-smoke/`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] fixture | Draft quickstart mirror formatting

- Source: Follow-up mirror review after updating getting-started snippets.
- Action: Reformatted the consumer-smoke Draft ViewModel command-handler block
  to match the public getting-started snippet.
- Updated: `consumer-smoke/app/src/main/kotlin/afsm/consumer/smoke/DraftQuickstart.kt`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] api-docs | Low-level Afsm helper KDoc

- Source: Follow-up API surface review for first-time Android developers.
- Action: Added KDoc that frames `Afsm` transition factory helpers as custom
  reducer support and directs normal feature code to `afsmMachine { ... }`.
- Updated: `afsm-core/src/main/kotlin/afsm/core/Afsm.kt`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] wiki | Effect policy open-question cleanup

- Source: Follow-up stale-question review after first-use effect documentation.
- Action: Moved UI one-shot modeling and required navigation durability from
  open questions to resolved policy.
- Updated: `wiki/00-context/open-questions.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Example reading path test loop

- Source: Follow-up after adding first quickstart JVM tests.
- Action: Added the quickstart test loop to example and modeling-rule reading
  orders before larger sample adoption.
- Updated: `docs/examples.md`, `docs/modeling-rules.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | README first-use test step

- Source: Follow-up after aligning example reading order with first JVM tests.
- Action: Added plain JVM transition tests to README's first-use short version.
- Updated: `README.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] test | Case composition regression

- Source: Follow-up after the Draft quickstart sibling `updateData` /
  `transitionTo` bug.
- Action: Added an `afsm-core` DSL regression test that locks top-level
  shorthand branches as alternatives, not merged actions.
- Updated: `afsm-core/src/test/kotlin/afsm/core/AfsmExecutableDslCompileCheckTest.kt`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] test | Draft quickstart validation branch

- Source: Follow-up quickstart test coverage review.
- Action: Added a missing-title validation test to getting-started and
  consumer-smoke Draft quickstart tests.
- Updated: `docs/getting-started.md`,
  `consumer-smoke/app/src/test/kotlin/afsm/consumer/smoke/DraftQuickstartTest.kt`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | README and release quickstart sync

- Source: Follow-up after expanding Draft quickstart transition tests.
- Action: Reformatted the README Draft ViewModel snippet and updated
  release-readiness to include validation branch coverage.
- Updated: `README.md`, `docs/release-readiness.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] api+test | Afsm test helper quickstart dogfood

- Source: First-use testing ergonomics review.
- Action: Added `afsm-test` transition assertion helpers and dogfooded them in
  Draft quickstart tests through `consumer-smoke`.
- Updated: `settings.gradle.kts`, `afsm-test/`, `consumer-smoke/`,
  `scripts/verify-release-local.sh`, `README.md`, `docs/getting-started.md`,
  `docs/testing-guide.md`, `docs/afsm-public-api.md`,
  `docs/release-readiness.md`, `CHANGELOG.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] implementation | Sample-shop test helper dogfood

- Source: Follow-up after adding `afsm-test`.
- Action: Updated sample-shop state-machine tests to use `afsm-test` helpers
  for transition assertions while leaving render-state and topology checks
  explicit.
- Updated: `sample-shop/build.gradle.kts`,
  `sample-shop/src/test/kotlin/afsm/sample/shop/feature/auth/AuthStateMachineTest.kt`,
  `sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt`,
  `sample-shop/src/test/kotlin/afsm/sample/shop/feature/editor/ProductEditorStateMachineTest.kt`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Changelog API vocabulary cleanup

- Source: API usability review of release notes for first-time Android
  developers.
- Action: Updated `CHANGELOG.md` so the unreleased Added section uses the
  current `phase`, `data`, and `Handled` vocabulary, while superseded
  pre-release DSL names are listed only under Removed.
- Updated: `CHANGELOG.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] test+docs | Draft ViewModel consumer test

- Source: First-use testing review after adding machine transition helpers.
- Action: Added external-consumer Draft ViewModel wiring tests with a test main
  dispatcher and documented the same pattern in the testing guide.
- Updated: `consumer-smoke/app/build.gradle.kts`,
  `consumer-smoke/app/src/test/kotlin/afsm/consumer/smoke/DraftViewModelTest.kt`,
  `consumer-smoke/README.md`, `docs/testing-guide.md`,
  `docs/release-readiness.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | Getting-started ViewModel test link

- Source: Review after adding external-consumer Draft ViewModel tests.
- Action: Added a getting-started bridge from pure Draft machine tests to the
  first ViewModel wiring test pattern and its executable consumer-smoke mirror.
- Updated: `docs/getting-started.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | README ViewModel test link

- Source: Review of the README first-use short path after adding ViewModel
  consumer tests.
- Action: Added a ViewModel wiring test step and linked README readers to the
  testing guide and executable `consumer-smoke` Draft ViewModel test.
- Updated: `README.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] test+docs | Command failure boundary consumer test

- Source: First-use command failure boundary review.
- Action: Added a consumer-smoke test for unexpected command handler exceptions
  using `AfsmCommandFailurePolicy.Record` and documented that expected
  repository failures should remain typed result events.
- Updated:
  `consumer-smoke/app/src/test/kotlin/afsm/consumer/smoke/DraftCommandFailurePolicyTest.kt`,
  `consumer-smoke/README.md`, `docs/getting-started.md`,
  `docs/testing-guide.md`, `docs/restoration-effect-command-policy.md`,
  `docs/release-readiness.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | First-use host config guidance

- Source: First-use runtime policy review after command failure boundary tests.
- Action: Added a getting-started decision table for when to leave
  `AfsmConfig` at defaults and when to configure hosted runtime policy.
- Updated: `docs/getting-started.md`, `docs/afsm-public-api.md`,
  `docs/testing-guide.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | ViewModel test fixture boundary

- Source: First-use testing docs review after adding `afsm-test` and ViewModel
  wiring tests.
- Action: Clarified that `afsm-test` supplies Kotlin transition assertions,
  while `MainDispatcherRule`, fake repositories, and dispatcher rules are local
  fixtures in the consuming app tests.
- Updated: `docs/getting-started.md`, `docs/testing-guide.md`,
  `docs/afsm-public-api.md`, `consumer-smoke/README.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-05-25] documentation | Getting-started minimum path stop point

- Source: First-use getting-started structure review.
- Action: Added a four-step minimum path, moved the first ViewModel wiring test
  before optional expansion topics, and aligned README/example reading orders.
- Updated: `docs/getting-started.md`, `README.md`, `docs/examples.md`,
  `docs/modeling-rules.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-25] documentation | README copy-source boundary

- Source: README/getting-started first-use drift review.
- Action: Clarified that README is a quick map and that
  `docs/getting-started.md` is the copy-paste source verified by
  `consumer-smoke`.
- Updated: `README.md`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-26] documentation | Auth walkthrough Draft bridge

- Source: First-use review of Auth as the next example after the minimum Draft
  path.
- Action: Added a Draft-to-Auth bridge, separated reused concepts from new Auth
  concepts, and positioned Auth as the first real form screen in the example
  catalog.
- Updated: `docs/auth-walkthrough.md`, `docs/examples.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-26] documentation | Checkout walkthrough Auth bridge

- Source: First-use review of Checkout as the next example after Auth.
- Action: Added an Auth-to-Checkout bridge, separated reused Auth concepts from
  Checkout lifecycle/retry concepts, and corrected the durable completion effect
  snippet to the current labeled DSL shape.
- Updated: `docs/checkout-walkthrough.md`, `docs/examples.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-26] process | Remove hosted CI workflow

- Source: Cost-control request after stacked PR merges triggered many hosted CI
  runs.
- Action: Deleted the GitHub Actions CI workflow and documented the local
  verification before merge policy.
- Updated: `.github/workflows/ci.yml`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-05-26] api | AfsmNoCommand marker

- Source: Merge of the no-command marker API PR after the stacked onboarding
  PRs landed.
- Action: Added `AfsmNoCommand`, consumer-smoke usage, public docs, API dump,
  changelog, and wiki records while preserving the newer onboarding docs.
- Updated: `afsm-core/`, `consumer-smoke/`, `CHANGELOG.md`, `README.md`,
  `docs/getting-started.md`, `docs/afsm-public-api.md`,
  `docs/release-readiness.md`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-10] schema | Codex project workflow

- Source: User request to make Codex use the existing `raw/` and `wiki/` LLM
  Wiki structure when reading or modifying ordinary project content.
- Action: Added a common retrieval path, current-evidence verification rule,
  task routing table, and change-type synchronization matrix; connected the
  workflow to the Codex operating contract and maintained wiki entry points.
- Updated: `AGENTS.md`, `wiki/07-llm/codex-project-workflow.md`,
  `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/index.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`,
  `wiki/log.md`.

## [2026-07-10] lint | Current state and open questions

- Source: Current source, tests, API dumps, Gradle configuration, public docs,
  Git/GitHub state, and a successful full local release gate.
- Action: Replaced accumulated implementation history in `current-state.md`
  with a current synthesis; removed resolved questions; corrected hosted CI
  contradictions; labeled superseded API/roadmap pages; added missing index
  coverage and a durable lint report.
- Updated: `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `wiki/index.md`,
  `wiki/07-llm/wiki-lint-2026-07-10.md`,
  `wiki/03-engineering/afsm-public-api-draft.md`,
  `wiki/03-engineering/afsm-public-api-draft-v2.md`,
  `wiki/03-engineering/fsm-runtime-roadmap.md`,
  `wiki/03-engineering/library-delivery-plan.md`, `CHANGELOG.md`,
  `CONTRIBUTING.md`, `docs/release-readiness.md`, `wiki/log.md`.

## [2026-07-10] product | Primary Afsm goal

- Source: User-approved refinement of the proposed goal to replace scattered
  complex ViewModel flow mutations with explicit, readable, testable, and
  graphable transition rules.
- Action: Made explicit flow readability the primary product goal, clarified
  that Afsm is not a `copy()` or state-storage abstraction, and aligned the
  README opening, product pillars, success criteria, and current-state summary.
- Updated: `wiki/01-product/android-fsm-library-strategy.md`, `README.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`,
  `wiki/log.md`.

## [2026-07-10] goal | Afsm long-term continuous improvement

- Source: User request to replace a Checkout-sized short-term goal with a fully
  long-running Afsm product goal.
- Action: Defined eight completion outcomes, an evidence-driven improvement
  loop, prioritization rules, approval boundaries, and Checkout as the first
  bounded milestone under the larger goal.
- Updated: `wiki/06-project/long-term-goal.md`,
  `wiki/01-product/android-fsm-library-strategy.md`, `wiki/index.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-07-10] correction | Usability-first pre-release goal

- Source: User correction that Afsm has not been released and every current API
  may change when a more useful or readable design is needed.
- Action: Replaced the compatibility-oriented long-term goal with a product-
  outcome goal that prioritizes complex-flow readability, authoring usefulness,
  safety, and Android fit; explicitly authorized evidence-backed breaking
  redesigns and deferred API freeze until product value is proven.
- Updated: `wiki/06-project/long-term-goal.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/00-context/current-state.md`, `AGENTS.md`, `wiki/index.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-07-10] goal | Evidence baseline and first redesign cycle

- Source: Current APIs, Draft/Auth/Checkout fixtures, public getting-started
  path, consumer smoke, graph/runtime verification, and prior usability review
  findings.
- Action: Audited all eight long-term outcomes, separated compile/test evidence
  from unproven real usability, and selected repeated first-use generic/
  typealias/delegation ceremony as the first redesign experiment.
- Updated: `wiki/06-project/goal-evidence-baseline-2026-07-10.md`,
  `wiki/06-project/long-term-goal.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] experiment | First-use machine declaration API

- Source: Goal evidence baseline, current Draft/Auth/Checkout declarations, and
  the repeated heavy-generics finding from the 2026-05-19 usability review.
- Action: Defined the current baseline and three breaking declaration
  alternatives, protected behavior invariants, realistic prototype requirements,
  and evidence-based acceptance criteria before changing production API.
- Updated: `wiki/03-engineering/afsm-first-use-api-experiment.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] verification | First-use declaration prototypes

- Source: Test-only Draft, Auth, and Checkout declaration candidates plus
  intentional Kotlin compiler-failure probes.
- Action: Verified behavior parity for staged, named-channel, and composed
  feature declarations; rejected partial generic and inferred generic
  superclass syntax; selected a direct graphable property as the next
  hypothesis without changing production API.
- Updated: `afsm-core/src/test/kotlin/afsm/core/AfsmFirstUseApiExperimentTest.kt`,
  `raw/verification/2026-07-10-first-use-api-experiment/README.md`,
  `raw/README.md`, `wiki/03-engineering/afsm-first-use-api-experiment.md`,
  `wiki/03-engineering/afsm-first-use-api-experiment-results-2026-07-10.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] implementation | Direct graphable machine properties

- Source: Candidate E specification, KSP functional tests, sample machine
  tests, generated graph registry tests, and clean Maven Local consumer smoke.
- Action: Added safe top-level property discovery, migrated every graphable
  sample/consumer machine away from delegated wrappers, and aligned public and
  canonical documentation while leaving fresh-user preference open.
- Updated: `afsm-core/`, `afsm-graph-ksp/`, `sample-shop/`, `consumer-smoke/`,
  `README.md`, `CHANGELOG.md`, `docs/`,
  `raw/verification/2026-07-10-graphable-machine-properties/README.md`,
  `raw/README.md`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`,
  `wiki/03-engineering/afsm-first-use-api-experiment.md`,
  `wiki/03-engineering/afsm-first-use-api-experiment-results-2026-07-10.md`,
  `wiki/03-engineering/afsm-ksp-mmd-generation.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-10] review | Direct property first use

- Source: README, Draft/Auth/Checkout machine + ViewModel + tests + graphs, KSP
  contract, and Candidate E verification evidence.
- Action: Preferred Candidate E over the previous wrapper shape, required Kotlin
  lower-camel property names, and selected unsafe placeholder initial data in
  dynamic features as the next API experiment; explicitly retained the missing
  human-evidence boundary.
- Updated: `wiki/08-meetings/2026-07-10-afsm-direct-property-first-use-review.md`,
  `wiki/03-engineering/afsm-first-use-api-experiment.md`,
  `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] implementation | Lower-camel machine properties

- Source: Direct-property fresh-use review and Kotlin value naming decision.
- Action: Renamed every graphable sample/consumer machine value and all current
  code/document references to lower camel case, retained graph ids/file names,
  and reran the full local release gate.
- Updated: `afsm-graph-ksp/`, `sample-shop/`, `consumer-smoke/`, `README.md`,
  `docs/`, `raw/verification/2026-07-10-graphable-machine-properties/README.md`,
  `wiki/00-context/current-state.md`, `wiki/03-engineering/`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-10] experiment | Dynamic initial-state safety

- Source: Direct-property fresh-use review, Checkout's `productId = 0` machine
  default, and the two current `afsmHost(machine...)` overloads.
- Action: Defined invariants and four API candidates for separating graph
  initial phase from runtime initial data, with compile-time rejection of a
  missing Checkout state as the primary gate.
- Updated: `wiki/03-engineering/afsm-dynamic-initial-state-experiment.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] implementation | Dynamic initial-state type split

- Source: Dynamic initialization experiment, focused core/ViewModel tests,
  negative compile probe, Checkout migration, API dumps, graph checks, and full
  local release gate.
- Action: Split graph rules from genuine defaults, made dynamic host state
  compile-time mandatory, removed Checkout's product-id sentinel, and aligned
  public/canonical documentation and evidence.
- Updated: `afsm-core/`, `afsm-viewmodel/`, `sample-shop/`, `consumer-smoke/`,
  `README.md`, `CHANGELOG.md`, `docs/`,
  `raw/verification/2026-07-10-dynamic-initial-state-safety/README.md`,
  `raw/README.md`, `wiki/00-context/`, `wiki/03-engineering/`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-07-10-afsm-direct-property-first-use-review.md`,
  `wiki/log.md`.

## [2026-07-10] review | Checkout product-goal fit

- Source: A constrained read of Checkout's executable machine, generated MMD,
  and transition tests at repository baseline `56cda3b`.
- Action: Reconstructed the complete main/recovery flow, recorded a conditional
  product-goal pass, and specified missing graph-invisible safety scenarios as
  the next executable acceptance slice.
- Updated:
  `raw/verification/2026-07-10-checkout-product-goal-fit/README.md`,
  `raw/README.md`,
  `wiki/08-meetings/2026-07-10-checkout-product-goal-fit-review.md`,
  `wiki/00-context/current-state.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] verification | Checkout graph-invisible policies

- Source: Focused Checkout transition tests and regenerated Mermaid output at
  commit `aa7bf3b`.
- Action: Covered the four negative-policy gaps without changing production
  topology and upgraded the constrained repository review from conditional to
  pass while retaining the human-evidence boundary.
- Updated: `sample-shop/src/test/`,
  `raw/verification/2026-07-10-checkout-product-goal-fit/follow-up.md`,
  `wiki/08-meetings/2026-07-10-checkout-product-goal-fit-review.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] protocol | Human Checkout first use

- Source: Long-term real-usability outcome, Checkout repository review, internal
  beta contract, and the explicit boundary that AI evidence is not human proof.
- Action: Added a participant-only task, facilitator rubric, provisional gates,
  immutable evidence requirements, and open owner/target questions for the
  first real session and production-like pilot.
- Updated: `docs/checkout-first-use-participant-task.md`,
  `docs/release-readiness.md`, `README.md`,
  `wiki/06-project/checkout-first-use-comprehension-protocol.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] verification | First-use protocol dry run

- Source: Facilitator graph-generation command, participant task file checks,
  and rubric-evidence checks at `bdaf6a9`.
- Action: Verified that the protocol can be prepared without changing the
  worktree and explicitly recorded that no human result was produced.
- Updated:
  `raw/verification/2026-07-10-checkout-first-use-protocol-dry-run/README.md`,
  `raw/README.md`,
  `wiki/06-project/checkout-first-use-comprehension-protocol.md`,
  `wiki/00-context/current-state.md`, `wiki/log.md`.

## [2026-07-10] plan | Checkout ViewModel integration verification

- Source: Long-term Android-integration outcome, dynamic initial-state type
  split, sample Checkout ViewModel, and absence of a feature ViewModel test.
- Action: Classified the gap as missing integration evidence and specified four
  focused JVM scenarios over real repositories with fake DAO boundaries.
- Updated:
  `wiki/03-engineering/checkout-viewmodel-integration-verification.md`,
  `wiki/00-context/current-state.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] verification | Checkout ViewModel integration

- Source: Four production-ViewModel/repository tests, the complete sample JVM
  suite, generated graphs, full local release gate, and external consumer.
- Action: Closed the sample Android adapter evidence gap without changing
  production behavior and synchronized the walkthrough, testing guide, sample
  reference, changelog, raw evidence, and canonical project state.
- Updated: `sample-shop/src/test/`, `docs/checkout-walkthrough.md`,
  `docs/sample-shop-afsm-guide.md`, `docs/testing-guide.md`, `CHANGELOG.md`,
  `raw/verification/2026-07-10-checkout-viewmodel-integration/README.md`,
  `raw/README.md`,
  `wiki/03-engineering/checkout-viewmodel-integration-verification.md`,
  `wiki/03-engineering/sample-shop-reference-app.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-10] experiment | Checkout process restoration

- Source: Accepted stable-state restoration policy, current unconditional
  Checkout startup event, missing SavedStateHandle integration, and payment
  duplicate-work risk after process death.
- Action: Compared four restoration shapes and selected a bounded feature-owned
  prototype using minimal product/completed/pending keys plus an explicit
  `PaymentStatusUnknown` phase.
- Updated: `wiki/03-engineering/checkout-process-restoration-experiment.md`,
  `wiki/00-context/current-state.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-10] implementation | Checkout process restoration

- Source: Candidate B spec, expected compiler failure, focused machine/ViewModel
  tests, generated graph, APK assemble, full local release gate, and Android CLI
  device-discovery attempt.
- Action: Implemented minimal stable/pending keys and conservative
  `PaymentStatusUnknown`, synchronized product/docs evidence, and kept the
  on-device and real-backend boundaries explicit.
- Updated: `sample-shop/`, `CHANGELOG.md`, `docs/`,
  `raw/verification/2026-07-10-checkout-process-restoration/README.md`,
  `raw/verification/2026-07-10-checkout-first-use-protocol-dry-run/restoration-follow-up.md`,
  `raw/README.md`, `wiki/00-context/`, `wiki/03-engineering/`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-11] maintenance | Goal evidence re-baseline

- Source: Original long-term Goal, current code/tests/graphs/docs, Checkout
  restoration evidence, API dump, and current open questions at `dff5f28`.
- Action: Re-scored all eight outcomes, preserved the human/pilot boundary, and
  selected raw diagnostic payload exposure as the largest autonomous safety
  gap.
- Updated: `wiki/06-project/goal-evidence-baseline-2026-07-11.md`,
  `wiki/06-project/long-term-goal.md`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] experiment | Diagnostic privacy by default

- Source: Current `AfsmDiagnostic` public getters, Auth credential-bearing
  types, Draft user-text commands, runtime tests, and the long-term privacy
  requirement.
- Action: Compared four diagnostic designs and selected a types-only default
  envelope with explicit raw-value opt-in and no compatibility getters.
- Updated: `wiki/03-engineering/afsm-diagnostic-privacy-experiment.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] implementation | Privacy-safe runtime diagnostics

- Source: Candidate C spec, credential-like red test, runtime/API checks,
  generated API dump, full local release gate, and external consumer.
- Action: Replaced raw diagnostic getters with a types-only safe envelope and
  explicit grouped raw-value opt-in, then synchronized product knowledge.
- Updated: `afsm-runtime/`, `consumer-smoke/`, `CHANGELOG.md`, `README.md`,
  `docs/`, `raw/verification/2026-07-11-diagnostic-privacy/README.md`,
  `raw/README.md`, `wiki/00-context/`, `wiki/03-engineering/`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-07-11-afsm-diagnostic-privacy-fresh-use-review.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] experiment | Phase-owned command invocation

- Source: Sequential `AfsmHost` command processor, existing cleanup-command
  test, cancellation guidance, and ProductEditor image-upload flow.
- Action: Identified that a queued cancel command cannot interrupt active work,
  compared five designs, and selected a bounded keyed `onEnter` invocation
  prototype with automatic phase-exit cancellation.
- Updated: `wiki/03-engineering/afsm-phase-owned-invocation-experiment.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] implementation | Phase-owned command invocation

- Source: Candidate D spec, compile-red tests, core/runtime/sample tests,
  generated ProductEditor graph, API checks, full local release gate, and clean
  external consumer.
- Action: Added keyed `onEnter` invocation with automatic phase-exit
  cancellation, migrated ProductEditor upload, removed the ineffective queued
  cancel-command guidance, and recorded proof boundaries.
- Updated: `afsm-core/`, `afsm-runtime/`, `afsm-test/`, `sample-shop/`,
  `consumer-smoke/`, `README.md`, `CHANGELOG.md`, `docs/`,
  `raw/verification/2026-07-11-phase-owned-invocation/README.md`,
  `raw/README.md`, `wiki/00-context/`, `wiki/01-product/`,
  `wiki/03-engineering/`, `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-07-11-afsm-phase-owned-invocation-fresh-use-review.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] lint | Architecture and invocation Wiki parity

- Source: Current core/runtime/ViewModel source, API dumps, public API guide,
  ProductEditor invocation evidence, and required architecture retrieval pages.
- Action: Corrected the canonical transition/host boundary, synchronized
  Android coroutine mapping with phase-owned invocation, preserved historical
  pages as historical, and recorded the missing device/human evidence.
- Updated: `wiki/03-engineering/android-fsm-architecture.md`,
  `wiki/03-engineering/android-official-guidance.md`,
  `wiki/07-llm/wiki-lint-2026-07-11.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] experiment | ProductEditor upload execution boundary

- Source: ProductEditor hardcoded `delay(250)`, current ViewModel cancellation
  test, phase-owned invocation contract, Android integration goal, and Android
  CLI device-discovery failure.
- Action: Compared four execution boundaries and selected an injected
  feature-owned suspend uploader with controllable cancellation/failure fakes
  and an explicit remote-evidence boundary.
- Updated: `wiki/03-engineering/product-editor-upload-boundary-experiment.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] implementation+verification | ProductEditor upload boundary

- Source: Candidate B spec, compile-red ViewModel tests, controllable uploader
  fakes, sample/graph/APK/full release gates, and Android CLI 1.0.15433482.
- Action: Injected a feature-owned suspend uploader, separated success/failure/
  cancellation, preserved the device-discovery failure, and synchronized
  repository versus on-device evidence boundaries.
- Updated: `sample-shop/`, `CHANGELOG.md`, `docs/`,
  `raw/verification/2026-07-11-product-editor-upload-boundary/`,
  `raw/README.md`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/product-editor-upload-boundary-experiment.md`,
  `wiki/05-qa/verification-report-2026-07-11-product-editor-upload-boundary.md`,
  `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-07-11-product-editor-upload-boundary-fresh-use-review.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] verification | ProductEditor cancel upload device journey

- Source: Persistent-shell Android CLI 1.0.15433482 install/launch, layout
  dumps, screenshots, and scripted ProductEditor interaction.
- Action: Reclassified the prior device failure as a local command-session
  lifetime boundary, verified the visible/tappable cancel path and retained
  draft, and preserved the real transport and human/pilot limitations.
- Updated:
  `raw/verification/2026-07-11-product-editor-cancel-device-journey/`,
  `raw/README.md`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/product-editor-upload-boundary-experiment.md`,
  `wiki/03-engineering/sample-shop-reference-app.md`,
  `wiki/05-qa/verification-report-2026-07-11-product-editor-upload-boundary.md`,
  `wiki/06-project/implementation-log.md`,
  `wiki/08-meetings/2026-07-11-product-editor-upload-boundary-fresh-use-review.md`,
  `docs/release-readiness.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] planning | Production-like pilot evidence contract

- Source: Long-term real-usability outcome, existing Checkout comprehension
  protocol, release-readiness fragments, and absence of a pilot runbook beyond
  repository fixtures.
- Action: Defined same-feature baseline and reviewer comparison, safety matrix,
  pre-registered success/stop gates, measured rollback, raw evidence layout,
  and the external roles still required before a valid result exists.
- Updated: `wiki/06-project/production-like-pilot-protocol.md`,
  `wiki/06-project/long-term-goal.md`,
  `wiki/06-project/decision-log.md`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `docs/release-readiness.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] verification | Long-term Goal completion audit

- Source: Current long-term Goal, code/test names, ProductEditor device
  evidence, pilot/first-use protocols, raw evidence inventory, and full local
  release gate at `dd54490`.
- Action: Mapped every outcome and local safety requirement to authoritative
  proof, classified human first-use and production-like pilot evidence as
  missing, and kept API freeze ineligible rather than substituting sample or AI
  evidence.
- Updated: `raw/verification/2026-07-11-goal-completion-audit/README.md`,
  `raw/README.md`, `wiki/06-project/goal-completion-audit-2026-07-11.md`,
  `wiki/06-project/long-term-goal.md`, `wiki/00-context/current-state.md`,
  `wiki/00-context/open-questions.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] verification | Checkout constrained AI first-use review

- Source: Four-file AI review submission with reported timing, eleven answers,
  five ratings, hesitation notes, and requested context.
- Action: Preserved the verbatim result, scored it `11/11` with no critical
  misconception, recorded command ownership and update/transition ordering as
  readability hypotheses, and kept AI evidence separate from the still-missing
  unaided human gate.
- Updated: `raw/verification/2026-07-11-checkout-first-use-ai-review/`,
  `raw/README.md`,
  `wiki/05-qa/verification-report-2026-07-11-checkout-first-use-ai-review.md`,
  `wiki/06-project/checkout-first-use-comprehension-protocol.md`,
  `wiki/00-context/current-state.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-11] verification | Checkout AI review metadata supplement

- Source: User-provided AI product/model, prompt confirmation, and local-folder
  session method.
- Action: Recorded `gpt 5.6 sol`, preserved the exact final prompt, and
  reclassified the environment as prompt-constrained local-folder evidence
  whose parent-repository isolation was not independently audited.
- Updated:
  `raw/verification/2026-07-11-checkout-first-use-ai-review/metadata-supplement.md`,
  `raw/verification/2026-07-11-checkout-first-use-ai-review/README.md`,
  `wiki/05-qa/verification-report-2026-07-11-checkout-first-use-ai-review.md`,
  `wiki/06-project/checkout-first-use-comprehension-protocol.md`,
  `wiki/log.md`.

## [2026-07-13] documentation | Korean README and creator motivation

- Source: Product strategy, long-term Goal, current English README, and user
  request for a Korean entry point and explicit creator motivation.
- Action: Added a full Korean README counterpart, linked both language entry
  points, and explained that Afsm began to make scattered complex ViewModel flow
  rules local, executable, testable, and graphable without replacing Android
  architecture or forcing FSMs onto simple screens.
- Updated: `README.md`, `README.ko.md`,
  `wiki/00-context/current-state.md`, `wiki/log.md`.

## [2026-07-13] design | Conditional-only case DSL contract

- Source: User acceptance of keeping `case` only where an event branch has a
  condition, compared with the current executable DSL behavior and public
  authoring rules.
- Action: Defined direct `on<Event>` statements as one ordered unconditional
  branch, made an explicit condition mandatory for `case`, rejected mixing
  implicit actions with decision branches, and retained declarative cases for
  graph-visible alternatives instead of inferring arbitrary Kotlin `if`/`when`.
- Updated: `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-07-13] implementation | Conditional-only case DSL

- Source: Accepted conditional-only `case` contract and focused red tests for
  direct action composition and mixed-branch rejection.
- Action: Composed direct event actions into one unconditional branch, added
  direct event `command`, required an explicit condition for `case`, migrated
  maintained Kotlin and public examples, and preserved all three generated
  sample graph hashes.
- Verification: Focused core and sample tests, graph generation, API validation,
  Maven Local publication, and the clean external consumer build passed through
  `./scripts/verify-release-local.sh --no-daemon`. Auth, Checkout, and
  ProductEditor graph hashes stayed byte-for-byte unchanged.
- Updated: `afsm-core`, `sample-shop`, `consumer-smoke`, `README.md`,
  `README.ko.md`, `docs/`, `CHANGELOG.md`,
  `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-13] decision | Command result dispatcher naming

- Source: User acceptance of the clearer `dispatchEvent` name after comparing
  it with bare `dispatch` and generic `callback`.
- Action: Defined `dispatchEvent` as the command handler's typed result-event
  queueing capability while keeping `AfsmHost.dispatch(event)` unchanged for
  external events.
- Updated: `wiki/03-engineering/afsm-viewmodel-integration.md`,
  `wiki/03-engineering/afsm-runtime-dispatch-loop.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-07-13] implementation | Command result dispatcher naming

- Source: Accepted `dispatchEvent` naming decision and the existing command
  result FIFO/cancellation contract.
- Action: Renamed the public Kotlin handler parameter, added a named-argument
  compile check, migrated maintained code and documentation, and kept external
  `AfsmHost.dispatch(event)` unchanged.
- Verification: Runtime, ViewModel, and sample tests passed; the binary API dump
  remained unchanged; the full local release gate passed API validation, Maven
  Local publication, and the clean external consumer build.
- Updated: `afsm-runtime`, `afsm-viewmodel`, `sample-shop`, `consumer-smoke`,
  `README.md`, `README.ko.md`, `docs/`, `CHANGELOG.md`,
  `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-runtime-dispatch-loop.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-17] verification | Informal human usability feedback

- Source: Project-owner-relayed feedback from one person who reviewed Afsm;
  participant background, exact inputs, timing, coaching, and reviewed commit
  were not recorded.
- Action: Preserved the feedback as human product evidence without classifying
  it as a controlled first-use pass; reopened the Command/Effect concept split,
  machine-versus-graph discoverability, and MVI-heavy sample framing as the
  next usability cycle.
- Updated: `raw/verification/2026-07-17-human-usability-feedback/README.md`,
  `raw/README.md`,
  `wiki/05-qa/verification-report-2026-07-17-human-usability-feedback.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/long-term-goal.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] decision | Remove Effect and the MVI-shaped sample boundary

- Source: Informal human feedback, repository output-surface audit at
  `be910de`, and refreshed official Android UI event/state guidance.
- Action: Selected the breaking pre-release design that removes Effect and
  `afsm-compose`, keeps Command as the only host-work output, moves UI behavior
  to state/direct callbacks, exposes verb-named sample ViewModel methods, and
  defines graph/machine/tests as complementary reading views.
- Updated: `raw/sources/2026-07-17-android-ui-event-guidance-refresh.md`,
  `raw/verification/2026-07-17-output-model-audit/README.md`, `raw/README.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/03-engineering/afsm-output-model-simplification.md`,
  `wiki/03-engineering/android-official-guidance.md`,
  `wiki/03-engineering/android-fsm-architecture.md`,
  `wiki/03-engineering/afsm-v3-executable-dsl.md`,
  `wiki/03-engineering/afsm-example-catalog.md`,
  `wiki/03-engineering/state-event-command-effect.md`,
  `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`,
  `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] implementation | Effect-free output model and Android-style samples

- Source: Accepted output-model simplification following informal human
  usability feedback and the repository output-surface audit.
- Action: Removed Effect and `afsm-compose`, kept Command as the only typed
  host-work output, moved completion to state/direct UI callbacks, exposed
  verb-named sample ViewModel methods, renamed `Contract.kt` to `Flow.kt`, and
  made graph/machine/tests responsibilities explicit in README and docs.
- Verification: Core/runtime/ViewModel/test/KSP/sample tests, API checks, graph
  generation, Maven Local publication, and clean external Android consumer
  compile/tests/graph generation passed. Static audit found zero maintained
  Effect surface and zero feature Event construction in sample screens.
- Evidence: `raw/verification/2026-07-17-effect-free-output-model/README.md` and
  `wiki/05-qa/verification-report-2026-07-17-effect-free-output-model.md`.
- Remaining: Controlled first-use review on this revision and a production-like
  Android pilot.

## [2026-07-17] wiki-lint | Align current strategy and review protocol with Effect-free API

- Source: Current `afsm-core` API declarations, Checkout machine/tests, and the accepted output-model redesign.
- Action: Removed stale four-generic API notation from the product strategy, corrected the human first-use rubric and historical AI-review boundary, updated the pilot safety wording, and removed the obsolete completion-effect wording from the current Checkout test name.
- Updated: `wiki/01-product/android-fsm-library-strategy.md`, `wiki/06-project/checkout-first-use-comprehension-protocol.md`, `wiki/06-project/production-like-pilot-protocol.md`, `wiki/05-qa/verification-report-2026-07-17-human-usability-feedback.md`, `sample-shop/src/test/kotlin/afsm/sample/shop/feature/checkout/CheckoutStateMachineTest.kt`.

## [2026-07-17] qa-decision | Add a second controlled Android-boundary review stage

- Source: Effect-free output-model success criteria and the 2026-07-17 human findings about Command/Effect, graph discoverability, and MVI framing.
- Action: Kept the comparable machine/graph/tests stage intact, then added a separately timed no-coaching README/Flow/ViewModel/restoration/screen stage with pre-registered Command, graph, state-driven UI, and ordinary-Android checks.
- Updated: `docs/checkout-android-integration-participant-task.md`, `wiki/06-project/checkout-first-use-comprehension-protocol.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-07-17] verification | Prepare the Effect-free two-stage first-use input

- Source: Checkout source and generated graph at `a28bc6e9647f6c9c6e70d18aa791b61785077d90` plus the accepted two-stage protocol.
- Action: Created separately releasable flow-comprehension and Android-boundary inputs, added a SHA-256 manifest and facilitator record, and verified source/graph parity, question counts, zero removed-Effect surface, zero screen Event construction, ViewModel verbs, and README graph explanation.
- Evidence: `raw/verification/2026-07-17-effect-free-first-use-preparation/README.md` and `wiki/05-qa/verification-report-2026-07-17-effect-free-first-use-preparation.md`.
- Boundary: Preparation passed; no human participant result or production-like pilot exists.
- Updated: `afsm-first-use-review-input-effect-free/`, `raw/README.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/03-engineering/afsm-output-model-simplification.md`, `wiki/06-project/checkout-first-use-comprehension-protocol.md`, `docs/release-readiness.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] wiki-lint | Align current ViewModel and restoration boundaries

- Source: Current `AfsmHost`, `ViewModel.afsmHost(...)`, Auth/Checkout/ProductEditor ViewModels and screens, and the accepted Effect-free output decision.
- Action: Replaced the stale generic `onEvent`/UI Effect boundary with verb-named UI methods, ViewModel-internal Event translation, host-owned state/command execution, durable completion, and direct/state-driven UI behavior; removed obsolete completion-effect restoration wording and corrected the first-use protocol index route.
- Updated: `wiki/03-engineering/viewmodel-fsm-boundaries.md`, `wiki/03-engineering/checkout-process-restoration-experiment.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] wiki-lint | Refresh the current dynamic-initial-state contract

- Source: Current three-generic `AfsmMachine`, `AfsmDefaultMachine`, and `AfsmReducer` declarations plus the implemented explicit-state Checkout host path.
- Action: Kept the implemented dynamic-initial-state experiment canonical while replacing its obsolete four-channel type signature and marking the selected split as current.
- Updated: `wiki/03-engineering/afsm-dynamic-initial-state-experiment.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] wiki-lint | Mark legacy API experiments and verification as historical

- Source: Effect-free core/runtime API declarations, current KSP/DSL pages, and index routing audit of legacy symbols.
- Action: Preserved older declaration experiments, Signup reference/pseudo code, v2 compile evidence, and four-channel Checkout verification while adding direct-page historical warnings and current-contract routes; updated index labels so legacy Effect APIs cannot appear current.
- Updated: `wiki/03-engineering/afsm-first-use-api-experiment.md`, `wiki/03-engineering/afsm-first-use-api-experiment-results-2026-07-10.md`, `wiki/03-engineering/reference-flow-signup-identity-retry.md`, `wiki/03-engineering/signup-state-machine-pseudo-implementation.md`, `wiki/03-engineering/afsm-core-compile-validation.md`, `wiki/03-engineering/checkout-viewmodel-integration-verification.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] wiki-lint | Align the current testing strategy with the Android boundary

- Source: Current transition decision helpers, phase-owned invocation coverage, verb-named sample ViewModels, zero-Event sample screens, and Effect-free durable completion.
- Action: Updated FSM, ViewModel, and UI test responsibilities to cover decision policy, stale results, invocation/restoration, feature verbs, internal result Events, and direct/state-driven UI behavior without the removed Effect stream.
- Updated: `wiki/03-engineering/testing-strategy.md`, `wiki/log.md`.

## [2026-07-17] llm-ops | Complete the Effect-free current/historical Wiki lint

- Source: Current core/runtime/ViewModel/sample code, public docs, API arity, all indexed engineering pages, and the prepared first-use manifest.
- Action: Published the post-correction lint, made direct-page historical marking a durable maintenance rule, and recorded the zero-legacy-current, zero-ambiguous-history, zero-unindexed, zero-broken-link result in current state.
- Updated: `wiki/07-llm/wiki-lint-2026-07-17.md`, `wiki/07-llm/wiki-maintenance-guide.md`, `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] verification | Refresh the long-term goal completion audit

- Source: Full local release gate at `8d268cc596268e0d6a2a8b4243e88c662e90d284`, current named safety tests, Effect-free Wiki lint, first-use manifest, and absence of completed human/pilot records.
- Action: Reclassified all eight goal outcomes with current proof, recorded repository coherence as passing, and preserved human first-use, first-author experience, and production-like pilot as required missing evidence.
- Evidence: `raw/verification/2026-07-17-goal-completion-audit/README.md` and `wiki/06-project/goal-completion-audit-2026-07-17.md`.
- Updated: `raw/README.md`, `wiki/06-project/long-term-goal.md`, `wiki/00-context/current-state.md`, `wiki/00-context/open-questions.md`, `wiki/index.md`, `wiki/log.md`.

## [2026-07-17] implementation | Add bilingual interactive Afsm introduction

- Source: Current README origin story, Effect-free State/Event/Command model,
  Draft-first example ladder, and Android ViewModel boundary.
- Action: Added a dependency-free responsive English/Korean HTML introduction
  with a visual flow, interactive Draft simulation, accessible language switch,
  and links into the maintained onboarding path; verified desktop/mobile
  rendering, interaction, console output, script syntax, and relative links.
- Updated: `docs/index.html`, `docs/getting-started.md`, `README.md`,
  `README.ko.md`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-example-catalog.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-18] implementation | Reframe the HTML entry as official documentation

- Source: User feedback that the first HTML page should follow a conventional
  official-documentation repertoire with installation, learning material, and
  API lookup instead of reading primarily as a product introduction.
- Action: Rebuilt `docs/index.html` as a bilingual documentation hub with
  persistent navigation, search, installation, Draft quickstart, fundamentals,
  Android integration, API quick reference, guides, examples, code copy, and a
  mobile drawer; moved the origin story to secondary background and removed the
  conceptual simulator from the primary path.
- Verification: Inline JavaScript passed syntax checking; 19 relative links
  resolved; desktop and 390px mobile had no horizontal overflow; EN/KO switch,
  bilingual search, code copy, and mobile menu passed; console reported zero
  warnings or errors.
- Updated: `docs/index.html`, `docs/getting-started.md`, `README.md`,
  `README.ko.md`, `wiki/00-context/current-state.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/03-engineering/afsm-example-catalog.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-18] implementation | Add embedded transition traces to examples

- Source: User feedback that opening an example should preserve the visible
  state-transition learning loop and include `Data` update logs instead of
  navigating directly to Markdown.
- Action: Added a four-example inline trace lab with single-step and automatic
  playback, current State/Data inspection, Event/Guard/Data/Phase/Result/State/
  Command/Invoke records, and secondary walkthrough links; explicitly labeled
  the static JavaScript mirror as distinct from the Kotlin/JVM runtime.
- Verification: All four main paths reached their expected final phase and Data
  in the browser; English/Korean trace text, 390px mobile layout, link and script
  checks, accessibility basics, and zero console warnings/errors passed.
- Drift correction: Aligned public Draft documentation names with the compiled
  consumer example's `SaveDraft`, `DraftSaveCompleted`, and
  `DraftSaveFailed` declarations.
- Updated: `README.md`, `README.ko.md`, `docs/getting-started.md`,
  `docs/index.html`, `wiki/00-context/current-state.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/03-engineering/afsm-example-catalog.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-18] implementation | Replace fixed traces with direct feature actions

- Source: User correction that `Next Event` remained a fixed demonstration and
  did not show the Event/Data changes caused by the reader's own text entry and
  feature actions.
- Action: Replaced fixed stepping and playback with example-specific forms and
  phase-valid buttons; input changes now append value-change Events and exact
  Data diffs immediately, while external result buttons expose Command/result
  Event boundaries and alternate paths such as validation, stale results,
  failure, retry, cancellation, rejection, and resubmission.
- Verification: Browser interaction covered all four examples, Korean live
  input, password redaction, Checkout stale/retry, ProductEditor rejection and
  resubmission, 390px layout, accessibility basics, and zero console errors.
- Updated: `docs/index.html`, `wiki/00-context/current-state.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/03-engineering/afsm-example-catalog.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-18] implementation | Configure GitHub Pages documentation deployment

- Source: User request to commit, push, and deploy the bilingual documentation
  hub to GitHub Pages.
- Action: Added a least-privilege Pages Actions workflow for the `docs/`
  artifact, enabled repository Pages with workflow builds, and used the latest
  official action majors reported by the GitHub API.
- Boundary: The Pages API returned `http://kez-lab.org/afsm/`; publication and
  HTTPS remain unverified until the first deployment and browser check finish.
- Updated: `.github/workflows/pages.yml`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-07-18] verification | Verify the public GitHub Pages documentation

- Source: Pages run `29631426699`, deployment `5498951966`, public endpoint
  headers, and direct browser interaction at `https://kez-lab.org/afsm/`.
- Action: Verified commit `6b900e0` deployed successfully, confirmed custom
  domain and default-URL redirect behavior, exercised live Draft Event/Data/
  Command tracing on the public page, and checked desktop/mobile overflow plus
  console output.
- Boundary: HTTPS content passes, while GitHub-managed `https_enforced` remains
  unavailable because the Pages API reports no certificate yet.
- Updated: `README.md`, `README.ko.md`, `raw/README.md`,
  `raw/verification/2026-07-18-github-pages-docs/README.md`,
  `wiki/05-qa/verification-report-2026-07-18-github-pages-docs.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/implementation-log.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-07-25] process | Make Pages deployment manual-only

- Source: Cost-control request to avoid hosted Actions and rely on local
  verification before merge.
- Action: Removed the automatic push trigger from the Pages workflow while
  keeping manual dispatch available for intentional documentation publication.
- Updated: `.github/workflows/pages.yml`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-25] documentation | Product Editor onboarding boundary

- Source: First-use review of the Product Editor walkthrough and example path.
- Action: Reframed Product Editor as an after-Checkout sample, added a bridge
  from Checkout lessons to advanced phase-owned upload work, and narrowed the
  documented trigger for `invoke`.
- Updated: `docs/product-editor-walkthrough.md`, `docs/examples.md`,
  `docs/index.html`, `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-25] documentation | Getting-started restoration stop rule

- Source: First-use review of the Draft getting-started path and restoration
  command policy.
- Action: Added a restoration step that rejects blind in-flight command phase
  restoration, gives Draft-specific safe states, and links the restoration
  policy from the initial guide.
- Updated: `docs/getting-started.md`,
  `docs/restoration-command-ui-policy.md`,
  `wiki/00-context/current-state.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-07-25] llm-ops | Add external Afsm adoption skill

- Source: User request for an English skill that helps agents use Afsm well
  from outside the library repository and is reviewable through a pull request.
- Action: Added `.agents/skills/use-afsm` with progressive references for the
  current Effect-free contract and external implementation pattern; linked the
  skill from both README entry points and recorded the repo-skill-first
  distribution decision.
- Verification: Standard skill validation passed through an isolated PyYAML
  runtime; Maven Local publication, separate Android consumer compile/tests,
  KSP processing, and `.mmd` graph assertions passed.
- Updated: `.agents/skills/use-afsm/`, `README.md`, `README.ko.md`,
  `wiki/00-context/current-state.md`, `wiki/06-project/decision-log.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-08-05] runtime+tooling | Record failures by default and verify graph baselines

- Source: Critical review of the library that reproduced a permanently dead
  host after one command-handler exception, an unsupported graph-drift claim in
  `README.md`, broken enum phase support, and a Gradle plugin that injected
  JUnit 4 and reflected into the AGP DSL.
- Action: Switched `AfsmConfig` to recording defaults with `AfsmConfig.strict()`
  for development, supervised phase-owned invocations, added `ReducerFailure`,
  `DuplicateInvocationKey`, `EventDropped`, and `HostStopped` diagnostics plus
  `AfsmHost.isActive` and `AfsmConfig.commandContext`, labelled enum phases by
  entry name, rejected shadowed event handlers at build time, replaced the
  generated JUnit graph-export test with a `JavaExec` run of
  `afsm.core.AfsmMmdExport`, added `updateAfsmMmd`/`verifyAfsmMmd` with committed
  baselines, and added a CI workflow.
- Verification: `./scripts/verify-release-local.sh --no-daemon` passes, including
  the Maven Local consumer smoke build with `:app:verifyAfsmMmd`. New
  `AfsmHostResilienceTest`, `AfsmDefinitionValidationTest`, `AfsmMmdExportTest`,
  and three plugin baseline tests pass; drift detection was confirmed by
  corrupting a committed baseline and observing a failing diff.
- Updated: `afsm-core/`, `afsm-runtime/`, `afsm-graph-gradle-plugin/`,
  `sample-shop/`, `consumer-smoke/app/afsm-graph/`, `scripts/`,
  `.github/workflows/ci.yml`, `README.md`, `README.ko.md`, `CHANGELOG.md`,
  `docs/afsm-public-api.md`, `docs/graph-generation.md`,
  `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-runtime-dispatch-loop.md`,
  `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-08-19] runtime+api | Replace dispatch with send, trySend, and invoke operator

- Source: Human DX feedback noting `host.dispatch` readability friction and Redux/dispatcher ambiguity.
- Action: Replaced `AfsmHost.dispatch` and `tryDispatch` with `send` and `trySend`, added `operator fun invoke(event: E) = send(event)`, renamed `AfsmCommandHandler` parameter from `dispatchEvent` to `send`, removed `dispatch`/`tryDispatch` completely, fixed `afsm-graph-gradle-plugin` staging in `scripts/publish-central.sh`, fixed bash 3.2 empty array expansion in verification scripts, added `trySend` unit tests, updated all sample ViewModels, tests, docs, READMEs, skills, API dumps, and wiki synthesis.
- Verification: `./gradlew apiDump apiCheck check verifyAfsmMmd`, `./scripts/verify-release-local.sh`, and `./scripts/verify-consumer-smoke.sh` pass with 100% green tests.
- Updated: `afsm-runtime/`, `afsm-viewmodel/`, `sample-shop/`, `consumer-smoke/`, `scripts/`, `docs/`, `README.md`, `README.ko.md`, `.agents/skills/use-afsm/`, `wiki/00-context/current-state.md`, `wiki/03-engineering/afsm-runtime-dispatch-loop.md`, `wiki/03-engineering/afsm-viewmodel-integration.md`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-08-20] docs | Polish READMEs and documentation hub interactive lab

- Source: Human DX review requesting visual polish, Mermaid diagrams, Before vs After comparisons, and fixing raw `.md` link dead-ends on GitHub Pages.
- Action: Enhanced `README.md` and `README.ko.md` with Maven Central/CI badges, Live Demo callout box, Before vs After state-explosion comparison, Mermaid state diagrams, and Example Ladder roadmap table. Upgraded `docs/index.html` to open the Interactive Lab by default with Draft pre-loaded, styled example ladder tab buttons, and linked all external guide/reference items directly to GitHub rich markdown viewer.
- Verification: `./gradlew apiCheck check verifyAfsmMmd` and `./scripts/verify-release-local.sh` pass with 100% green tests.
- Updated: `README.md`, `README.ko.md`, `docs/index.html`, `wiki/log.md`.

## [2026-08-20] docs | In-page official documentation viewer with full bilingual EN/KO parity

- Source: Human DX requirement to host official guides, API references, and walkthroughs in-place on the web without redirecting to external GitHub pages, keeping markdown as the single source of truth (zero fragmentation) with full English and Korean support.
- Action: Implemented an In-Page SPA Markdown Documentation Engine in `docs/index.html` with hash routing (`#/guide/<name>`), dynamic sticky Table of Contents, code blocks with syntax highlighting and copy buttons, GitHub alert callouts, and sequential pagination. Created Korean markdown companion files (`docs/*.ko.md`) for all 12 core guides (`getting-started`, `modeling-rules`, `testing-guide`, `graph-generation`, `restoration-command-ui-policy`, `afsm-public-api`, `release-readiness`, `auth-walkthrough`, `checkout-walkthrough`, `product-editor-walkthrough`, `sample-shop-afsm-guide`, `examples`). Synchronized global EN/KO language toggle with active guide rendering.
- Verification: `./gradlew apiCheck check verifyAfsmMmd` and `./scripts/verify-release-local.sh` pass with 100% green tests.
- Updated: `docs/index.html`, `docs/*.ko.md`, `wiki/log.md`.

## [2026-08-20] community+docs | Enable GitHub Discussions and publish Architecture FAQ

- Source: User architectural discussion exploring the FSM ➔ Command ➔ ViewModel ➔ Event decoupling trade-off.
- Action: Enabled GitHub Discussions on `kez-lab/afsm`, published inaugural Q&A discussion [#62](https://github.com/kez-lab/afsm/discussions/62), added Architecture FAQ section to `README.md`, `README.ko.md`, `docs/modeling-rules.md`, `docs/modeling-rules.ko.md`, added GitHub Discussions badge, recorded ADR in `wiki/06-project/decision-log.md`, and synchronized live web assets.
- Verification: `./gradlew apiCheck check verifyAfsmMmd` passes with 100% green tests.
- Updated: `README.md`, `README.ko.md`, `docs/modeling-rules.md`, `docs/modeling-rules.ko.md`, `docs/js/guide-data.js`, `wiki/06-project/decision-log.md`, `wiki/log.md`.

## [2026-08-27] tooling | Accept the Afsm IDE graph preview contract

- Source: User approval to implement a separate Android Studio / IntelliJ
  `Afsm Graph Preview` and the existing RFC #58 preview prototype criterion.
- Action: Selected a branch-261 independent IntelliJ Platform plugin, explicit
  Gradle refresh through the existing compiled topology path, last-good/stale
  behavior, local strict Mermaid rendering, and a raw-text fallback. Deferred
  live-save refresh, source navigation, aggregation, tracing, and time travel.
- Updated: `raw/sources/2026-08-27-intellij-afsm-graph-preview-research.md`,
  `raw/README.md`, `wiki/03-engineering/afsm-ide-graph-preview.md`,
  `wiki/03-engineering/afsm-ksp-mmd-generation.md`,
  `wiki/00-context/open-questions.md`, `wiki/06-project/decision-log.md`,
  `wiki/index.md`, `wiki/log.md`.

## [2026-08-27] build+tooling | Run Gradle on JBR 25

- Source: Android Studio rejected Gradle 8.11.1 with its embedded JBR 25.0.2,
  followed by a user request to move the project to Gradle 9.1.0.
- Action: Upgraded the wrapper and compatible Kotlin/AGP/KSP stack, retained
  JVM 17 bytecode targets, migrated deprecated compiler target DSL, and fixed a
  KSP 2.3 regression where the graph processor dependency was registered too
  late to reach variant classpaths.
- Verification: The new processor-classpath TestKit test passes and the full
  `verify-release-local.sh --no-daemon` gate completes under Android Studio's
  embedded JBR 25, including the separate Maven Local consumer and generated
  graph checks.
- Updated: Gradle wrapper/build files, graph plugin/KSP fixtures,
  `consumer-smoke/`, README badges, `CHANGELOG.md`, public graph and release
  documentation, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-ksp-mmd-generation.md`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

## [2026-08-28] tooling | Correct IDE preview gutter and Android Studio 261 refresh behavior

- Restricted `Afsm Graph Preview` to one leaf-level annotation gutter marker
  and moved document saving into a write action before Gradle Refresh.
- Added a duplicate-marker regression test and recorded that the current
  Android Studio runtime lacks JCEF, so Mermaid rendering correctly falls back
  to raw source until the runtime supplies JCEF.

## [2026-08-28] tooling | Make Afsm IDE graph preview independent of JCEF

- Kept Mermaid as Afsm's generated documentation format but replaced the IDE
  browser renderer with a restricted Afsm MMD parser and Java2D state-diagram
  view. The packaged plugin no longer includes Mermaid JavaScript or requires
  a JCEF-capable IDE runtime.

## [2026-08-28] tooling | Correct Java2D graph-label collisions

- Added symmetric lanes for parallel transitions, padded self loops and the
  initial marker, and shortened the graph-preview toolbar text.

## [2026-08-29] tooling | Add local interactive graph layout

- Added project-workspace-persisted node drag and transition control handles to
  the JCEF-free Preview, with Reset Layout and generated endpoints retained.

## [2026-08-29] tooling | Complete graph viewport controls and lane separation

- Added Fit, zoom controls, pointer-centered wheel zoom, canvas panning, and
  content-aware scroll bounds to the JCEF-free Preview.
- Grouped forward and reverse transitions into distinct physical lanes,
  widened the automatic layout for long Afsm event labels, and made
  self-transition paths adjustable without detaching them from their state.

## [2026-08-29] tooling | Harden Afsm Graph as an inspection canvas

- Replaced fixed placement with ELK Layered layout while keeping Java2D as the
  JCEF-free renderer and Mermaid as the generated artifact.
- Added Inspect/Arrange modes, selected-only route handles, connected-topology
  highlighting, event/guard/command label hierarchy, search, focus, details,
  layout direction, and responsive controls.
- Verified the engine and renderer in the Android Studio-specific test runtime,
  passed Plugin Verifier for AI-261 and IU-261, visually reviewed the dense Auth
  graph, and packaged upstream notices.
- Updated: `afsm-ide-plugin/`,
  `raw/sources/2026-08-29-afsm-graph-canvas-ui-research.md`,
  `raw/verification/2026-08-29-afsm-ide-graph-canvas-hardening/README.md`,
  `raw/README.md`, `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-ide-graph-preview.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-08-29] tooling | Give Afsm Graph a full-width directional canvas

- Removed the fixed empty inspector and moved selection context and secondary
  graph actions into floating canvas overlays.
- Added source/target/mid-route direction semantics, event-first labels, label
  hit testing, and hover highlighting for the route and both endpoint states.
- Passed the full plugin suite, Android Studio-specific renderer/overlay tests,
  packaging and structure checks, and Plugin Verifier for AI-261 and IU-261.
- Updated: `afsm-ide-plugin/`,
  `raw/verification/2026-08-29-afsm-ide-graph-canvas-hardening/README.md`,
  `wiki/00-context/current-state.md`,
  `wiki/03-engineering/afsm-ide-graph-preview.md`,
  `wiki/06-project/decision-log.md`, `wiki/06-project/implementation-log.md`,
  `wiki/log.md`.

## [2026-08-29] docs | Lead the README with Afsm Graph Preview

- Source: The completed JCEF-free Graph Preview and its full-width Auth visual
  regression render.
- Action: Reworked both root README introductions around the IDE graph, added a
  real plugin-rendered hero image and source-install instructions, and corrected
  the public boundary from unverified Maven Central/public-beta wording to the
  current pre-release Maven Local/source-build path.
- Updated: `README.md`, `README.ko.md`,
  `docs/assets/afsm-graph-preview.png`, `afsm-ide-plugin/`,
  `raw/verification/2026-08-29-afsm-ide-graph-canvas-hardening/README.md`,
  `wiki/00-context/current-state.md`, `wiki/log.md`.

## [2026-08-29] tooling | Fix manual release workflow parsing

- Source: GitHub Actions run `33191685630` failed before creating any job
  because shell suffix-removal syntax was parsed as a GitHub expression.
- Action: Passed the workflow input through `AFSM_RELEASE_VERSION` and kept the
  non-SNAPSHOT check entirely inside Bash.
- Updated: `.github/workflows/release.yml`,
  `wiki/06-project/implementation-log.md`, `wiki/log.md`.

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

## [2026-12-06] release | Coordinate namespace migration

- Migrated the Maven group to `io.github.kez-lab` and the Gradle plugin id to
  `io.github.kez-lab.afsm.graph` (`e5999d2`). CI run `47650521381` and Pages
  run `47650521388` succeeded.
- Updated: build files, plugin descriptors, READMEs, docs, sample, consumer
  fixtures, and release scripts.

## 2026-12-21 · Command DSL

Moved command result delivery to the receiver in [[03-engineering/afsm-v3-executable-dsl]]. Updated consumers and public examples. Tests were not run.

## [2026-12-24] release | Maven Central 0.1.0 publication

- Published `0.1.0` on Maven Central under `io.github.kez-lab` (Apache-2.0)
  from tag `v0.1.0` (`a5dd8f6`); GitHub release `v0.1.0` is live. Maven
  Central POMs for the libraries, graph plugin, and plugin marker return HTTP
  200.
- Updated installation docs in `README`, `docs/getting-started`,
  `docs/release-readiness`, `CHANGELOG`, and `docs/index.html` (`6e41dd6`).
  CI run `51587186554` and Pages run `51587186672` succeeded.
- Evidence: `raw/verification/2026-12-24-maven-central-0.1.0/README.md`.

## [2026-12-24] docs | Sync wiki and bundled guides to 0.1.0 baseline

- Updated `wiki/00-context/current-state.md`, `open-questions.md`,
  `wiki/01-product/android-fsm-library-strategy.md`,
  `wiki/06-project/long-term-goal.md`, and the KSP page for Maven Central
  `0.1.0`, `io.github.kez-lab` coordinates, the 0.x compatibility rule, the
  `AfsmCommandScope` receiver, and default-record runtime behavior.
- Regenerated the getting-started and release-readiness entries in
  `docs/js/guide-data.js`, corrected the hosted CI statement in
  `docs/release-readiness.md`, and aligned `use-afsm` skill coordinates.
- Appended decision and implementation log entries; recorded the release
  evidence in `raw/verification/2026-12-24-maven-central-0.1.0/README.md`.
- Verification: `node scripts/check-docs.mjs`; stale-coordinate and
  guide-data parity checks; Maven Central and docs endpoint HTTP 200.

## [2026-12-24] usability | Two-stage Checkout AI first-use review

- Ran one OpenCode agent review (`opencode/deepseek-v4.1-flash-free`) through
  both Effect-free Checkout stages: Stage 1 `11/11` (~27 s), Stage 2 answers
  consistent with checks (~71 s), no critical misconception. Stage 2 was not
  rubric-blind (agent read the protocol rubric between stages), so only
  Stage 1 is a usable AI datapoint; neither is human evidence.
- Recorded locked answers and scores in
  `raw/verification/2026-12-24-ai-first-use-review/`; added
  [[05-qa/verification-report-2026-12-24-ai-first-use-review|Checkout First-Use AI Review 2026-12-24]].
- Found `afsm-first-use-review-input-effect-free/MANIFEST.sha256` fails two
  Stage 2 entries (changed without regeneration) and the Stage 2 snapshot is
  stale relative to current `main`; re-prepare and add a manifest check before
  a human session.
- Updated current state, protocol, implementation/decision logs for the AI
  evidence boundary and accepted doc finding on backend idempotency/unknown
  payment recovery.

## [2026-12-24] documentation | First-use input refresh and Checkout backend boundary

- Refreshed `afsm-first-use-review-input-effect-free` to source commit
  `6d1229e`, regenerated `MANIFEST.sha256`, and added
  `scripts/verify-first-use-input.sh` as the first CI build step.
- Updated EN/KO Checkout walkthrough and restoration policy for the backend
  idempotency and `PaymentStatusUnknown` resolution boundary; updated bundled
  guide data.
- Recorded evidence in
  `raw/verification/2026-12-24-first-use-input-refresh/README.md`; updated
  current state, protocol, QA follow-up, open-questions wording, decision and
  implementation logs.
- Verification: `./scripts/verify-first-use-input.sh`, `node
  scripts/check-docs.mjs`, `bash -n`, `git diff --check`, and
  `./gradlew :sample-shop:verifyAfsmMmd`.

## [2026-12-25] documentation | Explain first command blocks at point of use

- Added immediate explanations/comments at the first `command(...) { ... }`
  block in English/Korean READMEs, guides, docs hub, `use-afsm` skill, and
  compiled/sample examples: it records a `Command` value and the ViewModel's
  `commandHandler` executes it.
- Kept `Command`/`command`/`commandHandler` vocabulary unchanged; no DSL, API,
  or runtime behavior change.
- Regenerated bundled guide data and refreshed first-use input bundle parity.
- Recorded evidence in
  `raw/verification/2026-12-25-command-clarity-docs/README.md`; updated current
  state, open questions, DSL page, decision and implementation logs.
- Verification: `./scripts/verify-first-use-input.sh`, `node
  scripts/check-docs.mjs`, sample compile/tests/`verifyAfsmMmd`, consumer smoke,
  and `git diff --check`.
