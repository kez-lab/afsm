# Checkout 결제 화면 가이드 (Checkout Walkthrough)

Checkout은 가독성과 비동기 안전성을 보여주는 Afsm의 핵심 참조 예제입니다.

소스 코드 위치:
- `feature/checkout/CheckoutFlow.kt`
- `feature/checkout/CheckoutStateMachine.kt`
- `feature/checkout/CheckoutViewModel.kt`
- `feature/checkout/CheckoutRestoration.kt`
- `feature/checkout/CheckoutScreen.kt`
- `CheckoutStateMachineTest.kt`

---

## 1. 그래프 먼저 확인하기

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> ProductLoading: ScreenEntered
  ProductLoading --> ProductReady: ProductLoaded
  ProductLoading --> ProductUnavailable: ProductUnavailable
  ProductReady --> PaymentInProgress: PayClicked [product loaded]
  PaymentInProgress --> Completed: PaymentSucceeded [matching request]
  PaymentInProgress --> PaymentFailed: PaymentFailed [matching request]
  PaymentFailed --> PaymentInProgress: RetryClicked [product loaded]
```

생성된 `.mmd` 다이어그램을 통해 화면의 전체 위상(Topology)을 먼저 파악한 후, 머신 코드에서 세부 데이터 조작 규칙을 확인합니다.

---

## 2. 동적 초기 상태 (Dynamic Initial State)

화면 진입 시 전달받는 `productId` 및 `SavedStateHandle`의 복원 데이터에 따라 초기 상태가 결정되므로 `AfsmDefaultMachine`이 아닌 `AfsmMachine`을 사용합니다:

```kotlin
private val initialState = checkoutStateFromSavedState(
    savedStateHandle = savedStateHandle,
    navigationProductId = productId,
)

private val host = afsmHost(
    machine = checkoutStateMachine,
    initialState = initialState,
    commandHandler = ...,
)
```

---

## 3. 진입 커맨드 (Entry Commands)

`ProductLoading`에 진입하면 `LoadProduct`를, `PaymentInProgress(requestId)`에 진입하면 `SubmitPayment`를 발행합니다:

```kotlin
phase<CheckoutPhase.PaymentInProgress> {
    onEnter {
        // 전이 결과에 SubmitPayment Command 값을 기록하며,
        // 실제 결제 제출은 CheckoutViewModel의 commandHandler가 합니다.
        command("SubmitPayment") {
            CheckoutCommand.SubmitPayment(
                requestId = phase.requestId,
                product = requireNotNull(data.product),
            )
        }
    }
}
```

`command(...) { ... }` 블록은 `Command` 값을 기록할 뿐 결제 Repository를
호출하지 않습니다. `CheckoutViewModel`의 `commandHandler`가 명령을 실행하고
결과를 Event로 되돌려 보냅니다.

---

## 4. 늦게 도착한 비동기 결과(Stale Result) 방어

```kotlin
on<CheckoutEvent.PaymentSucceeded> {
    case(
        label = "matching request",
        condition = { phase.requestId == event.requestId },
    ) {
        transitionTo<CheckoutPhase.Completed> {
            CheckoutPhase.Completed(event.receipt.orderId)
        }
    }

    ignore(
        reason = "Stale payment success result.",
        condition = { phase.requestId != event.requestId },
    )
}
```

Phase 페이로드와 결과 이벤트가 동일한 상관관계 ID(`requestId`)를 공유하므로, 이전 요청의 늦은 응답이 새로운 결제 시도를 덮어쓰거나 오작동을 일으키지 않습니다.

---

## 5. 지속되는 완료 상태 (Durable Completion)

`CheckoutPhase.Completed(orderId)`가 결제 완료의 단일 진실 공급원입니다. Route 컴포저블은 이 상태를 감지하여 주문 완료 화면으로 이동합니다:

```kotlin
LaunchedEffect(renderState.orderId) {
    if (renderState.isComplete) onPaymentComplete()
}
```

프로세스가 재생성되어 복원되더라도 완료 상태는 그대로 유지됩니다.

---

## 6. 안전한 상태 복원 정책 (Restoration Policy)

- **주문 완료 상태** -> `Completed(orderId)` 복원 (새로운 커맨드 없음)
- **결제 요청 중 프로세스가 종료된 경우** -> `PaymentStatusUnknown(requestId)`로 복원 (자동 재결제 방지)
- **그 외 초기 상태** -> `Idle`에서 시작하여 `ScreenEntered` 이벤트 전달

결제는 중복 발생 시 심각한 문제를 초래하므로, 결과를 알 수 없는 경우 자동 재시도 대신 명시적인 상태 불확실 Phase로 복원합니다.

---

## 7. 결제 복구를 위한 백엔드 계약 (Backend Contract)

`PaymentStatusUnknown(requestId)`는 안전 정지 상태(Hold)이지 결제 상태 조회 기능이 아닙니다. 이 샘플은 머신에서 `requestId`를 증가·비교하고, `CheckoutViewModel`이 `PaymentRepository.submitPayment` 호출 직전에 대기 중인 request id를 저장하는 방식으로 결과를 로컬에서만 상관관계로 구분합니다. `requestId`를 Repository에 전달하지 않으며, Repository는 요청을 중복 제거하거나 원격 결제/주문 저장소를 조회하지 않습니다. 따라서 샘플이 증명하는 것은 늦은 결과를 로컬에서 거부하고 복원 후 자동 결제를 막는 동작이며, 원격 결제의 멱등성이나 결과를 알 수 없는 결제의 복구를 증명하는 것은 아닙니다. 샘플의 `PaymentStatusUnknown`에는 머신 핸들러나 출구가 없으므로, 애플리케이션 코드가 복구 경로를 추가하기 전까지 안전 정지 상태가 유지됩니다.

실제 결제 백엔드는 아래 계약을 직접 제공해야 합니다:

- 결제 요청마다 안정적인 요청 ID 또는 멱등성 키를 전달하고, 백엔드에서 재시도를 중복 제거합니다.
- 요청 ID 또는 주문 ID로 결제/주문 상태를 조회하는 API를 제공합니다.
- 새로운 결제를 허용하기 전에 그 조회로 `PaymentStatusUnknown(requestId)`를 해소하고, 확인된 결과를 명시적인 State/Event로 반영합니다.

Repository API를 바꾸거나 복구용 커맨드를 추가하는 일은 애플리케이션 코드의 책임이며, 샘플의 로컬 `requestId` 비교만으로 그 계약이 제공되지는 않습니다.
