// Lightweight zero-dependency syntax highlighter for Kotlin, Gradle, Mermaid, Bash
(() => {
  const escapeHtml = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');

  const KOTLIN_KEYWORDS = new Set([
    'val', 'var', 'fun', 'class', 'interface', 'object', 'data', 'sealed',
    'enum', 'typealias', 'override', 'private', 'public', 'internal', 'return',
    'when', 'is', 'in', 'if', 'else', 'true', 'false', 'null', 'by', 'import',
    'package', 'companion', 'suspend', 'operator', 'this', 'super',
  ]);

  const AFSM_DSL = new Set([
    'afsmMachine', 'initial', 'phase', 'on', 'case', 'updateData', 'transitionTo',
    'command', 'invoke', 'ignore', 'invalid', 'onEnter', 'onExit', 'afsmHost',
    'send', 'trySend', 'dependencies', 'plugins', 'implementation', 'testImplementation',
    'repositories', 'pluginManagement', 'dependencyResolutionManagement',
  ]);

  function highlightKotlinLine(line) {
    // Split comment tail safely outside strings
    let codePart = line;
    let commentPart = '';
    let inStr = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i - 1] !== '\\') inStr = !inStr;
      if (!inStr && ch === '/' && line[i + 1] === '/') {
        codePart = line.slice(0, i);
        commentPart = line.slice(i);
        break;
      }
    }

    const tokenRe = /("(?:\\.|[^"\\])*"|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = '';
    let last = 0;
    let match;
    while ((match = tokenRe.exec(codePart)) !== null) {
      out += escapeHtml(codePart.slice(last, match.index));
      const tok = match[0];
      if (tok.startsWith('"')) {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith('@')) {
        out += `<span class="tok-anno">${escapeHtml(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      } else if (KOTLIN_KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
      } else if (AFSM_DSL.has(tok)) {
        out += `<span class="tok-fn">${escapeHtml(tok)}</span>`;
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
        out += `<span class="tok-type">${escapeHtml(tok)}</span>`;
      } else {
        out += escapeHtml(tok);
      }
      last = tokenRe.lastIndex;
    }
    out += escapeHtml(codePart.slice(last));
    if (commentPart) {
      out += `<span class="tok-comment">${escapeHtml(commentPart)}</span>`;
    }
    return out;
  }

  function highlightMermaidLine(line) {
    const trimmed = line.trim();
    if (trimmed.startsWith('stateDiagram-v2') || trimmed.startsWith('state ') || trimmed.startsWith('note ') || trimmed === 'end note') {
      return escapeHtml(line).replace(
        /\b(stateDiagram-v2|state|note|right of|end note)\b/g,
        '<span class="tok-kw">$1</span>',
      );
    }
    return escapeHtml(line)
      .replace(/(--&gt;)/g, '<span class="tok-fn">$1</span>')
      .replace(/(\[[^\]]+\])/g, '<span class="tok-str">$1</span>');
  }

  function highlightBashLine(line) {
    if (line.trim().startsWith('#')) {
      return `<span class="tok-comment">${escapeHtml(line)}</span>`;
    }
    return escapeHtml(line)
      .replace(/^(\s*)(\.\/[A-Za-z0-9_./-]+|gradle|git|cd|node)/, '$1<span class="tok-fn">$2</span>')
      .replace(/(--[a-zA-Z0-9-]+)/g, '<span class="tok-kw">$1</span>');
  }

  function highlightCode(code, lang = '') {
    const normalized = String(lang || '').toLowerCase();
    const lines = String(code || '').replace(/\r\n/g, '\n').split('\n');
    return lines
      .map((line) => {
        if (normalized === 'kotlin' || normalized === 'kt' || normalized === 'kts' || normalized === 'gradle') {
          return highlightKotlinLine(line);
        }
        if (normalized === 'mermaid' || normalized === 'mmd') {
          return highlightMermaidLine(line);
        }
        if (normalized === 'bash' || normalized === 'sh' || normalized === 'shell') {
          return highlightBashLine(line);
        }
        return escapeHtml(line);
      })
      .join('\n');
  }

  function renderCodeLines(code, lang = 'kotlin', activeLines = [], tone = 'active') {
    const lineSet = new Set(activeLines);
    const toneClass = tone === 'danger' ? 'is-danger' : tone === 'warn' ? 'is-warn' : 'is-active';
    const lines = String(code || '').replace(/\r\n/g, '\n').split('\n');
    return lines
      .map((line, idx) => {
        const num = idx + 1;
        const highlighted = highlightCode(line, lang);
        const cls = lineSet.has(num) ? `code-line ${toneClass}` : 'code-line';
        return `<div class="${cls}"><span class="code-ln">${num}</span><span class="code-text">${highlighted || ' '}</span></div>`;
      })
      .join('');
  }

  window.afsmHighlight = {
    escapeHtml,
    highlightCode,
    renderCodeLines,
  };
})();
