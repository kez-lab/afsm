// Interactive SVG State Topology Renderer with Clickable Event Pills on Edges (Stately-style)
(() => {
  const TOPOLOGIES = {
    checkout: {
      viewBox: '0 0 700 356',
      nodes: [
        { id: 'Idle', x: 74, y: 64, w: 86, h: 40, semantic: 'neutral' },
        { id: 'ProductLoading', x: 298, y: 64, w: 140, h: 46, sub: 'entry / LoadProduct', semantic: 'cmd' },
        { id: 'ProductReady', x: 564, y: 64, w: 132, h: 42, semantic: 'neutral' },
        { id: 'ProductUnavailable', x: 112, y: 204, w: 162, h: 40, semantic: 'warn' },
        { id: 'PaymentInProgress', x: 564, y: 204, w: 164, h: 46, sub: 'entry / SubmitPayment', semantic: 'cmd' },
        { id: 'PaymentFailed', x: 326, y: 204, w: 132, h: 40, semantic: 'danger' },
        { id: 'Completed', x: 564, y: 318, w: 124, h: 40, semantic: 'done' },
      ],
      edges: [
        { id: 'Idle->ProductLoading', from: 'Idle', to: 'ProductLoading', d: 'M 117 64 L 228 64', lx: 172, ly: 64, pw: 96, label: 'ScreenEntered', action: 'screen-entered' },
        { id: 'ProductLoading->ProductReady', from: 'ProductLoading', to: 'ProductReady', d: 'M 368 64 L 498 64', lx: 433, ly: 64, pw: 96, label: 'ProductLoaded', action: 'product-loaded' },
        { id: 'ProductLoading->ProductUnavailable', from: 'ProductLoading', to: 'ProductUnavailable', d: 'M 252 87 C 210 130, 152 142, 112 184', lx: 184, ly: 134, pw: 84, label: 'Unavailable', action: 'product-unavailable' },
        { id: 'ProductReady->PaymentInProgress', from: 'ProductReady', to: 'PaymentInProgress', d: 'M 564 85 L 564 181', lx: 564, ly: 133, pw: 82, label: 'PayClicked', action: 'pay-clicked' },
        { id: 'PaymentInProgress->PaymentFailed', from: 'PaymentInProgress', to: 'PaymentFailed', d: 'M 482 192 L 392 192', lx: 437, ly: 192, pw: 58, label: 'Failed', action: 'pay-failed' },
        { id: 'PaymentFailed->PaymentInProgress', from: 'PaymentFailed', to: 'PaymentInProgress', d: 'M 392 222 C 424 244, 452 244, 482 222', lx: 437, ly: 244, pw: 74, label: 'Retry', action: 'retry-clicked' },
        { id: 'PaymentInProgress->Completed', from: 'PaymentInProgress', to: 'Completed', d: 'M 564 227 L 564 298', lx: 564, ly: 263, pw: 82, label: 'Succeeded', action: 'pay-succeeded' },
        // Stress self-loop pills attached right next to PaymentInProgress!
        { id: 'PaymentInProgress->Stale', from: 'PaymentInProgress', to: 'PaymentInProgress', d: 'M 498 227 C 460 288, 378 298, 344 298', lx: 384, ly: 298, pw: 102, label: 'StaleFailed', action: 'stale-failed', stress: true },
        { id: 'PaymentInProgress->DoubleTap', from: 'PaymentInProgress', to: 'PaymentInProgress', d: 'M 632 181 C 668 156, 668 130, 622 133', lx: 642, ly: 152, pw: 92, label: 'Pay ×2 (!)', action: 'pay-clicked', stress: true },
      ],
      start: { x: 10, y: 64, toX: 31 },
    },
    draft: {
      viewBox: '0 0 640 216',
      nodes: [
        { id: 'Editing', x: 102, y: 88, w: 106, h: 42, semantic: 'neutral' },
        { id: 'Saving', x: 320, y: 88, w: 142, h: 46, sub: 'entry / SaveDraft', semantic: 'cmd' },
        { id: 'Saved', x: 540, y: 88, w: 106, h: 42, semantic: 'done' },
      ],
      edges: [
        { id: 'Editing->Saving', from: 'Editing', to: 'Saving', d: 'M 155 88 L 249 88', lx: 202, ly: 88, pw: 86, label: 'SaveClicked', action: 'SaveClicked' },
        { id: 'Saving->Editing', from: 'Saving', to: 'Editing', d: 'M 294 111 C 254 166, 152 166, 118 109', lx: 206, ly: 156, pw: 112, label: 'DraftSaveFailed', action: 'DraftSaveFailed', stress: true },
        { id: 'Saving->Saved', from: 'Saving', to: 'Saved', d: 'M 391 88 L 487 88', lx: 439, ly: 88, pw: 82, label: 'Completed', action: 'DraftSaveCompleted' },
      ],
      start: { x: 20, y: 88, toX: 49 },
    },
    auth: {
      viewBox: '0 0 640 216',
      nodes: [
        { id: 'Editing', x: 104, y: 88, w: 108, h: 42, semantic: 'neutral' },
        { id: 'Submitting', x: 320, y: 88, w: 146, h: 46, sub: 'Login / Register', semantic: 'cmd' },
        { id: 'Authenticated', x: 542, y: 88, w: 130, h: 42, semantic: 'done' },
      ],
      edges: [
        { id: 'Editing->Submitting', from: 'Editing', to: 'Submitting', d: 'M 158 88 L 247 88', lx: 202, ly: 88, pw: 94, label: 'SubmitClicked', action: 'SubmitClicked' },
        { id: 'Submitting->Editing', from: 'Submitting', to: 'Editing', d: 'M 294 111 C 254 166, 152 166, 118 109', lx: 206, ly: 156, pw: 88, label: 'AuthFailed', action: 'AuthFailed', stress: true },
        { id: 'Submitting->Authenticated', from: 'Submitting', to: 'Authenticated', d: 'M 393 88 L 477 88', lx: 435, ly: 88, pw: 100, label: 'AuthSucceeded', action: 'AuthSucceeded' },
      ],
      start: { x: 20, y: 88, toX: 50 },
    },
    'product-editor': {
      viewBox: '0 0 700 306',
      nodes: [
        { id: 'EditingDraft', x: 96, y: 60, w: 118, h: 40, semantic: 'neutral' },
        { id: 'SavingDraft', x: 96, y: 168, w: 132, h: 44, sub: 'entry / SaveDraft', semantic: 'cmd' },
        { id: 'DraftSaved', x: 96, y: 266, w: 118, h: 38, semantic: 'done' },
        { id: 'ImageUploadInProgress', x: 348, y: 60, w: 184, h: 46, sub: 'invoke / cancel onExit', semantic: 'cmd' },
        { id: 'ReviewSubmissionInProgress', x: 348, y: 168, w: 196, h: 44, sub: 'entry / Review', semantic: 'cmd' },
        { id: 'Rejected', x: 348, y: 266, w: 114, h: 38, semantic: 'danger' },
        { id: 'Approved', x: 604, y: 60, w: 112, h: 40, semantic: 'done' },
        { id: 'PublishInProgress', x: 604, y: 168, w: 152, h: 44, sub: 'entry / Publish', semantic: 'cmd' },
        { id: 'Published', x: 604, y: 266, w: 112, h: 38, semantic: 'done' },
      ],
      edges: [
        { id: 'EditingDraft->SavingDraft', from: 'EditingDraft', to: 'SavingDraft', d: 'M 96 80 L 96 146', lx: 96, ly: 114, pw: 62, label: 'Save', action: 'SaveDraftClicked' },
        { id: 'SavingDraft->DraftSaved', from: 'SavingDraft', to: 'DraftSaved', d: 'M 96 190 L 96 247', lx: 96, ly: 218, pw: 64, label: 'Saved', action: 'DraftSaveCompleted' },
        { id: 'EditingDraft->ImageUploadInProgress', from: 'EditingDraft', to: 'ImageUploadInProgress', d: 'M 155 50 L 256 50', lx: 205, ly: 48, pw: 68, label: 'Submit', action: 'SubmitClicked' },
        { id: 'ImageUploadInProgress->EditingDraft', from: 'ImageUploadInProgress', to: 'EditingDraft', d: 'M 256 76 L 155 76', lx: 205, ly: 82, pw: 82, label: 'CancelUp', action: 'CancelUploadClicked', stress: true },
        { id: 'ImageUploadInProgress->ReviewSubmissionInProgress', from: 'ImageUploadInProgress', to: 'ReviewSubmissionInProgress', d: 'M 348 83 L 348 146', lx: 348, ly: 114, pw: 82, label: 'UploadOK', action: 'ImageUploadSucceeded' },
        { id: 'ReviewSubmissionInProgress->Rejected', from: 'ReviewSubmissionInProgress', to: 'Rejected', d: 'M 348 190 L 348 247', lx: 348, ly: 218, pw: 74, label: 'Rejected', action: 'ReviewRejected', stress: true },
        { id: 'ReviewSubmissionInProgress->Approved', from: 'ReviewSubmissionInProgress', to: 'Approved', d: 'M 446 154 L 548 72', lx: 496, ly: 112, pw: 76, label: 'Approved', action: 'ReviewApproved' },
        { id: 'Approved->PublishInProgress', from: 'Approved', to: 'PublishInProgress', d: 'M 604 80 L 604 146', lx: 604, ly: 114, pw: 70, label: 'Publish', action: 'PublishClicked' },
        { id: 'PublishInProgress->Published', from: 'PublishInProgress', to: 'Published', d: 'M 604 190 L 604 247', lx: 604, ly: 218, pw: 72, label: 'Success', action: 'PublishSucceeded' },
      ],
      start: { x: 10, y: 60, toX: 37 },
    },
  };

  function renderTopology(container, machineKey, options = {}) {
    if (!container || typeof container.innerHTML === 'undefined') return;
    const topo = TOPOLOGIES[machineKey] || TOPOLOGIES.checkout;
    const activePhase = options.phase || topo.nodes[0].id;
    const lastEdgeId = options.lastEdgeId || null;
    const onEvent = typeof options.onEvent === 'function' ? options.onEvent : null;
    const markerId = `afsm-arr-${machineKey}-${options.uid || 'main'}`;
    const markerActiveId = `${markerId}-active`;

    const edgesMarkup = topo.edges
      .map((edge) => {
        const isAvailable = edge.from === activePhase;
        const isLast = edge.id === lastEdgeId;
        const pathCls = edge.stress
          ? `fsm-edge is-warn${isLast ? ' is-last' : ''}`
          : isLast
            ? 'fsm-edge is-last'
            : isAvailable
              ? 'fsm-edge is-available'
              : 'fsm-edge';
        const marker = isLast || isAvailable ? `url(#${markerActiveId})` : `url(#${markerId})`;

        const pillCls = `fsm-event-pill${isAvailable ? ' is-clickable' : ''}${edge.stress && isAvailable ? ' is-stress' : ''}`;
        const pw = edge.pw || 84;
        const ph = 22;
        const px = edge.lx - pw / 2;
        const py = edge.ly - ph / 2;

        return `
          <g>
            <path class="${pathCls}" d="${edge.d}" marker-end="${marker}" />
            <g class="${pillCls}" role="button" tabindex="0" data-edge-action="${edge.action}" aria-label="Dispatch ${edge.label}">
              <rect class="fsm-event-pill-bg" x="${px}" y="${py}" width="${pw}" height="${ph}" rx="11" />
              <text class="fsm-event-pill-text" x="${edge.lx}" y="${edge.ly + 0.5}">${edge.label}</text>
            </g>
          </g>
        `;
      })
      .join('');

    const nodesMarkup = topo.nodes
      .map((node) => {
        const isActive = node.id === activePhase;
        const cls = `fsm-node${isActive ? ' is-active' : ''}`;
        const rx = node.x - node.w / 2;
        const ry = node.y - node.h / 2;
        const titleY = node.sub ? node.y - 6 : node.y + 1;
        const subMarkup = node.sub
          ? `<text class="fsm-node-sub" x="${node.x}" y="${node.y + 11}">${node.sub}</text>`
          : '';
        return `
          <g class="${cls}" data-phase-node="${node.id}" data-semantic="${node.semantic || 'neutral'}">
            <rect class="fsm-node-rect" x="${rx}" y="${ry}" width="${node.w}" height="${node.h}" rx="8" />
            <text class="fsm-node-title" x="${node.x}" y="${titleY}">${node.id}</text>
            ${subMarkup}
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <svg class="fsm-svg" viewBox="${topo.viewBox}" role="img" aria-label="${machineKey} interactive state machine">
        <defs>
          <marker id="${markerId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color: var(--line-strong)" />
          </marker>
          <marker id="${markerActiveId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="currentColor" style="color: var(--state-active)" />
          </marker>
        </defs>
        <g>
          <circle cx="${topo.start.x}" cy="${topo.start.y}" r="4" fill="var(--ink-subtle)" />
          <line class="fsm-edge" x1="${topo.start.x + 4}" y1="${topo.start.y}" x2="${topo.start.toX}" y2="${topo.start.y}" marker-end="url(#${markerId})" />
        </g>
        ${edgesMarkup}
        ${nodesMarkup}
      </svg>
    `;

    if (onEvent && typeof container.querySelectorAll === 'function') {
      container.querySelectorAll('[data-edge-action]').forEach((el) => {
        const trigger = () => onEvent(el.getAttribute('data-edge-action'));
        el.addEventListener('click', trigger);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        });
      });
    }
  }

  window.afsmSvg = {
    renderTopology,
    TOPOLOGIES,
  };
})();
