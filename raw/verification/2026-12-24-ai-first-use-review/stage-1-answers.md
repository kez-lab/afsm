# Checkout First-Use Session Record — AI Review (Stage 1 locked)

## Provenance

- Anonymous participant id: `ai-deepseek-v4.1-flash-free-opencode-20261224`
- Session date and timezone: 2026-12-24 (UTC)
- Source commit: `6d1229e23a4e357c14e09e4592933c4eaf33b139`
  (Stage 1 files byte-identical to the pinned `a28bc6e9` input snapshot)
- Input manifest verified before session: Stage 1 hashes pass (manifest check
  ran after Stage 1 lock); snapshot-wide manifest had 2 Stage 2 failures (see
  raw evidence README)
- Delivery method: repository-local folder (current checkout; not isolated)
- AI used: yes — OpenCode agent session, model
  `opencode/deepseek-v4.1-flash-free` (DeepSeek V4.1 Flash); the AI is the
  participant, not a human Android developer
- Screen recording retained: no

## Participant Profile

- Years of Android experience: AI; no human experience years. Trained
  Android/Kotlin code familiarity, no real participant history.
- Recent ViewModel/StateFlow experience: strong (from model knowledge, not
  measured human practice)
- Recent MVI/UDF experience: strong (same caveat)
- State-machine library experience: strong (same caveat)
- Prior Afsm exposure: **non-zero from this same working session** — earlier in
  the session the agent synced the Afsm wiki/docs to the `0.1.0` Maven Central
  release, so it had read wiki pages (including statements that the machine
  emits command values executed by a ViewModel-owned handler and that runtime
  defaults record failures). It had not opened the three Checkout Stage 1
  artifacts before the timed part. This is not a clean first-use baseline and
  cannot substitute for a human session.

## Stage 1

- Start time: 2026-12-24T14:33:40Z (first artifact opened)
- End time: 2026-12-24T14:34:07Z
- Elapsed time: ~27 seconds
- Facilitator interventions, including neutral clarifications: none during the
  timed part. Protocol/rubric was read only after these answers were fixed.

### Answers (locked verbatim)

1. Starting phase is `Idle` (`afsmMachine(initialPhase = CheckoutPhase.Idle)`;
   graph `[*] --> Idle`). The machine does not supply a real product id: it
   reads `data.productId` (e.g. `CheckoutCommand.LoadProduct(data.productId)`),
   and the tests construct runtime state through `checkoutState(productId =
   product.id)`. The initial data factory itself is not in these three files,
   so the caller must supply `productId` with the initial runtime state/data.
2. Success path:
   - `Idle` --`ScreenEntered`--> `ProductLoading` (entry emits `LoadProduct(data.productId)`, clears errorMessage)
   - `ProductLoading` --`ProductLoaded(product)`--> `ProductReady` (stores product, clears error)
   - `ProductReady` --`PayClicked [product loaded]`--> `PaymentInProgress(requestId = nextPaymentRequestId + 1)` (entry emits `SubmitPayment(requestId, product)`)
   - `PaymentInProgress` --`PaymentSucceeded [matching request]`--> `Completed(orderId = event.receipt.orderId)`
   Branches: `ProductLoading` --`ProductUnavailable`--> `ProductUnavailable`;
   `PaymentInProgress` --`PaymentFailed [matching request]`--> `PaymentFailed`.
3. External work is declared as commands in phase `onEnter`: `LoadProduct` is
   emitted on entering `ProductLoading`; `SubmitPayment` is emitted on entering
   `PaymentInProgress`. It starts when the phase is entered: `ProductLoading`
   via `ScreenEntered` from `Idle`; `PaymentInProgress` via `PayClicked` from
   `ProductReady` (or `RetryClicked` from `PaymentFailed`). The machine only
   emits command values; tests assert them with `assertCommands`, implying the
   host executes them. The three files do not show execution itself.
4. When the product cannot be loaded, `ProductLoading` receives
   `ProductUnavailable` and transitions to `ProductUnavailable`, setting
   `product = null` and `errorMessage = "Product is no longer available."`.
   That phase has no handlers/exit in the machine: `PayClicked` there is
   `assertInvalid`, stays in `ProductUnavailable`, and emits no outputs. No
   retry/reload path is defined in these three files.
5. `PaymentFailed` (matching request) sets `errorMessage = event.message` and
   moves to `PaymentFailed`. `RetryClicked [product loaded]` increments
   `nextPaymentRequestId` (1 -> 2 in the test), clears the error, transitions to
   `PaymentInProgress(requestId = 2)`, and its entry emits `SubmitPayment(2,
   product)`. The new attempt has a new request id. `RetryClicked` with a
   missing product is handled without phase change and sets `errorMessage =
   "Product is required before payment."`.
6. Old results are rejected by the request id stored in the phase:
   `PaymentInProgress(requestId)` compares `phase.requestId ==
   event.requestId`; only matching results transition. Non-matching results hit
   `ignore(reason = "Stale payment success/failure result.", condition = {
   phase.requestId != event.requestId })`, so state/phase stays at the current
   newer request. Each Pay/Retry increments `nextPaymentRequestId`, and
   completion ignores any later payment results.
7. Examples:
   - `Handled`: `PayClicked` in `Idle` (no phase change; sets `errorMessage =
     "Product is required before payment."`; `assertHandled`, `assertNoOutputs`);
     also `PayClicked [missing product]` in `ProductReady` and `RetryClicked`
     with missing product in `PaymentFailed`.
   - `Ignored`: `ScreenEntered` while `ProductLoading` (`ignore(reason =
     "Product load is already in flight.")`); `PayClicked`/`RetryClicked` while
     `PaymentInProgress`; stale payment results; any such event after
     `Completed`. `assertIgnored` and no state change.
   - `Invalid`: `PayClicked` in `ProductUnavailable`; `RetryClicked` in
     `PaymentStatusUnknown` (`assertInvalid`, phase unchanged, no outputs).
   They differ because Handled means a declared handler matched and ran a
   state/data consequence; Ignored means the machine explicitly recognizes the
   event as an expected no-op with a reason; Invalid means the current phase has
   no handler for that event (unexpected/illegal), and its consequence is the
   host runtime policy, not defined in these files.
8. `PaymentStatusUnknown` has no normal incoming graph edge because no
   transition/event handler enters it; it is created as restored/known-prior
   phase state (test: `restored unknown payment status rejects automatic
   retry`, state constructed with `phase = PaymentStatusUnknown(requestId =
   9)` and a matching error message). In that phase no handler exists, so
   `RetryClicked` is Invalid; no entry command is declared, so no automatic
   `SubmitPayment`/reload/retry happens; `toRenderState().primaryAction` is
   `null`, so the normal automatic retry CTA is intentionally unavailable — the
   user must check their orders before trying again (per the error text).
9. Durable completion is `CheckoutPhase.Completed(orderId = event.receipt.orderId)`.
   I find no separate one-shot completion output in these three files: the
   matching `PaymentSucceeded` branch only updates data and transitions to
   `Completed`; no command is emitted, and tests only assert the phase. Whatever
   navigation/UI signal exists outside the machine is not in these files.
10. Overview: the generated Mermaid graph (short, macro topology plus entry
    notes and transition labels). Exact rule details: the executable machine
    (`CheckoutStateMachine.kt`: guards, data updates, error strings, ignore
    reasons, request-id values, command payloads). Executable proof: the
    transition test suite (concrete states/events/commands, plus non-graph
    decisions like handles/ignores/invalids). The tests were most convincing
    for the handled-vs-ignored-vs-invalid policy; the graph alone omits those
    no-transition decisions.
11. Cannot fully determine from these three files:
    - definitions of `CheckoutPhase`, `CheckoutData`, `CheckoutEvent`,
      `CheckoutCommand` and the test helpers `checkoutState`, `toRenderState`;
      default/nullability of `product`, default `nextPaymentRequestId`, and how
      the initial `CheckoutData` gets its `productId`;
    - how commands are executed, who produces `PaymentSucceeded`/`PaymentFailed`
      events, how request ids are put on them, cancellation of in-flight work on
      phase exit, and delivery/threading/duplicate-protection at the boundary;
    - runtime policy for Invalid events (throw vs record) and how Invalid is
      surfaced to the UI;
    - how `PaymentStatusUnknown` is persisted/restored, where its errorMessage
      is written, and whether any later transition resolves it;
    - how the UI renders `toRenderState()` / `primaryAction` and what
      navigation/one-shot completion effect, if any, the host performs;
    - whether `PayClicked` in `PaymentFailed` is Invalid (no handler is
      declared);
    - test assertion semantics (`assertHandled` vs `assertTransitioned` vs
      `assertIgnored` vs `assertInvalid`) and the `case` / `ignore` condition
      evaluation model;
    - whether `onEnter` command is re-emitted or cancelled on re-entry, and the
      `requireNotNull(data.product)` failure path if a restored
      `PaymentInProgress` lacks product.

### Ratings and Debrief (locked)

- Main flow quickly, 1-5: 5
- Failure/retry/duplicate/stale predictability, 1-5: 4
- Command versus state clarity, 1-5: 4
- Machine/graph/tests agreement, 1-5: 4
- Preference over scattered ViewModel flow, 1-5: 4
- First hesitation: what `command(label = "LoadProduct") { CheckoutCommand... }`
  actually does — whether that block executes repository work or only declares
  a value for the host; also whether `transitionTo { CheckoutPhase... }`
  payload can see the data written by the immediately preceding `updateData`.
- First additional file wanted: the contract definitions (`CheckoutPhase`,
  `CheckoutData`, `CheckoutEvent`, `CheckoutCommand`) and the
  `checkoutState`/`toRenderState` helpers.
- Suggested code-review improvement: show per-phase outcomes compactly (or let
  the graph include handled/ignored/terminal notes), and label on transition
  edges the request-id change/entry command the next phase emits, so a reviewer
  does not need to look in both the graph and machine for retry identity.
