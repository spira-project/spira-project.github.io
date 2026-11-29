(() => {
  'use strict';

  function initializeViewers() {
    document.querySelectorAll('.qualitative-viewer').forEach(viewer => {
      const tablist = viewer.querySelector('.qualitative-tabs[role="tablist"]');
      if (!tablist) return;

      const panelById = new Map(
        [...viewer.querySelectorAll('.qualitative-panel[id]')]
          .filter(panel => panel.closest('.qualitative-viewer') === viewer)
          .map(panel => [panel.id, panel])
      );
      const tabs = [...tablist.querySelectorAll('button[role="tab"]')]
        .filter(tab => tab.closest('.qualitative-viewer') === viewer
          && panelById.has(tab.getAttribute('aria-controls'))
          && !tab.disabled && tab.getAttribute('aria-disabled') !== 'true');
      if (!tabs.length) return;

      function activate(selectedTab, moveFocus = false) {
        tabs.forEach(tab => {
          const selected = tab === selectedTab;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          panelById.get(tab.getAttribute('aria-controls')).hidden = !selected;
        });
        if (moveFocus) selectedTab.focus({ preventScroll: true });
      }

      tabs.forEach((tab, index) => {
        tab.type = 'button';
        tab.addEventListener('click', event => {
          event.preventDefault();
          activate(tab);
        });
        tab.addEventListener('keydown', event => {
          let nextIndex;
          switch (event.key) {
            case 'ArrowLeft': nextIndex = (index - 1 + tabs.length) % tabs.length; break;
            case 'ArrowRight': nextIndex = (index + 1) % tabs.length; break;
            case 'Home': nextIndex = 0; break;
            case 'End': nextIndex = tabs.length - 1; break;
            default: return;
          }
          event.preventDefault();
          activate(tabs[nextIndex], true);
        });
      });

      activate(tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeViewers, { once: true });
  } else {
    initializeViewers();
  }
})();
