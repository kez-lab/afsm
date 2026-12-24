# Checkout First-Use Session Record — AI Review (Stage 2 locked)

## Provenance

- Participant id: `ai-deepseek-v4.1-flash-free-opencode-20261224`
- Stage 2 delivery: repository-local `afsm-first-use-review-input-effect-free/stage-2/`
  (Stage 1 kept available); not isolated from the parent checkout
- AI used: yes — OpenCode agent, `opencode/deepseek-v4.1-flash-free`
- Prior exposure disclosure: same as Stage 1 (wiki sync earlier in the same
  session; no Stage 2 files opened before the Stage 2 timer started)

## Stage 2

- Start time: 2026-12-24T14:35:12Z
- End time: 2026-12-24T14:36:23Z (elapsed ~71 seconds; answers fixed on write)
- Facilitator interventions: none during timed stage.

### Answers (locked)

1. A `Command` is not the external operation itself. It is a plain Kotlin value
   describing work the Android host is asked to perform (`LoadProduct(productId)`,
   `SubmitPayment(requestId, product)`). The `CheckoutViewModel` executes it in
   the `commandHandler` passed to `afsmHost(...)`: for `LoadProduct` it calls
   `productRepository.findProduct(command.productId)` and sends
   `ProductUnavailable` or `ProductLoaded(product)`; for `SubmitPayment` it
   reads `sessionRepository.currentSession()` and either sends
   `PaymentFailed("Login is required.")` or calls
   `paymentRepository.submitPayment(session, product)`, then sends
   `PaymentSucceeded(requestId, receipt)` or `PaymentFailed(requestId, message)`.
   The pure machine only produces the command on `onEnter`; the README says the
   same: the machine must not call repositories, `ViewModel` executes commands
   and dispatches results as new events. No separate `Effect` type exists.
2. Pay-click trace:
   - `CheckoutRoute` collects `viewModel.state`, maps `state.toRenderState()`;
     in `ProductReady`, `primaryAction = Pay`, so the button calls `onPayClick`
     = `viewModel::pay` -> `host.send(CheckoutEvent.PayClicked)`.
   - Machine in `ProductReady` handles `PayClicked` with the loaded-product
     condition: increments `nextPaymentRequestId`, clears error, transitions to
     `PaymentInProgress(requestId = data.nextPaymentRequestId)`.
   - Entering `PaymentInProgress` emits `CheckoutCommand.SubmitPayment(requestId
     = phase.requestId, product = requireNotNull(data.product))`; the host calls
     the `ViewModel` `commandHandler`.
   - The handler stores `CheckoutPendingPaymentRequestIdKey = requestId` in
     `SavedStateHandle`, calls `paymentRepository.submitPayment(session, product)`;
     on success it stores `CheckoutCompletedOrderIdKey = receipt.orderId`,
     removes the pending key, and `send`s `CheckoutEvent.PaymentSucceeded`; on
     failure it removes the pending key and `send`s `CheckoutEvent.PaymentFailed`.
   - Machine in `PaymentInProgress(requestId)` matches the result's requestId;
     on success it clears error and moves to `CheckoutPhase.Completed(orderId =
     event.receipt.orderId)`, the durable completion state.
   - `toRenderState()` maps `Completed` to `isComplete = true` and
     `orderId = currentPhase.orderId`; `CheckoutRoute`'s
     `LaunchedEffect(renderState.orderId) { if (renderState.isComplete)
     onPaymentComplete() }` invokes the route-level navigation callback, and
     `CheckoutScreen` renders "Payment complete" and "Order #…".
   - Result delivery is the host-provided `send` lambda in `commandHandler`;
     the repository is called from the `ViewModel`, not the machine.
3. `CheckoutScreen` constructs no `CheckoutEvent` and exposes no generic
   `onEvent(Event)`. It takes `state: CheckoutRenderState`, `onBack`, and two
   verb-shaped callbacks `onPayClick` / `onRetryClick` (wired by the route to
   `viewModel::pay` and `viewModel::retry`). `CheckoutViewModel` exposes
   `pay()`/`retry()` that call `host.send(PayClicked/RetryClicked)` internally.
   The screen is a stateless renderer of `CheckoutRenderState`.
4. `ViewModel` owns Android/lifecycle concerns: `afsmHost` construction and
   coroutine scope, `StateFlow` exposure, `SavedStateHandle` keys and
   restoration (`checkoutStateFromSavedState`), initial `ScreenEntered` trigger
   when restored phase is `Idle`, repository/session calls, catching repository
   result into `PaymentSucceeded`/`PaymentFailed` (including the local
   "Login is required." message), and the `toRenderState()` mapping lives with
   flow types (`CheckoutFlow.kt`). The plain Kotlin machine owns: phases and
   legal event handlers per phase, guards (`hasLoadedProduct`, request-id
   equality), data updates (`product`, `errorMessage`, `nextPaymentRequestId`),
   transitions (including `Completed(orderId)`), intended `ignore`/invalid
   outcomes, and which commands and payloads to request on phase entry
   (`LoadProduct`, `SubmitPayment`). Route owns rendering/navigation reaction.
5. Restoration (`checkoutStateFromSavedState`):
   - product id comes from saved `checkout.productId` or the navigation
     `productId`, then is saved back;
   - if `checkout.completedOrderId` exists, it removes the pending key and
     returns `phase = Completed(orderId = completedOrderId)`; `init` skips
     `ScreenEntered` because phase is not `Idle`; durable completion survives
     and the route sees `isComplete/orderId` and calls `onPaymentComplete()`;
   - otherwise, if `checkout.pendingPaymentRequestId` exists, it returns
     `PaymentStatusUnknown(requestId = pendingRequestId)` with
     `nextPaymentRequestId = pendingRequestId` and errorMessage
     `CheckoutPaymentStatusUnknownMessage`. No `onEnter` command exists for
     that phase, no `RetryClicked` handler exists, `toRenderState()` has
     `primaryAction = null`, so no automatic reload/submit/retry occurs; the
     user only sees the "Payment status is unknown. Check your orders before
     trying again." message.
   - Thus process restoration never automatically resubmits payment; pending
     key is written before repository call and removed on both success/failure.
6. README "Why Machine, Graph, and Tests Are All Needed": phase-local rules keep
   each rule near its phase, but a large machine is not a whole-flow overview.
   The generated `.mmd` answers complete topology including named conditions and
   entry commands; the machine answers exact data, guards, commands, ordering;
   tests prove payload details and graph-invisible `Handled`/`Ignored`/`Invalid`
   behavior. Because the graph is generated from the executable machine, drift
   is checked by the build rather than maintained by hand.
7. It feels like an ordinary Android `ViewModel` with a focused pure flow
   model, not a full app-wide MVI requirement. Evidence: `CheckoutScreen` is
   plain stateless Compose with `CheckoutRenderState` and two callbacks; no
   `Event`/`onEvent` in UI; `CheckoutRoute` uses ordinary `viewModel(factory)`,
   `collectAsStateWithLifecycle`, `LaunchedEffect(renderState.orderId)`;
   `CheckoutViewModel` extends `androidx.lifecycle.ViewModel`, exposes
   `StateFlow` and `pay()`/`retry()`, and calls repositories from its own
   handler; the machine is a plain Kotlin value. Afsm-specific parts are
   `afsmHost(...)`, `host.send(...)`, and `toRenderState()`. README explicitly
   says it does not require app-wide MVI and keeps ordinary `ViewModel +
   StateFlow` for simple screens.
8. Still ambiguous / would open before adopting:
   - `afsmHost`'s scope/dispatcher and `commandHandler` execution context:
     handler directly calls suspend repository functions, but these files do
     not show whether it runs on main, an IO dispatcher, or whether slow work
     is safe; need `afsm-viewmodel`/`afsm-runtime` docs/source and
     `AfsmConfig` scope facts (the snapshot README does not mention a command
     dispatcher option).
   - Event serialization/ordering/queue overflow when the repository sends
     results from the handler, and cancellation of commands on phase exit or
     `ViewModel` clear; not visible in these files.
   - How `PaymentStatusUnknown` is ever resolved and how
     `checkout.pendingPaymentRequestId` is cleared. There is no machine exit,
     no handler, no UI action, and no order-status check in these files; if
     SavedStateHandle persists, re-entering Checkout could stay permanently
     unknown. Need real order-status/backend resolution design and the
     walkthrough.
   - `paymentRepository.submitPayment(session, product)` is not passed the
     machine's `requestId`, so request-id correlation is local only; no remote
     idempotency key is visible. Need PaymentRepository/backend contract.
   - `product` is not persisted in SavedStateHandle: process death in
     `ProductReady`/`PaymentFailed` restores `Idle` and relies on re-fetching;
     is that desired? The reload happens on `ScreenEntered`; not all phase
     data restoration semantics are documented.
   - `session == null` sends `PaymentFailed("Login is required.")` and leaves
     the screen in retry state rather than navigating to login; unclear if
     intentional.
   - Snapshot vs implementation drift: the bundled README still says
     "internal beta", "Maven Local", "has not been publicly released", shows
     an `initial(...)` DSL form that differs from the machine's
     `afsmMachine(initialPhase = ...)`, and shows the old two-parameter handler
     (`{ command: DraftCommand, send -> ... }`) shape. A real adopter would need
     the current README/docs to know the actual release/API state.
   - Tests for restoration/route/ViewModel behavior and `toRenderState()` are
     not in this Stage 2 set; would open `docs/checkout-walkthrough.md`,
     ViewModel/route tests, and the public API docs.

### Ratings and Debrief (locked)

- Command without Effect clarity, 1-5: 5
- Graph/machine/tests purpose clarity, 1-5: 5
- Ordinary Android boundary fit, 1-5: 5
- Async work/result/restoration ownership clarity, 1-5: 4
- Willingness to try Afsm, 1-5: 4
- First hesitation: who owns the coroutine/dispatcher when the
  `commandHandler` directly calls suspend repositories and calls `send(...)`
  from callbacks; also whether `send` is safe from those callbacks. (Second,
  minor: the snapshot's two-parameter handler vs the current docs' receiver
  API.)
- Avoidable file hop: `PaymentStatusUnknown`'s render behavior forced a hop
  from machine/restoration to `CheckoutFlow.kt`'s `toRenderState()`; the
  README does not mention `PaymentStatusUnknown` at all, so its restoration
  contract had to be discovered from `CheckoutRestoration.kt` + tests + the
  mapping file. Also checking the README sample vs the actual handler shape
  revealed stale snapshot docs.
- Smallest first-use improvement: add a short "runtime ownership" paragraph
  (dispatcher/scope, handler suspend context, event serialization, command
  cancellation) and a restoration table showing `completedOrderId` ->
  `Completed`, `pendingPaymentRequestId` -> `PaymentStatusUnknown` (no auto
  retry, how it clears), plus regenerate the snapshot's README/API sample so it
  matches the current release and handler shape. Document that `requestId` is
  not passed to the remote payment call.

## Facilitator-Only Evaluation (to be scored separately)

- Correct Command ownership: yes — command is a value; ViewModel handler
  executes repository work.
- Correct result Event and durable completion: yes — payment result arrives as
  `PaymentSucceeded`/`PaymentFailed` Event; durable outcome is
  `Completed(orderId)`.
- Correct zero-Event screen boundary: yes — no `CheckoutEvent` construction or
  `onEvent`; screen receives state and callback lambdas; ViewModel exposes
  `pay()`/`retry()`.
- Correct state-driven route reaction: yes — `LaunchedEffect(renderState.orderId)`
  reacts to durable `Completed` state; machine does not navigate.
- Correct graph/machine/tests roles: yes.
- Critical misconception: none observed.
- Stage 2 gate: pass (AI review; human gate still open)
