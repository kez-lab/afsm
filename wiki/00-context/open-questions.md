---
title: Open Questions
updated: 2026-12-25
---

# Open Questions

This page contains only decisions that are still open after comparison with the
current code, tests, API dumps, public documentation, release checklist, and
local verification. Historical alternatives and completed decisions belong in
the engineering pages and `wiki/06-project/decision-log.md`.

## Compatibility After 0.1.0

- Afsm `0.1.0` is published on Maven Central under `io.github.kez-lab`
  (Apache-2.0), so the 0.x contract applies: breaking changes are allowed when
  API dumps, docs, examples, changelog, and migration notes move together. What
  source and binary compatibility promise should a later `1.0` make beyond that
  0.x rule?

## API and Module Boundaries

- Before API freeze (`1.0`), should the executable DSL, `@AfsmGraph`, topology
  types, and `AfsmGraphSource` remain in `afsm-core`, or should graph concerns
  move to a smaller annotation/API module? This includes deciding whether every
  `AfsmMachine` should continue to be graphable by extending
  `AfsmGraphSource`.
- Should the current regular `AfsmConfig` constructor remain the public
  configuration surface at API freeze, or should a more evolution-friendly
  shape replace it during `0.x`?

## Advanced Runtime Scope

- `0.1.0` is flat-state only. Should the `0.x` line add hierarchical/parallel
  semantics, or remain flat-state? `AfsmTopologyState.parentId` exists as
  metadata, but the executable DSL and Mermaid renderer do not implement a
  nested runtime model.
- After the bounded phase-owned invocation implementation, does real use justify
  shipping it for uploads/timers/polling, or should Afsm document only
  lifecycle cancellation and stale-result rejection? Full actor/service
  semantics remain outside the selected prototype.
- Can a phase-derived invocation key remove explicit string-key ceremony
  without hiding ownership, preventing multiple invocations, or destabilizing
  graph/test identity?
- Does a real flow need an explicit active-invocation capacity, or is a small
  statically declared key set plus host lifetime sufficient for the `0.x` line?
  Ordinary command queue capacity does not count invocation jobs.
- After the injected ProductEditor mock proves the suspend boundary, which real
  upload/SDK operation should serve as the production-like cancellation pilot,
  and what remote cancellation/idempotency contract does it expose?

## Android Restoration

- Should v1 ship a reusable restoration helper beyond feature-owned Draft and
  Checkout `SavedStateHandle` conversion plus `afsmHost(machine, initialState)`,
  or is the current explicit policy clearer until another real flow repeats the
  same snapshot shape?

## Graph Tooling
- Should graph generation remain one selected Android unit-test variant per
  module, or support multi-variant and multi-module aggregation before broader
  external adoption?
- After the explicit-refresh IDE preview is validated in real use, is measured
  build latency low enough for save-debounced refresh, and what cancellation or
  coalescing rule should apply while a prior graph build is still running?
- What source-location metadata should KSP emit before node/edge-to-DSL
  navigation is added without creating a second PSI interpretation of the
  machine?

## Runtime Diagnostics

- Now that the types-only default and explicit raw-value opt-in are
  implemented, does a real pilot need a custom safe-attribute mapper, or is
  type/category context sufficient for first release diagnostics?

## Real Usability Evidence

- The first relayed human feedback exists, but participant background, exact
  inputs, timing, and facilitator intervention are missing. The current
  two-stage input and session record are refreshed and
  manifest/source-copy verified under
  `afsm-first-use-review-input-effect-free/`; which Android developer will run
  it without prior Afsm context, and who will facilitate without coaching?
- Which production-like complex screen and owning team will serve as the first
  isolated pilot, with an agreed comparison baseline and rollback owner? The
  execution contract is ready in
  [[../06-project/production-like-pilot-protocol|Afsm Production-Like Pilot Protocol]],
  but target, roles, commits, thresholds, and evidence permission remain open.

These are completion blockers, not optional follow-ups. The current full proof
boundary is
[[../06-project/goal-completion-audit-2026-07-17|Afsm Goal Completion Audit 2026-07-17]].

## Resolved Current Policies

- The accepted pre-release output model removes Effect rather than renaming or
  merging it with Command. Business outcomes are state, UI-only actions stay in
  UI callbacks, and Command remains the single typed host-work output.
- Sample UI uses verb-named ViewModel functions rather than a generic `onEvent`
  boundary, and the MVI-style `Contract.kt` file convention is removed.
- The public reading contract gives the generated graph the whole-flow view,
  the phase-local machine the exact-rule view, and tests the executable
  graph-invisible-policy view.
- Afsm targets complex, multi-step flow screens and controlled pilots; it is
  not a general ViewModel replacement.
- `0.1.0` is released on Maven Central under `io.github.kez-lab`:
  `afsm-core`, `afsm-runtime`, `afsm-viewmodel`, `afsm-test`, and
  `afsm-graph-ksp`, with the graph plugin id `io.github.kez-lab.afsm.graph`.
  Future releases use the manual `.github/workflows/release.yml`, and
  `docs/release-readiness.md` records the current release status.
- During `0.x`, breaking changes are allowed when API dumps, docs, examples,
  changelog, and migration notes are updated in the same change.
- Command handlers use the `AfsmCommandScope<E>` receiver shape:
  `commandHandler = { command -> send(resultEvent) }`. Its suspending `send`
  enqueues typed result events with the same cancellation and ordering rules as
  the host's event queue.
- The current public authoring direction is the phase/data executable DSL in
  `afsm-core`; older v1/v2 drafts and phased-helper proposals are historical.
- Graphable features use a non-private stable top-level `val` machine. KSP
  references that property directly; delegated object/factory wrappers are no
  longer required, while eligible classes/objects remain supported.
- `AfsmMachine` owns transition rules/topology without promising a default
  state. `AfsmDefaultMachine` adds a genuine static default; dynamic features
  declare `initialPhase` and cannot use `afsmHost(machine)` without an explicit
  runtime state.
- `AfsmTransition` carries only state, command work, and a decision. Product
  completion stays in state; UI-only behavior stays at the UI boundary.
- Retry and stale-result policy is feature-owned through explicit phases,
  request ids, result events, and narrowly used `ignore(...)`; the library does
  not own a generic retry policy.
- Restoration reconstructs minimal stable state, does not restore in-flight
  work, and does not run `onEnter` during initial state construction.
- Checkout persists minimal product/completed/pending ids. An interrupted
  payment restores `PaymentStatusUnknown` and never submits automatically;
  production resolution requires backend idempotency or status lookup.
- Diagnostics use `TypesOnly` by default. `IncludeValues` is an explicit
  privacy-risk opt-in; no raw value remains on the top-level diagnostic.
- A queued `onExit` cancel command cannot interrupt the active sequential
  command. `onEnter { invoke(...) }` is the current phase-owned path: exit and
  host closure cancel its cooperative local job, while request ids/idempotency
  still protect work that can outlive local cancellation.
- Invalid hosted transitions, reducer failures, unexpected command failures,
  and queue overflow record a diagnostic by default and keep the host usable;
  `AfsmConfig.strict()` selects fail-fast behavior for debug builds and tests.
- Named no-transition condition cases appear in Flow graphs. `ignore(...)` and
  `invalid(...)` are runtime decisions without graph edges. State ids provide
  default labels, while condition and command labels are explicit where useful.
- The example ladder is Draft, Auth, Checkout, ProductEditor, followed by
  ordinary non-Afsm data screens as anti-examples.
- The `State` / `Event` / `Command`, `command(...)`, and `commandHandler`
  vocabulary stays. First-read confusion is addressed by explaining immediately
  at the first `command` block that it records a Command value and the
  ViewModel's `commandHandler` executes it; `emit`, `request`, `factory`, and
  `addCommand` renames were rejected for an Android-host FSM.
