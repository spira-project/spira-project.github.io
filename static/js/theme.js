// Apply a saved choice before painting the header. New visitors start in light mode.
(() => {
  'use strict';
  const key = 'spira.theme';
  const root = document.documentElement;
  const color = document.querySelector('meta[name="theme-color"]');

  function apply(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    color.content = dark ? '#090c13' : '#ffffff';
  }

  try {
    apply(localStorage.getItem(key) === 'dark');
  } catch { /* Keep the HTML default when storage is unavailable. */ }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    function updateLabel() {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      toggle.title = `Switch to ${next} mode`;
      toggle.setAttribute('aria-label', toggle.title);
    }
    updateLabel();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      apply(root.dataset.theme !== 'dark');
      updateLabel();
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Session only. */ }
    });
  });
})();
