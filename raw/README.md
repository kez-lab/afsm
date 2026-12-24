# Raw Sources

This directory stores immutable source material for the project wiki.

- `conversations/2026-05-01-android-viewmodel-fsm-discussion.md`: source conversation that led to the Android FSM direction.
- `sources/2026-05-01-llm-wiki-pattern.md`: user-provided LLM Wiki pattern used to structure this project knowledge base.
- `sources/2026-07-17-android-ui-event-guidance-refresh.md`: refreshed official Android guidance on ViewModel functions, state-produced UI actions, and UI-owned navigation used by the Effect-removal decision.
- `sources/2026-08-27-intellij-afsm-graph-preview-research.md`: official IntelliJ Platform, Android Studio, JCEF, Plugin Verifier, and Mermaid distribution evidence for the Afsm IDE graph preview.
- `sources/2026-08-29-afsm-graph-canvas-ui-research.md`: Android Navigation Editor, Stately, IntelliJ diagrams, Qt SCXML, React Flow, and ELK evidence used for the Afsm inspection-canvas redesign.
- `verification/2026-08-29-afsm-ide-graph-canvas-hardening/`: ELK layout, Java2D interaction, Android Studio classpath, Plugin Verifier, packaging, and visual-render evidence for the hardened preview canvas.
- `verification/2026-05-09-sample-shop-fsm-smoke/`: Android CLI layout/screenshot evidence for the sample-shop auth and product registration FSM smoke test.
- `verification/2026-05-09-product-editor-transition-action-rename-smoke/`: Android CLI layout/screenshot evidence after renaming ProductEditor phase states and transition action commands.
- `verification/2026-05-09-product-editor-executable-dsl-smoke/`: Android CLI layout/screenshot evidence after migrating ProductEditor to the executable DSL.
- `verification/2026-07-10-first-use-api-experiment/`: Kotlin compile, behavior, and diagnostic evidence for the first pre-release declaration redesign prototypes.
- `verification/2026-07-10-graphable-machine-properties/`: KSP, sample, graph, API, and clean external-consumer evidence for direct top-level machine properties.
- `verification/2026-07-10-dynamic-initial-state-safety/`: Core, ViewModel, compiler-diagnostic, Checkout, API, graph, and external-consumer evidence for separating default and runtime-supplied machine state.
- `verification/2026-07-10-checkout-product-goal-fit/`: constrained machine/graph/tests-only evidence for whether Checkout supports Afsm's readability and safety goal.
- `verification/2026-07-10-checkout-first-use-protocol-dry-run/`: facilitator setup and rubric-grounding checks for the human Checkout first-use protocol; not a participant result.
- `verification/2026-07-10-checkout-viewmodel-integration/`: dynamic product id, real repository command-result, durable completion/effect, failure, full release-gate, and external-consumer evidence for Checkout's Android adapter.
- `verification/2026-07-10-checkout-process-restoration/`: red/green tests, minimal SavedStateHandle keys, unknown-payment protection, graph/APK/release-gate results, and Android CLI device-discovery boundary.
- `verification/2026-07-11-diagnostic-privacy/`: credential-like red/green fixtures, types-only default diagnostics, explicit raw-value opt-in, API dump, full release-gate, and external-consumer evidence.
- `verification/2026-07-11-phase-owned-invocation/`: sequential cancel-command contradiction, red/green invocation tests, ProductEditor cooperative upload cancellation, graph/API checks, and external-consumer evidence.
- `verification/2026-07-11-product-editor-upload-boundary/`: injected suspend uploader red/green tests, safe failure/cancellation mapping, graph/APK/release gate, and exact Android CLI device-discovery failure.
- `verification/2026-07-11-product-editor-cancel-device-journey/`: persistent-shell Android CLI install/launch plus layout/screenshot evidence that ProductEditor's mock upload is visibly cancellable and returns to the retained draft.
- `verification/2026-07-11-goal-completion-audit/`: current full release gate, named safety-test mapping, and explicit absence of human first-use and production-like pilot completion evidence.
- `verification/2026-07-11-checkout-first-use-ai-review/`: constrained four-file AI review submission, 11-point score, reported timing/ratings, and command/data-order readability hypotheses; not human first-use evidence.
- `verification/2026-07-17-human-usability-feedback/`: relayed human feedback about Command/Effect learning cost, phase-local transition visibility, graph explanation, and MVI-heavy sample framing; useful product evidence but not a controlled first-use result.
- `verification/2026-07-17-output-model-audit/`: repository measurements, sample redundancy findings, alternative comparison, and success criteria for removing the Effect channel and MVI-shaped UI event surface.
- `verification/2026-07-17-effect-free-output-model/`: red/green API migration, module/API/graph checks, clean external-consumer pass, and static acceptance audit for the implemented three-concept output model.
- `verification/2026-07-17-effect-free-first-use-preparation/`: commit-pinned two-stage participant input, manifest, source/graph parity, question coverage, and explicit no-human-result boundary for the Effect-free review.
- `verification/2026-07-17-goal-completion-audit/`: current full release gate, Effect-free Wiki/manifest checks, named safety coverage, and explicit human/pilot proof boundary.
- `verification/2026-07-18-github-pages-docs/`: commit-pinned Pages workflow, deployment status, public HTTP/HTTPS responses, and browser interaction evidence for the bilingual documentation hub.
- `verification/2026-12-24-first-use-input-refresh/`: refreshed two-stage Checkout input manifest/source parity, CI verification gate, and public Checkout/restoration backend-boundary documentation; no human result.
- `verification/2026-12-25-command-clarity-docs/`: first-`command` explanation in English/Korean docs, compiled/sample examples, bundled guides, and refreshed first-use bundle parity; no behavior change or human result.

Raw files are source-of-truth evidence. The maintained synthesis lives in `wiki/`.

- [2026-09-09 documentation deployment](verification/2026-09-09-docs-deployment/README.md) — Pages success and public HTTPS/browser evidence.
- [2026-12-24 Maven Central 0.1.0 release](verification/2026-12-24-maven-central-0.1.0/README.md) — release tag, Maven Central POM reachability, docs commit CI/Pages runs, and local module test rerun.
- [2026-12-24 Checkout first-use AI review](verification/2026-12-24-ai-first-use-review/README.md) — locked Stage 1 and Stage 2 answers/scores, timings, pinned-input manifest failure, and findings.
- [2026-12-24 first-use input refresh](verification/2026-12-24-first-use-input-refresh/README.md) — refreshed manifest/source parity, CI verification gate, and Checkout backend-boundary docs; not human evidence.
- [2026-12-25 first-command explanation refresh](verification/2026-12-25-command-clarity-docs/README.md) — point-of-use docs/examples clarification, guide-data parity, and bundle/runtime verification; no behavior change.
