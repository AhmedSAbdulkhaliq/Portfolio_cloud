/**
 * Main Application Entry Point
 * Coordinates theme, language, Three.js scene, architecture lab, terminal, and interactions.
 */
(function () {
  'use strict';

  function dismissLoader() {
    var loader = document.getElementById('pageLoader');
    if (!loader) return;
    var autostart =
      typeof window.location !== 'undefined' &&
      window.location.search.indexOf('autostart=1') !== -1;
    var reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (autostart || reduced) {
      loader.classList.add('is-hidden');
      return;
    }

    window.setTimeout(function () {
      loader.classList.add('is-hidden');
    }, 260);
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Apply saved language and theme before rendering interactive sections
    if (window.PortfolioI18n) {
      window.PortfolioI18n.applyLanguage(window.PortfolioI18n.getSavedLanguage());
      var langBtn = document.getElementById('langToggleBtn');
      if (langBtn) {
        langBtn.addEventListener('click', window.PortfolioI18n.toggleLanguage);
      }
    }

    if (window.PortfolioTheme) {
      window.PortfolioTheme.applyTheme(window.PortfolioTheme.getSavedTheme());
      var themeBtn = document.getElementById('themeToggleBtn');
      if (themeBtn) {
        themeBtn.addEventListener('click', window.PortfolioTheme.toggleTheme);
      }
    }

    // 2. Initialize core sections
    if (window.PortfolioInteractions) {
      window.PortfolioInteractions.initInteractions();
    }
    if (window.PortfolioArchitecture) {
      window.PortfolioArchitecture.initArchitectureLab();
    }
    if (window.PortfolioTerminal) {
      window.PortfolioTerminal.initTerminal();
    }

    // 3. Initialize 3D Three.js hero & motion effects
    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.initHeroThreeScene();
      window.PortfolioAnimations.initHeroParticles();
      window.PortfolioAnimations.initScrollProgress();
      window.PortfolioAnimations.initScrollRevealAndCounters();
      window.PortfolioAnimations.initDesktopPointerEffects();
    }

    // 4. Render Lucide icons
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // 5. Reveal page cleanly
    dismissLoader();
  });
})();
