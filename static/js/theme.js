// The inline bootstrap already restored the saved choice before first paint.
(() => {
  'use strict';
  const key = 'spira.theme';
  const root = document.documentElement;
  const color = document.querySelector('meta[name="theme-color"]');

  function apply(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    color.content = dark ? '#090c13' : '#ffffff';
  }

  const toggle = document.getElementById('theme-toggle');
  function updateLabel() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    toggle.title = `Switch to ${next} mode`;
    toggle.setAttribute('aria-label', toggle.title);
  }
  apply(root.dataset.theme === 'dark');
  updateLabel();
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    apply(root.dataset.theme !== 'dark');
    updateLabel();
    try { localStorage.setItem(key, root.dataset.theme); } catch { /* Session only. */ }
  });
})();
