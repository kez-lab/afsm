# Checkout First-Use AI Review Evidence — 2026-12-24

Date: 2026-12-24 (UTC)

Repository baseline: `6d1229e23a4e357c14e09e4592933c4eaf33b139`

## Classification

This is a constrained **AI review** on the current Effect-free two-stage
Checkout input, not a human Android developer first-use session. Its timing
and ratings must not be combined with the human participant gates in the
Checkout comprehension protocol.

The participant was an OpenCode agent session running model
`opencode/deepseek-v4.1-flash-free` (reported model name: DeepSeek V4.1 Flash
1214 Free). The agent has strong training familiarity with Kotlin, Android,
ViewModel, and state machines, but no human experience years. It was **not**
given a single-file blind prompt: it had tools, worked inside the repository,
and read protocol/rubric only after Stage 1 answers were locked.

**Prior-exposure disclosure:** earlier in the same working session the agent
synced the Afsm wiki and docs to the `0.1.0` Maven Central release, so it had
read wiki statements that plain machines emit command values executed by the
ViewModel and that runtime defaults record failures. It had not opened the
three Stage 1 Checkout artifacts or the Stage 2 files before their timers.
This is therefore a supporting AI review, not a clean first-use baseline.

## Delivery and Input Integrity

- Delivery method: repository-local folders
  (`afsm-first-use-review-input-effect-free/stage-1/` and `stage-2/`), not an
  isolated attachment. Parent repository context was available.
- Stage 1: all four manifest entries verified (`shasum -a 256 -c
  MANIFEST.sha256` checked after Stage 1 answers were locked). The three
  Stage 1 artifacts are byte-identical to the current `main` sources.
- **Stage 2 defect:** two of the twelve manifest entries fail on the current
  checkout:
  - `stage-2/README.md`: manifest `a12a31b9…` vs actual `85e42de2…` — changed
    by commit `c72437c` (2026-08-20) without regenerating `MANIFEST.sha256`;
  - `stage-2/.../CheckoutViewModel.kt`: manifest `29d3b3e0…` vs actual
    `b555a8ab…` — changed by commit `682b9ca` without regenerating the
    manifest.
  `MANIFEST.sha256` has not been committed since preparation (`8a29f81`), and
  no script or CI job checks this bundle. The prepared-input claim in
  `wiki/05-qa/verification-report-2026-07-17-effect-free-first-use-preparation.md`
  that all twelve entries pass is no longer true at `6d1229e`.
- The Stage 2 `README.md` and `CheckoutViewModel.kt` in the snapshot are also
  older than current `main`: current `CheckoutViewModel.kt` adds
  `config = shopAfsmConfig()` and uses the `AfsmCommandScope` receiver
  (`commandHandler = { command -> ... send(...) }`); current `README.md`
  documents Maven Central `0.1.0`, `AfsmConfig` failure policy,
  `commandContext`/dispatcher behavior, and known limitations. The snapshot
  still shows internal-beta/Maven Local wording, the pre-0.1.0 `initial(...)`
  DSL sample, and the two-parameter handler shape. A fresh human session must
  not use this stale bundle until it is re-prepared and verified.

### Input files read

| Stage | File | SHA-256 |
|---|---|---|
| 1 | `checkout-first-use-participant-task.md` | `be945843e668974a0e24d310098090e0727d45436b245e76b9c1dffce2de1514` |
| 1 | `CheckoutStateMachine.kt` | `a23633e18b5d0baff5e758fa5a739e9e01566eb2a9e3aa7ded29181b3564b0bc` |
| 1 | `CheckoutStateMachine.mmd` | `db239326251123e67ff1a7c53c895e72e9bb7e62b3396137c5e2c7ae5214fa8d` |
| 1 | `CheckoutStateMachineTest.kt` | `3192f8b90fcd0b51bd713d6d62d805d49cd20cb4241d4b96ff0c6f7a38189e59` |
| 2 | `checkout-android-integration-participant-task.md` | `e2182fa25e6a25b314276144045a1225ef8b994b52b01c45cc32e4997860b2a0` |
| 2 | `README.md` (snapshot, drifted) | `85e42de2ca7eba7bdd28a8be13be572bed710a057252043270e1bc0af396f6c5` |
| 2 | `CheckoutFlow.kt` | `ad00d5701ce05bc66f8efddc458fc6e07d8820435fd3805817ebcd16244430f5` |
| 2 | `CheckoutViewModel.kt` (snapshot, drifted) | `b555a8ab0505d6ebbf85de271f100def89acc8c0851b512e87457de06e901232` |
| 2 | `CheckoutRestoration.kt` | `fc3aae72b294b6e8905e30883152aef789530fe601f5755afe5726d4b996ae0c` |
| 2 | `CheckoutScreen.kt` | `7c71160eb3a586d227396d874c2a4fd470d37886e51e99319590dd12a8d1ce82` |

## Timings

- Stage 1: start `2026-12-24T14:33:40Z`, end `2026-12-24T14:34:07Z`,
  elapsed ~27 seconds (first artifact open to answers fixed).
- Stage 2: start `2026-12-24T14:35:12Z`, end `2026-12-24T14:36:23Z`,
  elapsed ~71 seconds (first Stage 2 artifact open to answers fixed).
- **Facilitator-sequence violation:** the same agent read the protocol page
  (including the answer rubric and Stage 2 gate criteria) after locking Stage 1
  and before starting Stage 2. The protocol requires that page to stay private
  until both stages and ratings are complete. Stage 2 answers were therefore
  not rubric-blind; treat Stage 2 as a correctness/read-through check, not a
  clean first-use discoverability datapoint. Only Stage 1 (plus the disclosed
  prior wiki exposure) approximates a comprehension datapoint.
- AI tooling effect: the agent issued parallel file reads in one tool call,
  so the wall-clock numbers are not comparable to a human sequentially
  reading 642 lines.
- Facilitator interventions during timed parts: none beyond the rubric read
  above.

## Verbatim Answers and Ratings

- Stage 1: [`stage-1-answers.md`](stage-1-answers.md)
- Stage 2: [`stage-2-answers.md`](stage-2-answers.md)

Both files were written after their timers. The protocol/rubric was read
between Stage 1 lock and Stage 2 start, which violates the private-rubric
sequencing rule; see the rubric-exposure limitation above.

## Score Sheet

### Stage 1 (11 points)

| Area | Points | Score | Basis |
|---|---:|---:|---|
| Initialization | 1 | 1 | `Idle`; `productId` supplied in runtime state; `data.productId` used |
| Main path | 2 | 2 | Success path plus `ProductUnavailable` and `PaymentFailed` branches |
| Work and outputs | 2 | 2 | `LoadProduct`/`SubmitPayment` entry commands executed by host; durable `Completed(orderId)`, no separate one-shot output in the three files |
| Retry identity | 2 | 2 | Retry increments `nextPaymentRequestId`; request-id match required; stale results ignored |
| Decision policy | 2 | 2 | Correct examples and meanings for `Handled`, `Ignored`, `Invalid` |
| Restoration | 1 | 1 | `PaymentStatusUnknown` restoration-only, no incoming edge, blocks automatic retry/pay |
| Artifact roles | 1 | 1 | Graph = topology/overview; machine = exact rules; tests = scenarios and graph-invisible decisions |
| **Total** | **11** | **11** | |

- Critical misconceptions: none.
- Stage 1 ratings: main flow quickly 5; failure/retry/duplicate/stale
  predictability 4; command versus state clarity 4; machine/graph/tests
  agreement 4; preference over scattered ViewModel flow 4.
- Provisional gate: pass for this AI run (11/11, no critical misconception,
  <20 min, overview and safety ratings ≥4, no facilitator explanation).
  This does not satisfy the human gate.

### Stage 2

- Correct Command ownership: yes.
- Correct result Event and durable completion: yes.
- Correct zero-Event screen boundary: yes (`CheckoutScreen` has no
  `CheckoutEvent`/`onEvent`; `pay()`/`retry()` are called).
- Correct state-driven route reaction: yes (`LaunchedEffect(renderState.orderId)`
  reacts to durable `Completed` state).
- Correct graph/machine/tests roles: yes.
- Run ratings: Command without Effect clarity 5; graph/machine/tests purpose
  clarity 5; ordinary Android boundary fit 5; async/result/restoration
  ownership clarity 4; willingness to try Afsm 4.
- Critical misconceptions: none observed.
- **Rubric-exposure caveat:** the same agent had read the Stage 2 rubric and
  gate criteria before opening Stage 2 files, so these yes/no checks are not
  blind evidence. Stage 2 gate: pass only as an informational read-through;
  a fresh participant is needed for a valid Stage 2 result.

## Debrief and Product Findings

1. **Pinned-input integrity is broken and unguarded.** Two Stage 2 files were
   silently updated after preparation without regenerating `MANIFEST.sha256`,
   and no automated check verifies the bundle. Repair by re-preparing the input
   from a current commit, regenerating `MANIFEST.sha256`, and adding a
   verification command/CI check for the manifest and source parity.
2. **The pinned Stage 2 snapshot is stale relative to `main`.** Current
   README/ViewModel already contain Maven Central coordinates, `AfsmConfig`
   failure policy, `commandContext` dispatcher guidance, and the
   `AfsmCommandScope` handler shape. A human session on the stale bundle would
   test removed wording/API. Re-prepare before any human run.
3. **First-read DSL hypotheses repeat.** As in the 2026-07-11 AI review, the
   reader hesitated over whether `command { ... }` executes work or declares
   host work, whether a transition payload sees preceding `updateData`, and
   wanted `CheckoutPhase`/`CheckoutData`/`CheckoutEvent`/`CheckoutCommand`
   declarations in the same review unit. Tests resolved these correctly; keep
   them as hypotheses for the human session, not accepted redesigns.
4. **Dispatcher/scope/cancellation ownership was unclear from the Stage 2
   snapshot.** The snapshot `commandHandler` calls suspend repositories
   directly and `send`s results from callbacks; the snapshot README does not
   say what dispatcher/scope the handler runs on. Current `README.md` now
   documents that command handlers run on the hosting scope (main dispatcher
   for `viewModelScope`) and that `AfsmConfig.commandContext = Dispatchers.IO`
   is needed for non-main-safe work. Include that section in the refreshed
   Stage 2 input; consider adding scope/cancellation details to the Stage 2
   participant task evidence boundary (not a new runtime feature).
5. **Unknown-payment resolution and idempotency are outside the sample's
   proof boundary.** `PaymentStatusUnknown` has no machine exit and
   `CheckoutViewModel` does not pass the machine `requestId` to
   `PaymentRepository.submitPayment(session, product)`, so correlation is
   local only. The wiki process-restoration experiment and restoration policy
   say a production app must query an idempotent payment backend/order store;
   public `docs/checkout-walkthrough.md` states unknown status exists because
   repeating payment is unsafe but does not spell out the backend
   idempotency/status-recovery contract. Accepted finding: document that
   boundary in public Checkout docs (documentation change), do not claim the
   sample proves backend idempotency.
6. **No re-run of project builds/tests in this session.** This was a reading
   and review exercise over the pinned files; only the manifest check and
   hashes above were executed.

## Evidence Boundary

This AI review supports that one current model could reconstruct the intended
Checkout semantics from the Stage 1 artifacts (with disclosed prior wiki
exposure), and it identified concrete snapshot/manifest maintenance defects
plus documentation gaps. Stage 2 is rubric-exposed and cannot be counted as a
blind boundary-review result; a fresh participant is needed for that stage.
The run does not prove human comprehension time, human preference, first-author
usability, or production-like adoption. The long-term goal remains blocked on
an unaided Android developer two-stage session (using a freshly prepared,
manifest-verified input) and a production-like pilot.
