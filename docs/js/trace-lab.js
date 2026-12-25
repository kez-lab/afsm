// Interactive FSM Engine: Hero Live Workbench, Before/After Bug Simulator, and 4-Machine Playground
(() => {
  const root = document.documentElement;
  const getLanguage = () => root.dataset.language || 'en';
  const tr = (en, ko) => (getLanguage() === 'ko' ? ko : en);

  /* ========================================================================
     1. Hero Live Interactive Workbench (Checkout Machine)
     ======================================================================== */
  const HERO_CHECKOUT_CODE = `val checkoutMachine = afsmMachine<Phase, Data, Event, Cmd> {
    initial(Phase.Idle, Data(productId = 42))

    phase(Phase.Idle) {
        on<Event.ScreenEntered> {
            transitionTo(Phase.ProductLoading)
        }
    }
    phase(Phase.ProductLoading) {
        onEnter { command("Load") { Cmd.LoadProduct(data.id) } }
        on<Event.ProductLoaded> {
            updateData { copy(product = event.item, error = null) }
            transitionTo(Phase.ProductReady)
        }
    }
    phase(Phase.ProductReady) {
        on<Event.PayClicked> {
            updateData { copy(reqId = reqId + 1, error = null) }
            transitionTo(Phase.PaymentInProgress)
        }
    }
    phase(Phase.PaymentInProgress) {
        onEnter { command("Pay") { Cmd.SubmitPayment(data.reqId) } }
        on<Event.PayClicked> { invalid("Already paying") }
        on<Event.PaymentSucceeded> {
            case("matching", { event.reqId == data.reqId }) {
                transitionTo(Phase.Completed)
            }
            ignore("stale", { event.reqId != data.reqId })
        }
        on<Event.PaymentFailed> {
            case("matching", { event.reqId == data.reqId }) {
                updateData { copy(error = event.message) }
                transitionTo(Phase.PaymentFailed)
            }
            ignore("stale", { event.reqId != data.reqId })
        }
    }
    phase(Phase.PaymentFailed) {
        on<Event.RetryClicked> {
            updateData { copy(reqId = reqId + 1, error = null) }
            transitionTo(Phase.PaymentInProgress)
        }
    }
    phase(Phase.Completed)
}`;

  const heroState = {
    phase: 'ProductReady',
    data: { productId: 42, product: 'Afsm Pro Mug', requestId: 1, error: null },
    lastEvent: 'ProductLoaded("Afsm Pro Mug")',
    lastDecision: 'Transitioned',
    lastEdgeId: 'ProductLoading->ProductReady',
    activeCommand: null,
    activeLines: [11, 12, 13],
    codeTone: 'active',
    visited: ['Idle', 'ProductLoading', 'ProductReady'],
    assertion: 'assertTransitionedTo(Phase.ProductReady)\nassertData { product == "Afsm Pro Mug" }',
    noteEn: 'Product loaded. Try triggering payment, then stress-test double-click or stale response.',
    noteKo: '상품이 준비되었습니다. 결제를 시작한 뒤 결제 연타나 오래된 응답 역전을 직접 눌러보세요.',
  };

  function heroDispatch(action) {
    const prevPhase = heroState.phase;
    if (action === 'reset') {
      Object.assign(heroState, {
        phase: 'Idle',
        data: { productId: 42, product: null, requestId: 0, error: null },
        lastEvent: 'init',
        lastDecision: 'Initial',
        lastEdgeId: null,
        activeCommand: null,
        activeLines: [2],
        codeTone: 'active',
        visited: ['Idle'],
        assertion: 'assertPhase(Phase.Idle)',
        noteEn: 'Reset to initial state. Press ScreenEntered to load the product.',
        noteKo: '초기 상태로 돌아왔습니다. ScreenEntered를 눌러 상품을 불러오세요.',
      });
      renderHeroWorkbench();
      return;
    }

    if (action === 'screen-entered') {
      if (prevPhase === 'Idle') {
        heroState.phase = 'ProductLoading';
        heroState.lastEvent = 'ScreenEntered';
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'Idle->ProductLoading';
        heroState.activeCommand = 'LoadProduct(id=42)';
        heroState.activeLines = [5, 6, 10];
        heroState.codeTone = 'active';
        heroState.visited.push('ProductLoading');
        heroState.assertion = 'assertTransitionedTo(Phase.ProductLoading)\nassertCommands(Command.LoadProduct(42))';
        heroState.noteEn = 'Entered ProductLoading. onEnter recorded LoadProduct for ViewModel commandHandler.';
        heroState.noteKo = 'ProductLoading으로 전이되었고 onEnter가 LoadProduct 커맨드를 기록했습니다.';
      } else {
        heroState.lastEvent = 'ScreenEntered';
        heroState.lastDecision = 'Ignored';
        heroState.lastEdgeId = null;
        heroState.activeLines = [4, 5];
        heroState.codeTone = 'warn';
        heroState.assertion = 'assertDecision(AfsmDecision.Ignored)';
        heroState.noteEn = `Ignored in ${prevPhase}: ScreenEntered is only handled in Idle.`;
        heroState.noteKo = `${prevPhase} 단계에서는 ScreenEntered를 무시합니다 (Idle에서만 처리).`;
      }
    } else if (action === 'product-unavailable') {
      if (prevPhase === 'ProductLoading') {
        heroState.phase = 'ProductUnavailable';
        heroState.data.error = 'Out of stock';
        heroState.lastEvent = 'ProductUnavailable';
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'ProductLoading->ProductUnavailable';
        heroState.activeCommand = null;
        heroState.activeLines = [10, 11];
        heroState.codeTone = 'warn';
        heroState.visited.push('ProductUnavailable');
        heroState.assertion = 'assertTransitionedTo(Phase.ProductUnavailable)';
        heroState.noteEn = 'Product unavailable. Flow terminated cleanly without payment UI.';
        heroState.noteKo = '품절 상태(ProductUnavailable)로 전이되어 결제 진입을 원천 차단했습니다.';
      } else {
        heroState.lastEvent = 'ProductUnavailable';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [10];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = 'ProductUnavailable is only valid while ProductLoading.';
        heroState.noteKo = 'ProductUnavailable은 ProductLoading 단계에서만 유효합니다.';
      }
    } else if (action === 'product-loaded') {
      if (prevPhase === 'ProductLoading') {
        heroState.phase = 'ProductReady';
        heroState.data.product = 'Afsm Pro Mug';
        heroState.data.error = null;
        heroState.lastEvent = 'ProductLoaded("Afsm Pro Mug")';
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'ProductLoading->ProductReady';
        heroState.activeCommand = null;
        heroState.activeLines = [11, 12, 13];
        heroState.codeTone = 'active';
        heroState.visited.push('ProductReady');
        heroState.assertion = 'assertTransitionedTo(Phase.ProductReady)\nassertNoCommands()';
        heroState.noteEn = 'Product loaded cleanly. Ready for PayClicked.';
        heroState.noteKo = '상품 정보가 로드되어 결제 가능한 ProductReady 상태가 되었습니다.';
      } else {
        heroState.lastEvent = 'ProductLoaded(...)';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [9];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = `Rejected in ${prevPhase}: ProductLoaded is only accepted while ProductLoading.`;
        heroState.noteKo = `${prevPhase} 단계에서는 ProductLoaded가 거부됩니다 (ProductLoading에서만 허용).`;
      }
    } else if (action === 'pay-clicked') {
      if (prevPhase === 'ProductReady') {
        heroState.data.requestId += 1;
        heroState.data.error = null;
        heroState.phase = 'PaymentInProgress';
        heroState.lastEvent = 'PayClicked';
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'ProductReady->PaymentInProgress';
        heroState.activeCommand = `SubmitPayment(req=#${heroState.data.requestId})`;
        heroState.activeLines = [17, 18, 19, 23];
        heroState.codeTone = 'active';
        heroState.visited.push('PaymentInProgress');
        heroState.assertion = `assertTransitionedTo(Phase.PaymentInProgress)\nassertCommands(Command.SubmitPayment(${heroState.data.requestId}))`;
        heroState.noteEn = `Payment #${heroState.data.requestId} started. Now click PayClicked again or send a stale response!`;
        heroState.noteKo = `결제 #${heroState.data.requestId} 시작! 이제 결제 연타나 오래된 응답(Stale) 버튼을 눌러 방어 동작을 확인해보세요.`;
      } else if (prevPhase === 'PaymentInProgress') {
        heroState.lastEvent = 'PayClicked (Double-click!)';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [24];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)\nassertNoCommands() // Duplicate charge blocked';
        heroState.noteEn = 'Double-click blocked! Host records InvalidTransition diagnostic and emits zero commands.';
        heroState.noteKo = '결제 연타 차단! InvalidTransition 진단을 기록하고 중복 SubmitPayment 커맨드를 내지 않습니다.';
      } else {
        heroState.lastEvent = 'PayClicked';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [15];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = `Cannot pay while in ${prevPhase}. Transition to ProductReady first.`;
        heroState.noteKo = `${prevPhase} 상태에서는 결제할 수 없습니다. ProductReady 상태에서만 가능합니다.`;
      }
    } else if (action === 'stale-failed') {
      const staleId = Math.max(0, heroState.data.requestId - 1);
      if (prevPhase === 'PaymentInProgress') {
        heroState.lastEvent = `PaymentFailed(req=#${staleId}, stale)`;
        heroState.lastDecision = 'Ignored';
        heroState.lastEdgeId = null;
        heroState.activeLines = [36];
        heroState.codeTone = 'warn';
        heroState.assertion = `assertDecision(AfsmDecision.Ignored)\nassertPhase(Phase.PaymentInProgress)`;
        heroState.noteEn = `Stale response #${staleId} != active #${heroState.data.requestId} safely ignored. Active payment stays intact.`;
        heroState.noteKo = `오래된 응답(#${staleId})이 현재 요청(#${heroState.data.requestId})과 달라 안전하게 Ignored 처리되었습니다.`;
      } else {
        heroState.lastEvent = `PaymentFailed(req=#${staleId})`;
        heroState.lastDecision = 'Ignored';
        heroState.lastEdgeId = null;
        heroState.activeLines = [36];
        heroState.codeTone = 'warn';
        heroState.assertion = 'assertDecision(AfsmDecision.Ignored)';
        heroState.noteEn = `No active payment in ${prevPhase}; late callback ignored without corrupting state.`;
        heroState.noteKo = `${prevPhase} 단계에서 뒤늦게 도착한 결제 실패 응답을 안전하게 무시했습니다.`;
      }
    } else if (action === 'pay-succeeded') {
      if (prevPhase === 'PaymentInProgress') {
        heroState.phase = 'Completed';
        heroState.data.error = null;
        heroState.lastEvent = `PaymentSucceeded(req=#${heroState.data.requestId})`;
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'PaymentInProgress->Completed';
        heroState.activeCommand = null;
        heroState.activeLines = [26, 27];
        heroState.codeTone = 'active';
        heroState.visited.push('Completed');
        heroState.assertion = 'assertTransitionedTo(Phase.Completed)\nassertNoCommands()';
        heroState.noteEn = 'Matching request succeeded. Durable Completed phase reached.';
        heroState.noteKo = '요청 ID가 일치해 Completed 단계에 도달했습니다. 화면 회전·복원에도 안전합니다.';
      } else {
        heroState.lastEvent = 'PaymentSucceeded';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [23];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = 'Start payment first (PayClicked) to test PaymentSucceeded.';
        heroState.noteKo = '먼저 PayClicked로 결제를 시작해야 PaymentSucceeded를 처리할 수 있습니다.';
      }
    } else if (action === 'pay-failed') {
      if (prevPhase === 'PaymentInProgress') {
        heroState.phase = 'PaymentFailed';
        heroState.data.error = 'Card declined';
        heroState.lastEvent = `PaymentFailed(req=#${heroState.data.requestId})`;
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'PaymentInProgress->PaymentFailed';
        heroState.activeCommand = null;
        heroState.activeLines = [32, 33, 34];
        heroState.codeTone = 'warn';
        heroState.visited.push('PaymentFailed');
        heroState.assertion = 'assertTransitionedTo(Phase.PaymentFailed)\nassertData { error == "Card declined" }';
        heroState.noteEn = 'Payment failed cleanly. Click RetryClicked to increment requestId and retry.';
        heroState.noteKo = '결제 실패 상태로 전이되었습니다. RetryClicked를 누르면 새 requestId로 재시도합니다.';
      } else {
        heroState.lastEvent = 'PaymentFailed';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [29];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = 'Start payment first (PayClicked) before failing it.';
        heroState.noteKo = '먼저 결제를 시작한 상태에서 실패 이벤트를 보낼 수 있습니다.';
      }
    } else if (action === 'retry-clicked') {
      if (prevPhase === 'PaymentFailed') {
        heroState.data.requestId += 1;
        heroState.data.error = null;
        heroState.phase = 'PaymentInProgress';
        heroState.lastEvent = 'RetryClicked';
        heroState.lastDecision = 'Transitioned';
        heroState.lastEdgeId = 'PaymentFailed->PaymentInProgress';
        heroState.activeCommand = `SubmitPayment(req=#${heroState.data.requestId})`;
        heroState.activeLines = [40, 41, 42, 23];
        heroState.codeTone = 'active';
        heroState.visited.push('PaymentInProgress');
        heroState.assertion = `assertTransitionedTo(Phase.PaymentInProgress)\nassertData { requestId == ${heroState.data.requestId} }`;
        heroState.noteEn = `Retrying as request #${heroState.data.requestId}. Older responses (#${heroState.data.requestId - 1}) will now be ignored!`;
        heroState.noteKo = `요청 #${heroState.data.requestId}로 재시도 중! 이제 이전 요청(#${heroState.data.requestId - 1})의 늦은 응답은 자동 무시됩니다.`;
      } else {
        heroState.lastEvent = 'RetryClicked';
        heroState.lastDecision = 'Invalid';
        heroState.lastEdgeId = null;
        heroState.activeLines = [38];
        heroState.codeTone = 'danger';
        heroState.assertion = 'assertDecision(AfsmDecision.Invalid)';
        heroState.noteEn = 'RetryClicked is only valid in PaymentFailed.';
        heroState.noteKo = 'RetryClicked는 PaymentFailed 단계에서만 유효합니다.';
      }
    }

    renderHeroWorkbench();
  }

  function renderHeroWorkbench() {
    const codeHost = document.querySelector('#hero-code-lines');
    const svgHost = document.querySelector('#hero-svg-stage');
    const phaseEl = document.querySelector('#hero-status-phase');
    const decEl = document.querySelector('#hero-status-decision');
    const toastEl = document.querySelector('#hero-toast-pill');
    const statePre = document.querySelector('#hero-state-json');
    const assertPre = document.querySelector('#hero-test-assert');

    if (codeHost && window.afsmHighlight) {
      codeHost.innerHTML = window.afsmHighlight.renderCodeLines(
        HERO_CHECKOUT_CODE,
        'kotlin',
        heroState.activeLines,
        heroState.codeTone,
      );
    }
    if (svgHost && window.afsmSvg) {
      window.afsmSvg.renderTopology(svgHost, 'checkout', {
        uid: 'hero',
        phase: heroState.phase,
        lastEdgeId: heroState.lastEdgeId,
        lastDecision: heroState.lastDecision,
        visited: heroState.visited,
        onEvent: heroDispatch,
      });
    }
    if (phaseEl) phaseEl.textContent = heroState.phase;
    if (decEl) {
      decEl.textContent = heroState.lastDecision;
      decEl.dataset.decision = heroState.lastDecision;
    }
    if (toastEl) {
      toastEl.textContent = `${heroState.lastDecision} · ${tr(heroState.noteEn, heroState.noteKo)}`;
      toastEl.dataset.tone = heroState.lastDecision;
    }
    if (statePre) {
      statePre.textContent = JSON.stringify(
        { phase: heroState.phase, data: heroState.data, command: heroState.activeCommand },
        null,
        2,
      );
    }
    if (assertPre) {
      assertPre.textContent = heroState.assertion;
    }
  }

  /* ========================================================================
     2. Before / After Bug Simulator (Plain ViewModel vs Afsm)
     ======================================================================== */
  const COMPARE_SCENARIOS = {
    'double-click': {
      badTitle: { en: 'Plain ViewModel (Boolean flags)', ko: '일반 ViewModel (불리언 플래그)' },
      goodTitle: { en: 'Afsm (Explicit Phase Contract)', ko: 'Afsm (명시적 Phase 계약)' },
      badCode: `// Scattered flags — easy to miss a guard on one path
fun onPayClick() {
    viewModelScope.launch {
        _ui.update { it.copy(isPaying = true) } // no check!
        val res = payRepo.charge(orderId)       // runs twice!
        _ui.update {
            it.copy(isPaying = false, done = res.isSuccess)
        }
    }
}`,
      badLines: [4, 5],
      goodCode: `phase(Phase.PaymentInProgress) {
    onEnter {
        command("SubmitPayment") {
            Command.SubmitPayment(data.requestId)
        }
    }
    on<Event.PayClicked> {
        invalid("Already paying") // zero commands emitted
    }
}`,
      goodLines: [7, 8],
      badOutcome: {
        en: 'Two coroutines race concurrently. Second tap fires a duplicate charge before the button disables or recomposes.',
        ko: '버튼 비활성화·리컴포지션 직전 두 번째 탭이 들어오면 코루틴 두 개가 동시에 결제를 호출합니다.',
      },
      goodOutcome: {
        en: 'AfsmHost serializes events FIFO. The second PayClicked hits PaymentInProgress, records InvalidTransition, and never schedules a second command.',
        ko: 'AfsmHost가 이벤트를 FIFO로 직렬화합니다. 두 번째 PayClicked는 PaymentInProgress에서 차단되어 중복 커맨드가 생성되지 않습니다.',
      },
    },
    'stale-response': {
      badTitle: { en: 'Plain ViewModel (Late callback overwrites)', ko: '일반 ViewModel (지연 응답 덮어쓰기)' },
      goodTitle: { en: 'Afsm (Guarded requestId matching)', ko: 'Afsm (requestId 가드 매칭)' },
      badCode: `fun retryPayment() {
    viewModelScope.launch {
        val res = payRepo.charge(orderId)
        // Attempt #1 fails AFTER Attempt #2 started!
        if (res.isFailure) {
            _ui.update {
                it.copy(isPaying = false, error = "Timeout")
            }
        }
    }
}`,
      badLines: [5, 6, 7],
      goodCode: `on<Event.PaymentFailed> {
    case("matching", { event.reqId == data.reqId }) {
        updateData { copy(error = event.message) }
        transitionTo(Phase.PaymentFailed)
    }
    ignore("stale", { event.reqId != data.reqId })
}`,
      goodLines: [6],
      badOutcome: {
        en: 'Timed-out Attempt #1 arrives late and flips isPaying = false while Attempt #2 is actually succeeding on the server.',
        ko: '타임아웃된 1차 요청이 뒤늦게 도착해, 서버에서 진행 중인 2차 결제의 UI를 실패 화면으로 덮어씁니다.',
      },
      goodOutcome: {
        en: 'Stale response fails the requestId guard, resolves as AfsmDecision.Ignored, and leaves the active payment untouched.',
        ko: '오래된 응답은 requestId 가드에 걸려 AfsmDecision.Ignored로 처리되며 현재 진행 중인 결제를 건드리지 않습니다.',
      },
    },
    'phase-cancel': {
      badTitle: { en: 'Plain ViewModel (Manual Job? bookkeeping)', ko: '일반 ViewModel (수동 Job? 관리)' },
      goodTitle: { en: 'Afsm (Phase-owned invoke cancellation)', ko: 'Afsm (Phase 소유 invoke 자동 취소)' },
      badCode: `private var uploadJob: Job? = null

fun cancelUpload() {
    // Forgot uploadJob?.cancel() on one nav branch!
    _ui.update { it.copy(step = Step.Editing) }
}
// Background upload stays alive & mutates Editing state.`,
      badLines: [4, 7],
      goodCode: `phase(Phase.ImageUploadInProgress) {
    onEnter {
        invoke(UploadKey, "StartUpload") {
            Command.Upload(data.draft)
        }
    }
    on<Event.CancelUpload> {
        transitionTo(Phase.EditingDraft)
    } // Leaving phase automatically cancels UploadKey!
}`,
      goodLines: [3, 9],
      badOutcome: {
        en: 'Forgetting job?.cancel() on any exit path leaks background work and causes ghost transitions after the user leaves.',
        ko: '이탈 분기 중 한 곳이라도 job?.cancel()을 빠뜨리면 백그라운드 업로드가 계속 살아 뒤늦게 상태를 오염시킵니다.',
      },
      goodOutcome: {
        en: 'invoke(key) binds coroutine lifetime to the phase itself. Any transition out of ImageUploadInProgress cancels it automatically.',
        ko: 'invoke(key)가 비동기 작업 수명을 Phase에 묶습니다. 어떤 경로로든 Phase를 벗어나면 런타임이 자동으로 취소합니다.',
      },
    },
  };

  let activeCompareKey = 'double-click';

  function renderCompareScenario(key) {
    activeCompareKey = COMPARE_SCENARIOS[key] ? key : 'double-click';
    const sc = COMPARE_SCENARIOS[activeCompareKey];
    const badTitle = document.querySelector('#compare-bad-title');
    const goodTitle = document.querySelector('#compare-good-title');
    const badCode = document.querySelector('#compare-bad-code');
    const goodCode = document.querySelector('#compare-good-code');
    const badOut = document.querySelector('#compare-bad-outcome');
    const goodOut = document.querySelector('#compare-good-outcome');

    document.querySelectorAll('[data-compare-tab]').forEach((btn) => {
      const selected = btn.dataset.compareTab === activeCompareKey;
      btn.setAttribute('aria-selected', String(selected));
    });

    if (badTitle) badTitle.textContent = sc.badTitle[getLanguage()];
    if (goodTitle) goodTitle.textContent = sc.goodTitle[getLanguage()];
    if (badCode && window.afsmHighlight) {
      badCode.innerHTML = window.afsmHighlight.renderCodeLines(sc.badCode, 'kotlin', sc.badLines, 'danger');
    }
    if (goodCode && window.afsmHighlight) {
      goodCode.innerHTML = window.afsmHighlight.renderCodeLines(sc.goodCode, 'kotlin', sc.goodLines, 'active');
    }
    if (badOut) {
      badOut.innerHTML = `<strong>${tr('Failure Mode', '발생하는 버그')}</strong>${sc.badOutcome[getLanguage()]}`;
    }
    if (goodOut) {
      goodOut.innerHTML = `<strong>${tr('Afsm Guarantee', 'Afsm 보장 동작')}</strong>${sc.goodOutcome[getLanguage()]}`;
    }
  }

  /* ========================================================================
     3. 4-Machine Interactive Playground (Preserves window.afsmTraceLab API)
     ======================================================================== */
  const exampleButtons = document.querySelectorAll('[data-open-example]');
  const exampleLab = document.querySelector('#example-lab');
  const traceTitle = document.querySelector('#trace-title');
  const traceSummary = document.querySelector('#trace-summary');
  const traceGuideLink = document.querySelector('#trace-guide-link');
  const traceForm = document.querySelector('#trace-form');
  const tracePhase = document.querySelector('#trace-phase');
  const traceData = document.querySelector('#trace-data');
  const traceList = document.querySelector('#trace-list');
  const traceProgress = document.querySelector('#trace-progress');
  const traceResetButton = document.querySelector('#trace-reset');
  const labSvgStage = document.querySelector('#lab-svg-stage');
  const labMmdCode = document.querySelector('#lab-mmd-code');

  let activeExampleKey = 'draft';
  let activeTraceState = null;
  let traceSequence = 0;
  let lastLabEdgeId = null;
  let lastLabDecision = null;
  let visitedLabPhases = new Set();

  const TRACE_EXAMPLES = {
    draft: {
      title: 'Draft',
      guideKey: 'getting-started',
      summary: {
        en: 'Edit a title, save it, and return the repository outcome as an Event.',
        ko: '제목을 입력하고 저장한 뒤 repository 결과를 Event로 다시 전달합니다.',
      },
      mmd: `stateDiagram-v2
  [*] --> Editing
  Editing --> Saving: SaveClicked [valid title]
  Editing --> Editing: SaveClicked [missing title]
  Saving --> Saved: DraftSaveCompleted
  Saving --> Editing: DraftSaveFailed`,
      initial: { phase: 'Editing', data: { title: '', errorMessage: null } },
    },
    auth: {
      title: 'Auth',
      guideKey: 'auth-walkthrough',
      summary: {
        en: 'Switch Login/Register mode, edit credentials, submit, and resolve auth.',
        ko: 'Login/Register 모드를 전환하고 폼을 제출한 뒤 인증 결과를 선택합니다.',
      },
      mmd: `stateDiagram-v2
  [*] --> Editing
  Editing --> Submitting: SubmitClicked [login form] / Login
  Editing --> Submitting: SubmitClicked [register form] / Register
  Editing --> Editing: SubmitClicked [invalid form]
  Submitting --> Authenticated: AuthSucceeded
  Submitting --> Editing: AuthFailed`,
      initial: {
        phase: 'Editing',
        data: { mode: 'Login', form: { name: '', email: '', password: '' }, errorMessage: null },
      },
    },
    checkout: {
      title: 'Checkout',
      guideKey: 'checkout-walkthrough',
      summary: {
        en: 'Enter screen, load product, pay, retry, and test matching vs stale results.',
        ko: '화면 진입, 상품 로딩, 결제, 재시도, 일치하거나 오래된 응답을 직접 시뮬레이션합니다.',
      },
      mmd: `stateDiagram-v2
  [*] --> Idle
  Idle --> ProductLoading: ScreenEntered
  ProductLoading --> ProductReady: ProductLoaded
  ProductLoading --> ProductUnavailable: ProductUnavailable
  ProductReady --> PaymentInProgress: PayClicked [product loaded]
  PaymentInProgress --> Completed: PaymentSucceeded [matching request]
  PaymentInProgress --> PaymentFailed: PaymentFailed [matching request]
  PaymentFailed --> PaymentInProgress: RetryClicked [product loaded]`,
      initial: {
        phase: 'Idle',
        data: { productId: 42, product: null, nextPaymentRequestId: 0, errorMessage: null },
      },
    },
    'product-editor': {
      title: 'ProductEditor',
      guideKey: 'product-editor-walkthrough',
      summary: {
        en: 'Edit nested draft fields and test save, cancellable upload, review, and publish.',
        ko: '중첩 draft 필드를 편집하고 저장, 취소 가능한 업로드, 심사, 게시 흐름을 진행합니다.',
      },
      mmd: `stateDiagram-v2
  [*] --> EditingDraft
  EditingDraft --> SavingDraft: SaveDraftClicked
  EditingDraft --> ImageUploadInProgress: SubmitClicked [valid draft]
  SavingDraft --> DraftSaved: DraftSaveCompleted
  ImageUploadInProgress --> EditingDraft: CancelUploadClicked (cancels upload)
  ImageUploadInProgress --> ReviewSubmissionInProgress: ImageUploadSucceeded
  ReviewSubmissionInProgress --> Approved: ReviewApproved
  ReviewSubmissionInProgress --> Rejected: ReviewRejected
  Approved --> PublishInProgress: PublishClicked
  PublishInProgress --> Published: PublishSucceeded`,
      initial: {
        phase: 'EditingDraft',
        data: {
          draft: { form: { title: '', description: '', priceText: '' }, reviewAttempt: 0 },
          errorMessage: null,
        },
      },
    },
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function recordTrace(entry) {
    traceSequence += 1;
    lastLabDecision = entry.decision;
    if (entry.fromPhase !== entry.toPhase) {
      lastLabEdgeId = `${entry.fromPhase}->${entry.toPhase}`;
      visitedLabPhases.add(entry.toPhase);
    } else {
      lastLabEdgeId = null;
    }

    if (traceProgress) {
      traceProgress.textContent = tr(`${traceSequence} events`, `${traceSequence}건 기록`);
    }

    if (traceList && typeof document.createElement === 'function') {
      const li = document.createElement('li');
      li.className = 'trace-entry';
      const cmdHtml = entry.command ? `<div class="trace-entry-cmd">command: ${entry.command}</div>` : '';
      const noteHtml = entry.note ? `<div class="trace-entry-note">${entry.note}</div>` : '';
      li.innerHTML = `
        <span class="trace-seq">#${String(traceSequence).padStart(2, '0')}</span>
        <div class="trace-entry-main">
          <div class="trace-entry-flow">${entry.event}  (${entry.fromPhase} → ${entry.toPhase})</div>
          ${cmdHtml}
          ${noteHtml}
        </div>
        <span class="trace-badge" data-decision="${entry.decision}">${entry.decision}</span>
      `;
      if (typeof traceList.prepend === 'function') {
        traceList.prepend(li);
      } else if (typeof traceList.append === 'function') {
        traceList.append(li);
      }
    }
  }

  function dispatchLabEvent(eventType, payload = {}) {
    const s = activeTraceState;
    const fromPhase = s.phase;
    let toPhase = fromPhase;
    let decision = 'Handled';
    let command = null;
    let note = '';

    if (activeExampleKey === 'draft') {
      if (eventType === 'TitleChanged') {
        if (fromPhase === 'Editing') {
          s.data.title = payload.value ?? '';
          s.data.errorMessage = null;
          note = tr('Updated title in Data.', 'Data의 title을 갱신했습니다.');
        } else {
          decision = 'Invalid';
          note = tr('Cannot edit title outside Editing.', 'Editing 단계에서만 제목을 수정할 수 있습니다.');
        }
      } else if (eventType === 'SaveClicked') {
        if (fromPhase === 'Editing') {
          if (s.data.title.trim()) {
            toPhase = 'Saving';
            decision = 'Transitioned';
            command = `SaveDraft(title="${s.data.title.trim()}")`;
            note = tr('Title valid. onEnter emitted SaveDraft.', '제목이 유효해 Saving으로 전이하고 SaveDraft를 발행했습니다.');
          } else {
            s.data.errorMessage = tr('Title is required.', '제목을 입력하세요.');
            note = tr('Guard [missing title] matched. Stayed in Editing.', '[missing title] 분기 매칭: Editing을 유지합니다.');
          }
        } else {
          decision = 'Invalid';
          note = tr('SaveClicked is only accepted in Editing.', 'SaveClicked는 Editing 단계에서만 허용됩니다.');
        }
      } else if (eventType === 'DraftSaveCompleted' && fromPhase === 'Saving') {
        toPhase = 'Saved';
        decision = 'Transitioned';
        note = tr('Saved cleanly.', '저장이 완료되었습니다.');
      } else if (eventType === 'DraftSaveFailed' && fromPhase === 'Saving') {
        toPhase = 'Editing';
        decision = 'Transitioned';
        s.data.errorMessage = tr('Network timeout', '네트워크 시간 초과');
        note = tr('Returned to Editing with errorMessage.', '오류 메시지와 함께 Editing으로 복귀했습니다.');
      } else {
        decision = 'Invalid';
        note = tr(`Event ${eventType} rejected in ${fromPhase}.`, `${fromPhase} 단계에서 ${eventType}가 거부되었습니다.`);
      }
    } else if (activeExampleKey === 'auth') {
      if (eventType === 'ModeChanged' && fromPhase === 'Editing') {
        s.data.mode = payload.mode;
        s.data.errorMessage = null;
        note = tr(`Switched mode to ${payload.mode}.`, `모드를 ${payload.mode}로 전환했습니다.`);
      } else if (eventType === 'FieldChanged' && fromPhase === 'Editing') {
        s.data.form[payload.field] = payload.value;
        s.data.errorMessage = null;
        note = tr(`Updated ${payload.field}.`, `${payload.field} 입력값을 갱신했습니다.`);
      } else if (eventType === 'SubmitClicked' && fromPhase === 'Editing') {
        const f = s.data.form;
        const okEmail = f.email.includes('@');
        const okPass = f.password.length >= 4;
        const okName = s.data.mode === 'Login' || f.name.trim().length > 0;
        if (okEmail && okPass && okName) {
          toPhase = 'Submitting';
          decision = 'Transitioned';
          command = s.data.mode === 'Login' ? `Login(email="${f.email}")` : `Register(name="${f.name}")`;
          note = tr('Form valid. Submitting credentials.', '폼 검증 통과. 인증 커맨드를 기록했습니다.');
        } else {
          s.data.errorMessage = tr('Enter valid email and 4+ char password.', '유효한 이메일과 4자 이상 비밀번호를 입력하세요.');
          note = tr('Guard [invalid form] kept Editing.', '[invalid form] 가드에 걸려 Editing을 유지합니다.');
        }
      } else if (eventType === 'AuthSucceeded' && fromPhase === 'Submitting') {
        toPhase = 'Authenticated';
        decision = 'Transitioned';
        note = tr('Durable Authenticated state reached.', '지속되는 Authenticated 상태에 도달했습니다.');
      } else if (eventType === 'AuthFailed' && fromPhase === 'Submitting') {
        toPhase = 'Editing';
        decision = 'Transitioned';
        s.data.errorMessage = tr('Invalid credentials', '인증 정보가 올바르지 않습니다.');
        note = tr('Returned to Editing so user can correct input.', '입력을 수정할 수 있도록 Editing으로 돌아왔습니다.');
      } else {
        decision = 'Invalid';
        note = tr(`${eventType} is not valid in ${fromPhase}.`, `${fromPhase} 단계에서는 ${eventType}가 유효하지 않습니다.`);
      }
    } else if (activeExampleKey === 'checkout') {
      if (eventType === 'ScreenEntered' && fromPhase === 'Idle') {
        toPhase = 'ProductLoading';
        decision = 'Transitioned';
        command = `LoadProduct(id=${s.data.productId})`;
        note = tr('Started loading product.', '상품 로딩 커맨드를 발행했습니다.');
      } else if (eventType === 'ProductLoaded' && fromPhase === 'ProductLoading') {
        toPhase = 'ProductReady';
        decision = 'Transitioned';
        s.data.product = { id: 42, title: 'Afsm Mug', price: '$24' };
        note = tr('Product ready for payment.', '상품이 준비되어 결제 가능합니다.');
      } else if (eventType === 'ProductUnavailable' && fromPhase === 'ProductLoading') {
        toPhase = 'ProductUnavailable';
        decision = 'Transitioned';
        s.data.errorMessage = tr('Out of stock', '품절된 상품입니다.');
      } else if (eventType === 'PayClicked' && fromPhase === 'ProductReady') {
        toPhase = 'PaymentInProgress';
        decision = 'Transitioned';
        s.data.nextPaymentRequestId += 1;
        s.data.errorMessage = null;
        command = `SubmitPayment(requestId=${s.data.nextPaymentRequestId})`;
      } else if (eventType === 'PayClicked' && fromPhase === 'PaymentInProgress') {
        decision = 'Invalid';
        note = tr('Duplicate tap rejected while PaymentInProgress.', '결제 진행 중 중복 클릭을 차단했습니다.');
      } else if (eventType === 'PaymentSucceeded' && fromPhase === 'PaymentInProgress') {
        if (payload.stale) {
          decision = 'Ignored';
          note = tr('Stale requestId ignored safely.', '일치하지 않는 오래된 requestId 응답을 무시했습니다.');
        } else {
          toPhase = 'Completed';
          decision = 'Transitioned';
          note = tr('Matching payment succeeded.', '일치하는 요청이 결제 완료되었습니다.');
        }
      } else if (eventType === 'PaymentFailed' && fromPhase === 'PaymentInProgress') {
        if (payload.stale) {
          decision = 'Ignored';
          note = tr('Stale failure ignored; active attempt unaffected.', '오래된 실패 응답을 무시해 현재 결제를 보호했습니다.');
        } else {
          toPhase = 'PaymentFailed';
          decision = 'Transitioned';
          s.data.errorMessage = tr('Payment declined', '결제가 거절되었습니다.');
        }
      } else if (eventType === 'RetryClicked' && fromPhase === 'PaymentFailed') {
        toPhase = 'PaymentInProgress';
        decision = 'Transitioned';
        s.data.nextPaymentRequestId += 1;
        s.data.errorMessage = null;
        command = `SubmitPayment(requestId=${s.data.nextPaymentRequestId})`;
      } else {
        decision = 'Invalid';
        note = tr(`${eventType} rejected in ${fromPhase}.`, `${fromPhase} 단계에서 ${eventType}가 거부되었습니다.`);
      }
    } else if (activeExampleKey === 'product-editor') {
      const form = s.data.draft.form;
      if (eventType === 'FieldChanged' && (fromPhase === 'EditingDraft' || fromPhase === 'DraftSaved')) {
        form[payload.field] = payload.value;
        s.data.errorMessage = null;
        if (fromPhase === 'DraftSaved') {
          toPhase = 'EditingDraft';
          decision = 'Transitioned';
        }
      } else if (eventType === 'SaveDraftClicked' && fromPhase === 'EditingDraft') {
        toPhase = 'SavingDraft';
        decision = 'Transitioned';
        command = 'SaveDraft';
      } else if (eventType === 'DraftSaveCompleted' && fromPhase === 'SavingDraft') {
        toPhase = 'DraftSaved';
        decision = 'Transitioned';
      } else if ((eventType === 'SubmitClicked' || eventType === 'ResubmitClicked') &&
        (fromPhase === 'EditingDraft' || fromPhase === 'DraftSaved' || fromPhase === 'Rejected')) {
        if (form.title.trim() && form.priceText.trim()) {
          toPhase = 'ImageUploadInProgress';
          decision = 'Transitioned';
          command = 'invoke(key="image-upload") StartImageUpload';
        } else {
          s.data.errorMessage = tr('Title and price are required.', '상품명과 가격을 입력하세요.');
        }
      } else if (eventType === 'CancelUploadClicked' && fromPhase === 'ImageUploadInProgress') {
        toPhase = 'EditingDraft';
        decision = 'Transitioned';
        command = 'cancel(key="image-upload")';
        note = tr('Phase exit automatically cancelled in-flight upload.', 'Phase 이탈로 진행 중이던 업로드가 자동 취소되었습니다.');
      } else if (eventType === 'ImageUploadSucceeded' && fromPhase === 'ImageUploadInProgress') {
        toPhase = 'ReviewSubmissionInProgress';
        decision = 'Transitioned';
        s.data.draft.reviewAttempt += 1;
        command = `StartReviewSubmission(attempt=${s.data.draft.reviewAttempt})`;
      } else if (eventType === 'ReviewApproved' && fromPhase === 'ReviewSubmissionInProgress') {
        toPhase = 'Approved';
        decision = 'Transitioned';
      } else if (eventType === 'ReviewRejected' && fromPhase === 'ReviewSubmissionInProgress') {
        toPhase = 'Rejected';
        decision = 'Transitioned';
        s.data.errorMessage = tr('Needs clearer description', '설명을 보완해 다시 제출하세요.');
      } else if (eventType === 'PublishClicked' && fromPhase === 'Approved') {
        toPhase = 'PublishInProgress';
        decision = 'Transitioned';
        command = 'StartProductPublish';
      } else if (eventType === 'PublishSucceeded' && fromPhase === 'PublishInProgress') {
        toPhase = 'Published';
        decision = 'Transitioned';
      } else if (eventType === 'ContinueEditingClicked' &&
        (fromPhase === 'DraftSaved' || fromPhase === 'Rejected' || fromPhase === 'Approved')) {
        toPhase = 'EditingDraft';
        decision = 'Transitioned';
      } else {
        decision = 'Invalid';
        note = tr(`${eventType} rejected in ${fromPhase}.`, `${fromPhase} 단계에서 ${eventType}가 거부되었습니다.`);
      }
    }

    s.phase = toPhase;
    recordTrace({ event: eventType, fromPhase, toPhase, decision, command, note });
    renderInteractionPanel();
  }

  function createActionButton(label, onClick, variant = '') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-btn${variant === 'is-stress' ? ' is-warn' : ''}`;
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    return btn;
  }

  function renderInteractionPanel() {
    const example = TRACE_EXAMPLES[activeExampleKey];
    if (!example || !activeTraceState) return;

    if (tracePhase) tracePhase.textContent = activeTraceState.phase;
    if (traceData) traceData.textContent = JSON.stringify(activeTraceState.data, null, 2);

    if (labSvgStage && window.afsmSvg) {
      const labActionMap = {
        'screen-entered': ['ScreenEntered'],
        'product-loaded': ['ProductLoaded'],
        'product-unavailable': ['ProductUnavailable'],
        'pay-clicked': ['PayClicked'],
        'pay-succeeded': ['PaymentSucceeded'],
        'pay-failed': ['PaymentFailed'],
        'retry-clicked': ['RetryClicked'],
        'stale-failed': ['PaymentFailed', { stale: true }],
      };
      window.afsmSvg.renderTopology(labSvgStage, activeExampleKey, {
        uid: 'lab',
        phase: activeTraceState.phase,
        lastEdgeId: lastLabEdgeId,
        lastDecision: lastLabDecision,
        visited: Array.from(visitedLabPhases),
        onEvent: (action) => {
          const mapped = labActionMap[action];
          if (mapped) dispatchLabEvent(mapped[0], mapped[1] || {});
          else dispatchLabEvent(action);
        },
      });
    }

    if (labMmdCode) {
      if (window.afsmHighlight) {
        labMmdCode.innerHTML = window.afsmHighlight.highlightCode(example.mmd, 'mermaid');
      } else {
        labMmdCode.textContent = example.mmd;
      }
    }

    if (!traceForm || typeof document.createElement !== 'function') return;
    if (typeof traceForm.replaceChildren === 'function') {
      traceForm.replaceChildren();
    }

    const s = activeTraceState;

    const addInput = (labelText, value, disabled, onInput, placeholder = '') => {
      const wrap = document.createElement('div');
      wrap.className = 'trace-field';
      const lbl = document.createElement('label');
      lbl.textContent = labelText;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = value || '';
      input.placeholder = placeholder;
      input.disabled = disabled;
      input.addEventListener('change', (e) => onInput(e.target.value));
      wrap.append(lbl, input);
      traceForm.append(wrap);
    };

    const addButtonGroup = (titleText, buttons) => {
      const block = document.createElement('div');
      block.className = 'trace-actions-block';
      const title = document.createElement('p');
      title.className = 'trace-actions-title';
      title.textContent = titleText;
      const row = document.createElement('div');
      row.className = 'event-btn-row';
      buttons.forEach((b) => row.append(b));
      block.append(title, row);
      traceForm.append(block);
    };

    if (activeExampleKey === 'draft') {
      addInput(
        tr('Draft title (TitleChanged)', '초안 제목 (TitleChanged)'),
        s.data.title,
        s.phase !== 'Editing',
        (v) => dispatchLabEvent('TitleChanged', { value: v }),
        tr('e.g. Release 0.1.0 notes', '예: 0.1.0 릴리스 노트'),
      );
      addButtonGroup(tr('User & Repository Events', '사용자 · Repository 이벤트'), [
        createActionButton('SaveClicked', () => dispatchLabEvent('SaveClicked'), 'is-primary-step'),
        createActionButton('DraftSaveCompleted', () => dispatchLabEvent('DraftSaveCompleted')),
        createActionButton('DraftSaveFailed', () => dispatchLabEvent('DraftSaveFailed'), 'is-stress'),
      ]);
    } else if (activeExampleKey === 'auth') {
      const modeRow = document.createElement('div');
      modeRow.className = 'trace-mode-row';
      ['Login', 'Register'].forEach((m) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'trace-mode-btn';
        b.textContent = m;
        b.setAttribute('aria-pressed', String(s.data.mode === m));
        b.addEventListener('click', () => dispatchLabEvent('ModeChanged', { mode: m }));
        modeRow.append(b);
      });
      traceForm.append(modeRow);
      if (s.data.mode === 'Register') {
        addInput('Name', s.data.form.name, s.phase !== 'Editing', (v) =>
          dispatchLabEvent('FieldChanged', { field: 'name', value: v }),
        );
      }
      addInput('Email', s.data.form.email, s.phase !== 'Editing', (v) =>
        dispatchLabEvent('FieldChanged', { field: 'email', value: v }), 'dev@kez-lab.org');
      addInput('Password', s.data.form.password, s.phase !== 'Editing', (v) =>
        dispatchLabEvent('FieldChanged', { field: 'password', value: v }), '••••');
      addButtonGroup(tr('Auth Events', '인증 이벤트'), [
        createActionButton('SubmitClicked', () => dispatchLabEvent('SubmitClicked'), 'is-primary-step'),
        createActionButton('AuthSucceeded', () => dispatchLabEvent('AuthSucceeded')),
        createActionButton('AuthFailed', () => dispatchLabEvent('AuthFailed'), 'is-stress'),
      ]);
    } else if (activeExampleKey === 'checkout') {
      addButtonGroup(tr('Flow Events', '흐름 이벤트'), [
        createActionButton('ScreenEntered', () => dispatchLabEvent('ScreenEntered'), 'is-primary-step'),
        createActionButton('ProductLoaded', () => dispatchLabEvent('ProductLoaded')),
        createActionButton('ProductUnavailable', () => dispatchLabEvent('ProductUnavailable')),
        createActionButton('PayClicked', () => dispatchLabEvent('PayClicked'), 'is-primary-step'),
        createActionButton('PaymentSucceeded', () => dispatchLabEvent('PaymentSucceeded')),
        createActionButton('PaymentFailed', () => dispatchLabEvent('PaymentFailed')),
        createActionButton('RetryClicked', () => dispatchLabEvent('RetryClicked')),
      ]);
      addButtonGroup(tr('Edge-Case Stress Tests', '엣지 케이스 스트레스 테스트'), [
        createActionButton(
          tr('Stale PaymentFailed (old reqId)', '오래된 PaymentFailed (구 reqId)'),
          () => dispatchLabEvent('PaymentFailed', { stale: true }),
          'is-stress',
        ),
        createActionButton(
          tr('Stale PaymentSucceeded', '오래된 PaymentSucceeded'),
          () => dispatchLabEvent('PaymentSucceeded', { stale: true }),
          'is-stress',
        ),
      ]);
    } else if (activeExampleKey === 'product-editor') {
      const canEdit = s.phase === 'EditingDraft' || s.phase === 'DraftSaved';
      addInput(tr('Product Title', '상품명'), s.data.draft.form.title, !canEdit, (v) =>
        dispatchLabEvent('FieldChanged', { field: 'title', value: v }), 'Afsm Mug');
      addInput(tr('Price', '가격'), s.data.draft.form.priceText, !canEdit, (v) =>
        dispatchLabEvent('FieldChanged', { field: 'priceText', value: v }), '24000');
      addButtonGroup(tr('Editor & Workflow Events', '에디터 · 워크플로우 이벤트'), [
        createActionButton('SaveDraftClicked', () => dispatchLabEvent('SaveDraftClicked')),
        createActionButton('DraftSaveCompleted', () => dispatchLabEvent('DraftSaveCompleted')),
        createActionButton('SubmitClicked', () => dispatchLabEvent('SubmitClicked'), 'is-primary-step'),
        createActionButton('CancelUploadClicked', () => dispatchLabEvent('CancelUploadClicked'), 'is-stress'),
        createActionButton('ImageUploadSucceeded', () => dispatchLabEvent('ImageUploadSucceeded')),
        createActionButton('ReviewApproved', () => dispatchLabEvent('ReviewApproved')),
        createActionButton('ReviewRejected', () => dispatchLabEvent('ReviewRejected'), 'is-stress'),
        createActionButton('PublishClicked', () => dispatchLabEvent('PublishClicked'), 'is-primary-step'),
        createActionButton('PublishSucceeded', () => dispatchLabEvent('PublishSucceeded')),
        createActionButton('ContinueEditingClicked', () => dispatchLabEvent('ContinueEditingClicked')),
      ]);
    }
  }

  function resetExampleLab() {
    const example = TRACE_EXAMPLES[activeExampleKey] || TRACE_EXAMPLES.draft;
    activeTraceState = deepClone(example.initial);
    traceSequence = 0;
    lastLabEdgeId = null;
    lastLabDecision = null;
    visitedLabPhases = new Set([activeTraceState.phase]);
    if (traceList && typeof traceList.replaceChildren === 'function') {
      traceList.replaceChildren();
    }
    if (traceProgress) {
      traceProgress.textContent = tr('0 events', '0건 기록');
    }
    renderInteractionPanel();
  }

  function selectExample(key, shouldScroll = false) {
    if (!TRACE_EXAMPLES[key]) return;
    activeExampleKey = key;
    const example = TRACE_EXAMPLES[key];

    exampleButtons.forEach((btn) => {
      const active = btn.dataset.openExample === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (traceTitle) traceTitle.textContent = example.title;
    if (traceSummary) traceSummary.textContent = example.summary[getLanguage()];
    if (traceGuideLink) {
      traceGuideLink.setAttribute('href', `#/docs/${example.guideKey}`);
    }

    resetExampleLab();

    if (shouldScroll && exampleLab && typeof exampleLab.scrollIntoView === 'function') {
      exampleLab.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Bind UI events (guarded for vm check-docs.mjs environment)
  exampleButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectExample(btn.dataset.openExample, false));
  });

  if (traceResetButton) {
    traceResetButton.addEventListener('click', resetExampleLab);
  }

  const heroBtns = document.querySelectorAll('[data-hero-action]');
  heroBtns.forEach((btn) => {
    btn.addEventListener('click', () => heroDispatch(btn.dataset.heroAction));
  });

  const compareTabs = document.querySelectorAll('[data-compare-tab]');
  compareTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderCompareScenario(btn.dataset.compareTab));
  });

  // Expose public API (checked by scripts/check-docs.mjs)
  window.afsmTraceLab = {
    selectExample,
    resetExampleLab,
    renderHeroWorkbench,
    renderCompareScenario: () => renderCompareScenario(activeCompareKey),
    refreshLanguage() {
      renderHeroWorkbench();
      renderCompareScenario(activeCompareKey);
      const ex = TRACE_EXAMPLES[activeExampleKey];
      if (ex && traceSummary) traceSummary.textContent = ex.summary[getLanguage()];
      renderInteractionPanel();
    },
  };
})();
