/* Shared section navigation and the native More Research disclosure. */
(() => {
  'use strict';

  function initializeNavigation() {
    const ids = ['abstract', 'motivation', 'explore', 'method', 'results', 'analysis', 'bibtex'];
    const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
    const links = [...document.querySelectorAll('.nav-links a[href^="#"], .section-nav a[href^="#"]')];
    const navigation = document.querySelector('.site-nav');
    let frame = 0;
    let activeId;

    function update() {
      frame = 0;
      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      const navRect = navigation?.getBoundingClientRect();
      const navStyle = navigation ? getComputedStyle(navigation) : null;
      const fixedNavigation = navStyle && (navStyle.position === 'sticky' || navStyle.position === 'fixed');
      const navBottom = fixedNavigation && navRect.bottom > 0 ? navRect.bottom : 0;
      let nextId = '';

      // Read every section on each scheduled frame: long sections remain current,
      // and inserted figures or a resized animation cannot leave stale offsets.
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (!rect.height) continue;
        const anchorOffset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        const activationLine = Math.max(anchorOffset, navBottom + 16);
        if (rect.top <= activationLine + 2) nextId = section.id;
      }

      // A short final section may never reach the activation line before the
      // document ends. Select it when the reader reaches the page bottom.
      const scroller = document.scrollingElement || document.documentElement;
      const atBottom = scroller.scrollTop > 0 &&
        Math.ceil(scroller.scrollTop + viewportHeight) >= scroller.scrollHeight - 3;
      const lastSection = sections[sections.length - 1];
      if (atBottom && lastSection && lastSection.getBoundingClientRect().top < viewportHeight) {
        nextId = lastSection.id;
      }

      if (nextId === activeId) return;
      activeId = nextId;
      for (const link of links) {
        const active = Boolean(activeId) && link.hash === `#${activeId}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    window.addEventListener('load', scheduleUpdate);
    document.addEventListener('load', scheduleUpdate, true);

    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(scheduleUpdate);
      [document.body, navigation, ...sections].filter(Boolean).forEach(element => observer.observe(element));
    }
    if (document.fonts?.ready) document.fonts.ready.then(scheduleUpdate);
    scheduleUpdate();

    const dropdowns = [...document.querySelectorAll('details.research-dropdown, .research-dropdown details')];
    for (const dropdown of dropdowns) {
      dropdown.querySelector('.research-close')?.addEventListener('click', () => {
        dropdown.open = false;
        dropdown.querySelector('summary').focus({ preventScroll: true });
      });
      dropdown.addEventListener('focusout', event => {
        if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) dropdown.open = false;
      });
    }
    document.addEventListener('click', event => {
      if (!(event.target instanceof Node)) return;
      for (const dropdown of dropdowns) {
        if (!dropdown.open) continue;
        const inside = dropdown.contains(event.target);
        const selectedLink = event.target instanceof Element && event.target.closest('a[href]');
        if (!inside || selectedLink) dropdown.open = false;
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      for (const dropdown of dropdowns) {
        if (!dropdown.open) continue;
        const ownsFocus = dropdown.contains(document.activeElement);
        dropdown.open = false;
        if (ownsFocus) {
          dropdown.querySelector('summary')?.focus({ preventScroll: true });
          event.preventDefault();
        }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initializeNavigation, { once: true });
  else initializeNavigation();
})();
