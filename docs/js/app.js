// Main Application Controller: Routing, Markdown Docs Hub, Theme Toggle, i18n, and Cmd+K Search Dialog
(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const guideData = window.afsmGuideData || {};

  const GUIDE_GROUPS = [
    {
      title: { en: 'Getting Started', ko: '시작하기' },
      keys: ['getting-started', 'modeling-rules'],
    },
    {
      title: { en: 'Engineering Guides', ko: '개발 가이드' },
      keys: ['testing-guide', 'graph-generation', 'restoration-command-ui-policy', 'sample-shop-afsm-guide'],
    },
    {
      title: { en: 'Walkthroughs', ko: '실전 화면 예제' },
      keys: ['examples', 'auth-walkthrough', 'checkout-walkthrough', 'product-editor-walkthrough'],
    },
    {
      title: { en: 'Reference', ko: '레퍼런스' },
      keys: ['afsm-public-api', 'release-readiness'],
    },
  ];

  const INSTALL_SNIPPETS = {
    gradle: {
      file: 'app/build.gradle.kts',
      lang: 'kotlin',
      code: `dependencies {
    implementation("io.github.kez-lab:afsm-core:0.1.0")
    implementation("io.github.kez-lab:afsm-runtime:0.1.0")
    implementation("io.github.kez-lab:afsm-viewmodel:0.1.0")
    testImplementation("io.github.kez-lab:afsm-test:0.1.0")
}`,
    },
    catalog: {
      file: 'gradle/libs.versions.toml',
      lang: 'kotlin',
      code: `[versions]
afsm = "0.1.0"

[libraries]
afsm-core = { module = "io.github.kez-lab:afsm-core", version.ref = "afsm" }
afsm-runtime = { module = "io.github.kez-lab:afsm-runtime", version.ref = "afsm" }
afsm-viewmodel = { module = "io.github.kez-lab:afsm-viewmodel", version.ref = "afsm" }
afsm-test = { module = "io.github.kez-lab:afsm-test", version.ref = "afsm" }

[plugins]
afsm-graph = { id = "io.github.kez-lab.afsm.graph", version.ref = "afsm" }`,
    },
    graph: {
      file: 'app/build.gradle.kts',
      lang: 'kotlin',
      code: `plugins {
    id("com.google.devtools.ksp")
    id("io.github.kez-lab.afsm.graph") version "0.1.0"
}

// Generates Mermaid diagrams & fails \`./gradlew check\` on diagram drift
afsmGraph {
    checkedInDir.set(layout.projectDirectory.dir("afsm-graph"))
}`,
    },
  };

  let currentView = 'overview';
  let currentGuideKey = 'getting-started';
  let activeInstallTab = 'gradle';

  const getLanguage = () => root.dataset.language || 'en';
  const tr = (en, ko) => (getLanguage() === 'ko' ? ko : en);

  /* ========================================================================
     1. Dark / Light Theme Toggle (modern-web-guidance: dark-mode-toggle)
     ======================================================================== */
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.querySelector('#theme-toggle');

  function getSystemScheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function getStoredScheme() {
    try {
      const v = localStorage.getItem('color-scheme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch {
      return null;
    }
  }

  function applyColorScheme(value) {
    if (!colorSchemeMeta) return;
    root.classList.add('no-theme-transition');
    colorSchemeMeta.content = value || 'light dark';
    void root.offsetHeight;
    root.classList.remove('no-theme-transition');
  }

  function toggleColorScheme() {
    const stored = getStoredScheme();
    const system = getSystemScheme();
    const rendered = stored || system;
    const target = rendered === 'dark' ? 'light' : 'dark';

    try {
      if (target === system) {
        localStorage.removeItem('color-scheme');
        applyColorScheme('light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        applyColorScheme(target);
      }
    } catch {
      applyColorScheme(target);
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleColorScheme);
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') {
      applyColorScheme(getStoredScheme() || 'light dark');
    }
  });

  /* ========================================================================
     2. Language Switching (EN / KO)
     ======================================================================== */
  function setLanguage(lang) {
    const normalized = lang === 'ko' ? 'ko' : 'en';
    root.dataset.language = normalized;
    root.lang = normalized;
    try {
      localStorage.setItem('afsm-language', normalized);
    } catch {
      // ignore storage errors
    }

    document.querySelectorAll('[data-set-language]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLanguage === normalized));
    });

    const searchIn = document.querySelector('#search-dialog-input');
    if (searchIn) {
      searchIn.placeholder = normalized === 'ko'
        ? '가이드, API 심볼, 예제 머신 검색...'
        : 'Search guides, API symbols, examples...';
    }
    const apiIn = document.querySelector('#api-search-input');
    if (apiIn) {
      apiIn.placeholder = normalized === 'ko'
        ? '심볼 필터 (예: AfsmHost, invoke)...'
        : 'Filter symbols (e.g. AfsmHost, invoke)...';
    }

    renderDocsSidebar();
    renderInstallTab(activeInstallTab);
    if (currentView === 'docs') {
      renderGuide(currentGuideKey);
    }
    if (window.afsmTraceLab && typeof window.afsmTraceLab.refreshLanguage === 'function') {
      window.afsmTraceLab.refreshLanguage();
    }
    if (window.afsmApiExplorer && typeof window.afsmApiExplorer.render === 'function') {
      window.afsmApiExplorer.render();
    }
  }

  document.querySelectorAll('[data-set-language]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.setLanguage));
  });

  /* ========================================================================
     3. Copy to Clipboard Helper
     ======================================================================== */
  function copyText(text, btn) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      if (!btn) return;
      const prev = btn.textContent;
      btn.textContent = tr('Copied', '복사됨');
      setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    }).catch(() => {});
  }

  document.addEventListener('click', (e) => {
    const rawBtn = e.target.closest('[data-copy-raw]');
    if (rawBtn) {
      copyText(decodeURIComponent(rawBtn.dataset.copyRaw), rawBtn);
      return;
    }
    const targetBtn = e.target.closest('[data-copy-text]');
    if (targetBtn) {
      copyText(targetBtn.dataset.copyText, targetBtn);
    }
  });

  /* ========================================================================
     4. Install Tabs (Landing)
     ======================================================================== */
  function renderInstallTab(key) {
    activeInstallTab = INSTALL_SNIPPETS[key] ? key : 'gradle';
    const snippet = INSTALL_SNIPPETS[activeInstallTab];
    document.querySelectorAll('[data-install-tab]').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.installTab === activeInstallTab));
    });
    const fileEl = document.querySelector('#install-code-file');
    const codeEl = document.querySelector('#install-code-body');
    const copyBtn = document.querySelector('#install-code-copy');
    if (fileEl) fileEl.textContent = snippet.file;
    if (codeEl) {
      codeEl.innerHTML = window.afsmHighlight
        ? window.afsmHighlight.highlightCode(snippet.code, snippet.lang)
        : snippet.code;
    }
    if (copyBtn) {
      copyBtn.dataset.copyRaw = encodeURIComponent(snippet.code);
      copyBtn.textContent = tr('Copy', '복사');
    }
  }

  document.querySelectorAll('[data-install-tab]').forEach((btn) => {
    btn.addEventListener('click', () => renderInstallTab(btn.dataset.installTab));
  });

  /* ========================================================================
     5. Markdown Renderer for Docs Hub
     ======================================================================== */
  const esc = (s) => (window.afsmHighlight ? window.afsmHighlight.escapeHtml(s) : s);

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .replace(/[^\w\u3131-\uD79D\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  }

  function renderInline(text) {
    let out = esc(text);
    // Inline code
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Links (rewrite internal .md links to #/docs/<key>)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const mdMatch = href.match(/^([a-z0-9-]+?)(?:\.ko)?\.md(?:#([a-z0-9-]+))?$/i);
      if (mdMatch && guideData[mdMatch[1]]) {
        return `<a href="#/docs/${mdMatch[1]}">${label}</a>`;
      }
      if (href === 'index.html') {
        return `<a href="#/">${label}</a>`;
      }
      const external = /^https?:\/\//.test(href);
      return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    });
    return out;
  }

  function renderMarkdown(md) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    const headings = [];
    let i = 0;

    // Skip top H1 (rendered in page header)
    while (i < lines.length && lines[i].trim() === '') i++;
    if (i < lines.length && lines[i].startsWith('# ')) i++;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Fenced code block
      if (trimmed.startsWith('```')) {
        const lang = trimmed.slice(3).trim() || 'text';
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          buf.push(lines[i]);
          i++;
        }
        i++; // skip closing fence
        const rawCode = buf.join('\n');
        const highlighted = window.afsmHighlight
          ? window.afsmHighlight.highlightCode(rawCode, lang)
          : esc(rawCode);
        html.push(`
          <div class="code-panel">
            <div class="code-panel-head">
              <span>${esc(lang)}</span>
              <button type="button" class="code-copy-btn" data-copy-raw="${encodeURIComponent(rawCode)}">${tr('Copy', '복사')}</button>
            </div>
            <pre><code>${highlighted}</code></pre>
          </div>
        `);
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        html.push('<hr />');
        i++;
        continue;
      }

      // Headings
      const hMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const text = hMatch[2].trim();
        const id = slugify(text);
        headings.push({ level, text, id });
        html.push(`<h${level} id="${id}">${renderInline(text)}</h${level}>`);
        i++;
        continue;
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        html.push(`<blockquote><p>${renderInline(qLines.join(' '))}</p></blockquote>`);
        continue;
      }

      // Table
      if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|\s*[-:]+/.test(lines[i + 1].trim())) {
        const parseRow = (r) =>
          r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        const headers = parseRow(lines[i]);
        i += 2; // skip header and separator
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headers.map((h) => `<th scope="col">${renderInline(h)}</th>`).join('')}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map(
            (r) =>
              `<tr>${r
                .map((c, idx) =>
                  idx === 0
                    ? `<th scope="row">${renderInline(c)}</th>`
                    : `<td data-label="${esc(headers[idx] || '')}">${renderInline(c)}</td>`,
                )
                .join('')}</tr>`,
          )
          .join('')}</tbody>`;
        html.push(`<div class="table-wrapper" tabindex="0" role="region" aria-label="Reference table"><table class="data-table data-table--responsive">${thead}${tbody}</table></div>`);
        continue;
      }

      // Unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          let item = lines[i].trim().replace(/^[-*]\s+/, '');
          i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^[-*]\s+/.test(lines[i].trim())) {
            item += ' ' + lines[i].trim();
            i++;
          }
          items.push(`<li>${renderInline(item)}</li>`);
        }
        html.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          let item = lines[i].trim().replace(/^\d+\.\s+/, '');
          i++;
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\d+\.\s+/.test(lines[i].trim())) {
            item += ' ' + lines[i].trim();
            i++;
          }
          items.push(`<li>${renderInline(item)}</li>`);
        }
        html.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      // Paragraph
      const pLines = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !lines[i].trim().startsWith('#') &&
        !lines[i].trim().startsWith('```') &&
        !lines[i].trim().startsWith('>') &&
        !lines[i].trim().startsWith('|') &&
        !/^[-*]\s+/.test(lines[i].trim()) &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !/^---+$/.test(lines[i].trim())
      ) {
        pLines.push(lines[i].trim());
        i++;
      }
      html.push(`<p>${renderInline(pLines.join(' '))}</p>`);
    }

    return { html: html.join('\n'), headings };
  }

  function renderDocsSidebar() {
    const navHost = document.querySelector('#docs-sidebar-nav');
    if (!navHost) return;
    const lang = getLanguage();

    navHost.innerHTML = GUIDE_GROUPS.map((group) => {
      const items = group.keys
        .filter((k) => guideData[k])
        .map((k) => {
          const active = currentView === 'docs' && currentGuideKey === k;
          return `<li><a class="sidebar-link${active ? ' is-active' : ''}" href="#/docs/${k}">${guideData[k].title[lang]}</a></li>`;
        })
        .join('');
      return `
        <div class="sidebar-group">
          <p class="sidebar-group-title">${group.title[lang]}</p>
          <ul class="sidebar-list">${items}</ul>
        </div>
      `;
    }).join('');
  }

  function renderGuide(guideKey) {
    const key = guideData[guideKey] ? guideKey : 'getting-started';
    currentGuideKey = key;
    const doc = guideData[key];
    const lang = getLanguage();

    const catEl = document.querySelector('#docs-cat');
    const titleEl = document.querySelector('#docs-title');
    const leadEl = document.querySelector('#docs-lead');
    const bodyEl = document.querySelector('#docs-body');
    const tocEl = document.querySelector('#docs-toc-list');
    const pagerEl = document.querySelector('#docs-pager');
    const ghLink = document.querySelector('#docs-github-link');

    if (catEl) catEl.textContent = doc.category[lang];
    if (titleEl) titleEl.textContent = doc.title[lang];
    if (leadEl) leadEl.textContent = doc.lead[lang];
    if (ghLink) {
      const file = lang === 'ko' ? doc.github.replace(/\.md$/, '.ko.md') : doc.github;
      ghLink.href = `https://github.com/kez-lab/afsm/blob/main/docs/${file}`;
    }

    const { html, headings } = renderMarkdown(doc[lang] || doc.en);
    if (bodyEl) bodyEl.innerHTML = html;

    if (tocEl) {
      tocEl.innerHTML = headings
        .map((h) => `<li class="${h.level === 3 ? 'toc-h3' : ''}"><a href="#${h.id}" data-toc-id="${h.id}">${esc(h.text)}</a></li>`)
        .join('');
    }

    if (pagerEl) {
      const parts = [];
      if (doc.prev && guideData[doc.prev]) {
        parts.push(`
          <a class="pager-link" href="#/docs/${doc.prev}">
            <span class="pager-kicker">← ${tr('Previous', '이전 문서')}</span>
            <span class="pager-title">${guideData[doc.prev].title[lang]}</span>
          </a>
        `);
      }
      if (doc.next && guideData[doc.next]) {
        parts.push(`
          <a class="pager-link pager-link--next" href="#/docs/${doc.next}">
            <span class="pager-kicker">${tr('Next', '다음 문서')} →</span>
            <span class="pager-title">${guideData[doc.next].title[lang]}</span>
          </a>
        `);
      }
      pagerEl.innerHTML = parts.join('');
    }

    renderDocsSidebar();
  }

  /* ========================================================================
     6. View Router (#/, #/playground, #/docs/<key>, #/api)
     ======================================================================== */
  const views = {
    overview: document.querySelector('#view-overview'),
    playground: document.querySelector('#view-playground'),
    docs: document.querySelector('#view-docs'),
    api: document.querySelector('#view-api'),
  };

  function showView(viewName) {
    currentView = views[viewName] ? viewName : 'overview';
    Object.entries(views).forEach(([name, el]) => {
      if (el) el.hidden = name !== currentView;
    });

    document.querySelectorAll('[data-nav-view]').forEach((link) => {
      if (link.dataset.navView === currentView) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    const drawer = document.querySelector('#mobile-nav-drawer');
    const menuBtn = document.querySelector('#mobile-menu-btn');
    if (drawer) drawer.classList.remove('is-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  function handleRoute() {
    const hash = window.location.hash || '#/';
    if (hash.startsWith('#/playground')) {
      showView('playground');
      const m = hash.match(/^#\/playground\/([a-z-]+)$/);
      if (m && window.afsmTraceLab) {
        window.afsmTraceLab.selectExample(m[1], false);
      }
      window.scrollTo({ top: 0 });
      return;
    }

    if (hash.startsWith('#/docs') || hash.startsWith('#/guide')) {
      showView('docs');
      const parts = hash.replace(/^#\/(docs|guide)\/?/, '').split('#');
      const key = parts[0] || 'getting-started';
      renderGuide(key);
      window.scrollTo({ top: 0 });
      return;
    }

    if (hash.startsWith('#/api')) {
      showView('api');
      if (window.afsmApiExplorer) window.afsmApiExplorer.render();
      window.scrollTo({ top: 0 });
      return;
    }

    // Internal TOC anchor inside current Docs view
    if (currentView === 'docs' && /^#[a-z0-9\u3131-\uD79D-]+$/i.test(hash)) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    showView('overview');
    if (hash && hash !== '#/' && hash.startsWith('#') && !hash.startsWith('#/')) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  /* ========================================================================
     7. Global Cmd+K Search Dialog (modern-web-guidance: dialog)
     ======================================================================== */
  const searchDialog = document.querySelector('#search-dialog');
  const searchInput = document.querySelector('#search-dialog-input');
  const searchResults = document.querySelector('#search-dialog-results');
  const searchOpenBtn = document.querySelector('#search-open-btn');
  let searchItems = [];
  let selectedResultIdx = 0;

  function buildSearchIndex() {
    const lang = getLanguage();
    const items = [];
    Object.entries(guideData).forEach(([key, doc]) => {
      items.push({
        kind: tr('Guide', '가이드'),
        title: doc.title[lang],
        desc: doc.lead[lang],
        href: `#/docs/${key}`,
        haystack: `${doc.title.en} ${doc.title.ko} ${doc.lead.en} ${doc.lead.ko} ${key}`.toLowerCase(),
      });
    });
    if (window.afsmApiExplorer) {
      window.afsmApiExplorer.entries.forEach((api) => {
        items.push({
          kind: `API · ${api.module}`,
          title: api.symbol,
          desc: api.summary[lang],
          href: `#/api`,
          haystack: `${api.symbol} ${api.module} ${api.summary.en} ${api.summary.ko}`.toLowerCase(),
        });
      });
    }
    ['draft', 'auth', 'checkout', 'product-editor'].forEach((ex) => {
      items.push({
        kind: tr('Playground', '플레이그라운드'),
        title: `${ex} state machine`,
        desc: tr('Interactive topology + event trace simulator', '인터랙티브 상태 그래프 + 이벤트 시뮬레이터'),
        href: `#/playground/${ex}`,
        haystack: `${ex} playground simulator trace graph`.toLowerCase(),
      });
    });
    return items;
  }

  function renderSearchResults(q = '') {
    const index = buildSearchIndex();
    const query = q.trim().toLowerCase();
    searchItems = query ? index.filter((it) => it.haystack.includes(query)) : index.slice(0, 10);
    selectedResultIdx = 0;

    if (!searchResults) return;
    if (searchItems.length === 0) {
      searchResults.innerHTML = `<div class="api-empty">${tr('No matching results.', '일치하는 검색 결과가 없습니다.')}</div>`;
      return;
    }

    searchResults.innerHTML = searchItems
      .map(
        (it, idx) => `
        <button type="button" class="search-result-item${idx === 0 ? ' is-selected' : ''}" data-search-idx="${idx}">
          <div>
            <div class="search-result-title">${esc(it.title)}</div>
            <div class="search-result-desc">${esc(it.desc)}</div>
          </div>
          <span class="search-result-kind">${esc(it.kind)}</span>
        </button>
      `,
      )
      .join('');
  }

  function openSearch() {
    if (!searchDialog || typeof searchDialog.showModal !== 'function') return;
    if (!searchDialog.open) {
      searchDialog.showModal();
    }
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    renderSearchResults('');
  }

  function activateSearchResult(idx) {
    const item = searchItems[idx];
    if (!item) return;
    if (searchDialog && searchDialog.open) searchDialog.close();
    window.location.hash = item.href;
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearch);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedResultIdx = Math.min(searchItems.length - 1, selectedResultIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedResultIdx = Math.max(0, selectedResultIdx - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        activateSearchResult(selectedResultIdx);
        return;
      } else {
        return;
      }
      document.querySelectorAll('.search-result-item').forEach((el, idx) => {
        el.classList.toggle('is-selected', idx === selectedResultIdx);
      });
    });
  }

  if (searchResults) {
    searchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-search-idx]');
      if (btn) activateSearchResult(Number(btn.dataset.searchIdx));
    });
  }

  // Fallback for browsers without native dialog closedby="any" (Safari)
  if (searchDialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    searchDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, searchDialog);
    });
    searchDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, searchDialog)) searchDialog.close();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  /* ========================================================================
     8. Mobile Menu & Header Scroll Separation
     ======================================================================== */
  const mobileMenuBtn = document.querySelector('#mobile-menu-btn');
  const mobileDrawer = document.querySelector('#mobile-nav-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true },
  );

  /* ========================================================================
     9. Boot
     ======================================================================== */
  const savedLang = (() => {
    try {
      return localStorage.getItem('afsm-language');
    } catch {
      return null;
    }
  })();

  const initialLang = savedLang === 'ko' || savedLang === 'en'
    ? savedLang
    : (navigator.language || '').toLowerCase().startsWith('ko')
      ? 'ko'
      : 'en';

  if (window.afsmApiExplorer) window.afsmApiExplorer.init();
  setLanguage(initialLang);

  if (window.afsmTraceLab) {
    window.afsmTraceLab.renderHeroWorkbench();
    window.afsmTraceLab.renderCompareScenario();
    window.afsmTraceLab.selectExample('checkout', false);
  }

  // Highlight static code blocks on landing
  document.querySelectorAll('[data-static-code]').forEach((el) => {
    const lang = el.dataset.staticLang || 'kotlin';
    if (window.afsmHighlight) {
      el.innerHTML = window.afsmHighlight.highlightCode(el.textContent, lang);
    }
  });

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
})();
