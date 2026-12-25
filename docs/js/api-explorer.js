// Interactive Structured Public API Explorer for Afsm 0.1.0
(() => {
  const API_ENTRIES = [
    {
      id: 'core-types',
      category: 'core',
      module: 'afsm-core',
      symbol: 'AfsmState / AfsmReducer / AfsmMachine / AfsmDefaultMachine',
      summary: {
        en: 'Pure Kotlin state container and reducer contracts. Use AfsmMachine when runtime input or SavedStateHandle supplies the initial state, and AfsmDefaultMachine when a static default exists.',
        ko: '순수 Kotlin 상태 컨테이너와 리듀서 계약입니다. 런타임 입력이나 SavedStateHandle로 초기 상태를 주입하면 AfsmMachine을, 정적 초기 상태가 있으면 AfsmDefaultMachine을 사용합니다.',
      },
      code: `data class AfsmState<P : Any, D : Any>(
    val phase: P,
    val data: D,
)

fun interface AfsmReducer<S : Any, E : Any, C : Any> {
    fun transition(state: S, event: E): AfsmTransition<S, C>
}

interface AfsmMachine<S : Any, E : Any, C : Any> :
    AfsmReducer<S, E, C>,
    AfsmGraphSource

interface AfsmDefaultMachine<S : Any, E : Any, C : Any> :
    AfsmMachine<S, E, C> {
    val initialState: S
}`,
    },
    {
      id: 'dsl-builder',
      category: 'dsl',
      module: 'afsm-core',
      symbol: 'afsmMachine { phase / on / case / command / invoke }',
      summary: {
        en: 'Executable state-machine DSL that serves as the single source of truth for runtime reduction, unit tests, and generated Mermaid topology. command(...) records a Command value without executing side effects.',
        ko: '런타임 전이, 단위 테스트, Mermaid 그래프 생성의 단일 진실 원천이 되는 실행 가능 DSL입니다. command(...)는 부수 효과를 실행하지 않고 Command 값만 기록합니다.',
      },
      code: `afsmMachine<Phase, Data, Event, Command> {
    initial(Phase.Idle, Data())

    phase(Phase.Idle) {
        on<Event.Start> {
            updateData { copy(error = null) }
            command("StartWork") { Command.StartWork }
            transitionTo(Phase.Working)
        }
    }

    phase(Phase.Working) {
        onEnter { invoke(WorkKey, "RunAsync") { Command.RunAsync } }
        on<Event.Cancel> { transitionTo(Phase.Idle) } // cancels WorkKey on exit
    }
}`,
      table: {
        headers: { en: ['Operation', 'Purpose'], ko: ['연산자', '역할'] },
        rows: [
          ['initial(phase, data)', { en: 'Define a static initial state', ko: '정적 초기 상태 정의' }],
          ['phase(value) / phase<T>', { en: 'Register rules for object or payload phases', ko: '객체 또는 payload phase 규칙 등록' }],
          ['on<Event.Type> { ... }', { en: 'Handle an event in the current phase', ko: '현재 phase에서 특정 이벤트 처리' }],
          ['updateData { ... }', { en: 'Update extended state data immutably', ko: '확장 상태(Data) 불변 갱신' }],
          ['transitionTo(phase)', { en: 'Change phase and run onExit / onEnter hooks', ko: 'Phase 전환 및 onExit / onEnter 훅 실행' }],
          ['command(label) { ... }', { en: 'Record a Command value for ViewModel commandHandler', ko: 'ViewModel commandHandler용 Command 값 기록' }],
          ['invoke(key, label) { ... }', { en: 'Start phase-owned cancellable async command work', ko: 'Phase 이탈 시 자동 취소되는 비동기 커맨드 시작' }],
          ['case(label, condition)', { en: 'Name a real conditional branch for both runtime and graph', ko: '런타임과 그래프에 함께 드러나는 조건 분기 정의' }],
          ['ignore / invalid', { en: 'Explicitly accept a no-op or reject an invalid event', ko: '의도적 무시(Ignored) 또는 계약 위반 거부(Invalid) 선언' }],
        ],
      },
    },
    {
      id: 'transition-result',
      category: 'core',
      module: 'afsm-core',
      symbol: 'AfsmTransition & AfsmDecision',
      summary: {
        en: 'Pure transition output carrying next state, recorded commands, cancellable command invocations, and explicit decision semantics (Transitioned, Handled, Ignored, Invalid).',
        ko: '다음 상태, 기록된 커맨드 목록, 취소 가능한 invocation, 그리고 명시적 판정 결과(Transitioned, Handled, Ignored, Invalid)를 담는 순수 전이 출력입니다.',
      },
      code: `class AfsmTransition<S : Any, C : Any> {
    val state: S
    val commands: List<C>
    val commandInvocations: List<AfsmCommandInvocation<C>>
    val decision: AfsmDecision // Transitioned | Handled | Ignored | Invalid
}`,
    },
    {
      id: 'runtime-host',
      category: 'runtime',
      module: 'afsm-runtime',
      symbol: 'AfsmHost<S, E, C>',
      summary: {
        en: 'Coroutine host that serializes FIFO event dispatch, publishes accepted state before scheduling commands, executes commands sequentially, and routes results back via AfsmCommandScope.send.',
        ko: '이벤트를 FIFO로 직렬 처리하고, 상태를 먼저 StateFlow에 발행한 뒤 커맨드를 순차 실행하며, 결과를 AfsmCommandScope.send로 되돌려주는 코루틴 호스트입니다.',
      },
      code: `class AfsmHost<S : Any, E : Any, C : Any>(
    initialState: S,
    reducer: AfsmReducer<S, E, C>,
    commandHandler: AfsmCommandHandler<C, E>,
    scope: CoroutineScope,
    config: AfsmConfig = AfsmConfig(),
) {
    val state: StateFlow<S>
    val isActive: Boolean
    fun send(event: E)
    fun trySend(event: E): Boolean
    operator fun invoke(event: E)
    fun close()
}`,
    },
    {
      id: 'runtime-policies',
      category: 'policies',
      module: 'afsm-runtime',
      symbol: 'AfsmConfig & AfsmDiagnosticCode',
      summary: {
        en: 'Release-safe defaults record failures without crashing viewModelScope; use AfsmConfig.strict() in debug builds and tests for fail-fast guarantees.',
        ko: '릴리스 안전 기본값은 예외로 viewModelScope를 중단시키지 않고 진단을 기록합니다. 디버그·테스트에서는 AfsmConfig.strict()로 즉시 실패(fail-fast)시킬 수 있습니다.',
      },
      code: `class AfsmConfig(
    val invalidTransitionPolicy: AfsmInvalidTransitionPolicy = Record,
    val commandExecutionPolicy: AfsmCommandExecutionPolicy = Sequential,
    val commandFailurePolicy: AfsmCommandFailurePolicy = Record,
    val overflowPolicy: AfsmOverflowPolicy = Record,
    val commandContext: CoroutineContext = EmptyCoroutineContext,
    val eventQueueCapacity: Int = 64,
    val commandQueueCapacity: Int = 64,
    val diagnosticDataPolicy: AfsmDiagnosticDataPolicy = TypesOnly,
    val logger: AfsmLogger = AfsmLogger.None,
) {
    companion object { fun strict(/* ... */): AfsmConfig }
}`,
      table: {
        headers: { en: ['Policy', 'Record (Release default)', 'Throw (AfsmConfig.strict)'], ko: ['정책', 'Record (릴리스 기본값)', 'Throw (AfsmConfig.strict)'] },
        rows: [
          ['invalidTransitionPolicy', { en: 'Records diagnostic; host stays active', ko: '진단 기록, 호스트 정상 유지' }, { en: 'Throws and stops host', ko: '예외 발생 및 호스트 중단' }],
          ['commandFailurePolicy', { en: 'Records CommandFailure; host stays active', ko: 'CommandFailure 기록, 호스트 유지' }, { en: 'Throws and stops host', ko: '예외 발생 및 호스트 중단' }],
          ['overflowPolicy', { en: 'Drops excess event/command with diagnostic', ko: '초과 작업 드롭 및 진단 기록' }, { en: 'Throws overflow exception', ko: '오버플로우 예외 발생' }],
        ],
      },
    },
    {
      id: 'viewmodel-host',
      category: 'viewmodel',
      module: 'afsm-viewmodel',
      symbol: 'ViewModel.afsmHost(...)',
      summary: {
        en: 'Thin AndroidX ViewModel extension binding AfsmHost to viewModelScope. Expose ordinary verb-named methods (save(), updateTitle()) to Compose instead of a generic onEvent() boundary.',
        ko: 'AfsmHost를 viewModelScope에 연결하는 얇은 AndroidX ViewModel 확장입니다. Compose에는 범용 onEvent() 대신 save(), updateTitle() 같은 동사형 메서드를 노출하세요.',
      },
      code: `fun <S : Any, E : Any, C : Any> ViewModel.afsmHost(
    machine: AfsmDefaultMachine<S, E, C>,
    commandHandler: AfsmCommandHandler<C, E> = AfsmCommandHandler.none(),
    config: AfsmConfig = AfsmConfig(),
): AfsmHost<S, E, C>

// Dynamic initial state overload for SavedStateHandle / nav arguments
fun <S : Any, E : Any, C : Any> ViewModel.afsmHost(
    initialState: S,
    machine: AfsmMachine<S, E, C>,
    commandHandler: AfsmCommandHandler<C, E> = AfsmCommandHandler.none(),
    config: AfsmConfig = AfsmConfig(),
): AfsmHost<S, E, C>`,
    },
    {
      id: 'graph-api',
      category: 'graph',
      module: 'afsm-graph-ksp / gradle-plugin',
      symbol: '@AfsmGraph & verifyAfsmMmd',
      summary: {
        en: 'Annotate any machine property with @AfsmGraph to generate Mermaid diagrams directly from compiled Kotlin topology and enforce zero drift in CI via verifyAfsmMmd.',
        ko: '머신 프로퍼티에 @AfsmGraph를 붙이면 컴파일된 Kotlin 토폴로지에서 Mermaid 다이어그램을 자동 생성하고, CI의 verifyAfsmMmd 태스크로 코드-문서 드리프트를 차단합니다.',
      },
      code: `@AfsmGraph(id = "checkout", fileName = "CheckoutStateMachine.mmd")
val checkoutMachine = afsmMachine<CheckoutPhase, CheckoutData, CheckoutEvent, CheckoutCommand> {
    // ...
}

// Programmatic export API
val mmd: String = checkoutMachine.topology.toMmd(AfsmMmdOptions.Flow)`,
    },
    {
      id: 'test-api',
      category: 'test',
      module: 'afsm-test',
      symbol: 'Pure JVM Transition Assertions',
      summary: {
        en: 'Test retries, double-clicks, stale responses, and command invocations in 0.1ms without mocks, Android instrumentation, or coroutine test rules.',
        ko: '모킹, Android 에뮬레이터, 코루틴 테스트 하네스 없이 연타·재시도·오래된 응답·커맨드 발행을 0.1ms 순수 JVM 테스트로 검증합니다.',
      },
      code: `val result = checkoutMachine.transition(
    state = AfsmState(Phase.PaymentInProgress, Data(requestId = 2)),
    event = Event.PaymentFailed(requestId = 1, message = "stale"),
)

result.assertDecision(AfsmDecision.Ignored)
result.assertPhase(Phase.PaymentInProgress)
result.assertNoCommands()`,
    },
    {
      id: 'deliberately-absent',
      category: 'core',
      module: 'Design boundary',
      symbol: 'Deliberately Absent: No Effect Generic',
      summary: {
        en: 'Afsm intentionally omits an Effect generic, effect stream, or Compose effect module. Durable business outcomes belong in State; transient UI mechanics (focus, scroll, snackbar) stay in Compose.',
        ko: 'Afsm은 의도적으로 Effect 제네릭, 이펙트 스트림, Compose 이펙트 모듈을 두지 않습니다. 지속되는 비즈니스 결과는 State에 두고, 포커스·스크롤·스낵바 같은 순수 UI 동작은 Compose 경계에 유지합니다.',
      },
      code: `// Public vocabulary stays minimal:
// State (Phase + Data)  +  Event  ->  State  +  Command`,
    },
  ];

  let activeCategory = 'all';
  let queryText = '';

  function renderApiExplorer() {
    const grid = document.querySelector('#api-cards-grid');
    if (!grid) return;

    const lang = document.documentElement.dataset.language || 'en';
    const q = queryText.trim().toLowerCase();

    const filtered = API_ENTRIES.filter((entry) => {
      if (activeCategory !== 'all' && entry.category !== activeCategory) return false;
      if (!q) return true;
      const hay = `${entry.symbol} ${entry.module} ${entry.summary.en} ${entry.summary.ko} ${entry.code}`.toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="api-empty">${
        lang === 'ko'
          ? '일치하는 API 심볼이 없습니다. 필터나 검색어를 조정해 보세요.'
          : 'No matching API symbols. Try clearing your filter or search query.'
      }</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((entry) => {
        const highlighted = window.afsmHighlight
          ? window.afsmHighlight.highlightCode(entry.code, 'kotlin')
          : entry.code;

        let tableHtml = '';
        if (entry.table) {
          const headers = entry.table.headers[lang];
          const rowsHtml = entry.table.rows
            .map((row) => {
              const cells = row
                .map((cell, idx) => {
                  const text = typeof cell === 'string' ? cell : cell[lang];
                  if (idx === 0) return `<th scope="row"><code>${text}</code></th>`;
                  return `<td data-label="${headers[idx]}">${text}</td>`;
                })
                .join('');
              return `<tr>${cells}</tr>`;
            })
            .join('');
          tableHtml = `
            <div class="table-wrapper" tabindex="0" role="region" aria-label="${entry.symbol}">
              <table class="data-table data-table--responsive">
                <thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          `;
        }

        return `
          <article class="api-card" id="api-${entry.id}">
            <header class="api-card-head">
              <span class="api-symbol">${entry.symbol}</span>
              <span class="api-module-tag">${entry.module}</span>
            </header>
            <div class="api-card-body">
              <p class="api-summary">${entry.summary[lang]}</p>
              <div class="code-panel">
                <div class="code-panel-head">
                  <span>kotlin</span>
                  <button type="button" class="code-copy-btn" data-copy-raw="${encodeURIComponent(entry.code)}">${
                    lang === 'ko' ? '복사' : 'Copy'
                  }</button>
                </div>
                <pre><code>${highlighted}</code></pre>
              </div>
              ${tableHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function bindApiControls() {
    document.querySelectorAll('[data-api-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.apiFilter;
        document.querySelectorAll('[data-api-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderApiExplorer();
      });
    });

    const input = document.querySelector('#api-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        queryText = e.target.value;
        renderApiExplorer();
      });
    }
  }

  window.afsmApiExplorer = {
    entries: API_ENTRIES,
    init() {
      bindApiControls();
      renderApiExplorer();
    },
    render: renderApiExplorer,
  };
})();
