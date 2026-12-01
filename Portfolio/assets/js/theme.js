/**
 * Dark / Light Theme Switcher
 * Persists preference in localStorage and syncs theme toggle label/icon.
 */
(function () {
  'use strict';

  var currentTheme = 'dark';

  function getSavedTheme() {
    try {
      var saved = localStorage.getItem('aws-portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch (_e) {
      return 'dark';
    }
  }

  function updateThemeButtonLabel() {
    var btn = document.getElementById('themeToggleBtn');
    var labelEl = document.getElementById('themeToggleText');
    var iconSun = document.getElementById('themeIconSun');
    var iconMoon = document.getElementById('themeIconMoon');
    var lang = window.PortfolioI18n ? window.PortfolioI18n.getCurrentLanguage() : 'en';
    var dict = window.PortfolioI18n ? window.PortfolioI18n.TRANSLATIONS[lang] : null;

    if (labelEl && dict) {
      labelEl.textContent = currentTheme === 'dark' ? dict.themeDarkLabel : dict.themeLightLabel;
    }

    if (iconSun && iconMoon) {
      iconSun.style.display = currentTheme === 'dark' ? 'inline-flex' : 'none';
      iconMoon.style.display = currentTheme === 'light' ? 'inline-flex' : 'none';
    }

    if (btn) {
      btn.setAttribute(
        'aria-label',
        currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
      btn.setAttribute('aria-pressed', currentTheme === 'light' ? 'true' : 'false');
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    try {
      localStorage.setItem('aws-portfolio-theme', currentTheme);
    } catch (_e) {
      // Ignore storage errors
    }
    updateThemeButtonLabel();
    window.dispatchEvent(
      new CustomEvent('portfolio:theme-changed', { detail: { theme: currentTheme } })
    );
  }

  function toggleTheme() {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }

  function getCurrentTheme() {
    return currentTheme;
  }

  window.addEventListener('portfolio:language-changed', updateThemeButtonLabel);

  window.PortfolioTheme = {
    getSavedTheme: getSavedTheme,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    getCurrentTheme: getCurrentTheme,
  };
})();
