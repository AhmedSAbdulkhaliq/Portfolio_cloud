/**
 * Local Portfolio Terminal Simulator
 * Supports: help, about, skills, projects, aws, contact, clear + command history.
 */
(function () {
  'use strict';

  var history = [];
  var historyIdx = -1;
  var typingTimer = 0;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function appendLine(container, text, className) {
    var div = document.createElement('div');
    div.className = 'terminal-entry' + (className ? ' ' + className : '');
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
  }

  function renderWelcome(container) {
    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    container.innerHTML = '';
    appendLine(
      container,
      lang === 'ar'
        ? "محاكي الطرفية المحلي — اكتب 'help' لعرض الأوامر المتاحة."
        : "AWS Cloud Portfolio CLI Simulator — Type 'help' to view available commands.",
      'terminal-ok'
    );
  }

  function runCommand(rawInput) {
    var output = document.getElementById('terminalOutput');
    var inputEl = document.getElementById('terminalInput');
    if (!output) return;

    var trimmed = String(rawInput || '').trim();
    if (!trimmed) return;

    window.clearTimeout(typingTimer);

    history.push(trimmed);
    historyIdx = history.length;

    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var result = window.PortfolioLogic.executeTerminalCommand(trimmed, lang);

    if (result.type === 'clear') {
      output.innerHTML = '';
      if (inputEl) inputEl.value = '';
      return;
    }

    appendLine(output, 'cloudsec@portfolio:~$ ' + trimmed, 'terminal-cmd-echo');

    var cls = result.type === 'error' ? 'terminal-err' : '';

    if (prefersReducedMotion() || result.lines.length <= 1) {
      for (var i = 0; i < result.lines.length; i += 1) {
        appendLine(output, result.lines[i], cls);
      }
    } else {
      var lineIndex = 0;
      function revealNextLine() {
        if (lineIndex >= result.lines.length) return;
        appendLine(output, result.lines[lineIndex], cls);
        lineIndex += 1;
        if (lineIndex < result.lines.length) {
          typingTimer = window.setTimeout(revealNextLine, 26);
        }
      }
      revealNextLine();
    }

    if (inputEl) inputEl.value = '';
  }

  function initTerminal() {
    var output = document.getElementById('terminalOutput');
    var form = document.getElementById('terminalForm');
    var input = document.getElementById('terminalInput');
    if (!output || !form || !input) return;

    renderWelcome(output);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      runCommand(input.value);
    });

    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (history.length > 0) {
          historyIdx = Math.max(0, historyIdx - 1);
          input.value = history[historyIdx] || '';
        }
      } else if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (history.length > 0) {
          historyIdx = Math.min(history.length, historyIdx + 1);
          input.value = historyIdx < history.length ? history[historyIdx] : '';
        }
      }
    });

    var quickBtns = document.querySelectorAll('[data-term-cmd]');
    for (var i = 0; i < quickBtns.length; i += 1) {
      quickBtns[i].addEventListener('click', function () {
        var cmd = this.getAttribute('data-term-cmd');
        if (cmd) {
          runCommand(cmd);
          input.focus();
        }
      });
    }

    window.addEventListener('portfolio:language-changed', function () {
      if (history.length === 0) {
        renderWelcome(output);
      }
    });
  }

  window.PortfolioTerminal = {
    initTerminal: initTerminal,
    runCommand: runCommand,
  };
})();
