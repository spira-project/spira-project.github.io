(() => {
  'use strict';
  // Count one badge load per visit to the published page, never on local previews.
  const badge = document.querySelector('.visitor-count img');
  if (badge) {
    const url = new URL(badge.dataset.src);
    if (location.hostname !== 'spira-project.github.io' || !/^\/(index\.html)?$/.test(location.pathname)) {
      url.searchParams.set('query_only', 'true');
    }
    badge.addEventListener('load', () => { badge.hidden = false; }, { once: true });
    // A slow third-party counter must not hold the page's load event open.
    const requestCount = () => { badge.src = url.href; };
    if (document.readyState === 'complete') requestCount();
    else window.addEventListener('load', requestCount, { once: true });
  }

  const config = window.SPIRA_CONFIG || {};
  document.querySelectorAll('[data-resource]').forEach(link => {
    const url = config.resources?.[link.dataset.resource];
    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('aria-disabled');
      link.removeAttribute('title');
    } else {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
    }
  });

  const data = window.SPIRA_RESULTS;
  if (data) {
    let dataset = data.datasets[0];
    const rememberedTasks = new Map();
    const datasetTabs = document.getElementById('dataset-tabs');
    const taskTabs = document.getElementById('task-tabs');
    const metrics = data.metrics;
    const methodMap = new Map(data.methods.map(method => [method.id, method]));
    const makeButton = (label, onClick) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-controls', 'results-table');
      button.addEventListener('click', onClick);
      return button;
    };
    const makeCell = (tag, value, className = '') => {
      const cell = document.createElement(tag);
      cell.textContent = value;
      if (className) cell.className = className;
      return cell;
    };
    function renderTable(task) {
      rememberedTasks.set(dataset.id, task.id);
      taskTabs.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.task === task.id)));
      const rank = metrics.map((metric, index) => [...new Set(task.rows.map(row => row.values[index]))].sort((a, b) => metric.direction === 'up' ? b - a : a - b));
      const body = document.getElementById('results-body');
      body.replaceChildren();
      let previousGroup = '';
      for (const row of task.rows) {
        const method = methodMap.get(row.method);
        if (method.group !== previousGroup) {
          const groupRow = document.createElement('tr');
          groupRow.className = 'group-row';
          const heading = makeCell('th', method.group);
          heading.colSpan = 5;
          heading.scope = 'row';
          groupRow.append(heading);
          body.append(groupRow);
        }
        previousGroup = method.group;
        const tr = document.createElement('tr');
        tr.dataset.method = row.method;
        tr.className = `data-row${task.rows.indexOf(row) % 2 === 0 ? ' is-striped' : ''}${row.method === 'spira' ? ' ours' : ''}`;
        const heading = makeCell('th', method.label);
        heading.scope = 'row';
        if (row.method === 'spira') {
          const badge = document.createElement('span');
          badge.className = 'ours-tag';
          badge.textContent = 'Ours';
          heading.append(badge);
        }
        tr.append(heading);
        row.values.forEach((value, i) => {
          const className = value === rank[i][0] ? 'best' : value === rank[i][1] ? 'second' : '';
          const cell = makeCell('td', value.toFixed(metrics[i].decimals), className);
          if (className) cell.setAttribute('aria-label', `${cell.textContent}, ${className === 'best' ? 'best' : 'second best'}`);
          tr.append(cell);
        });
        body.append(tr);
      }
      const deltaRow = document.createElement('tr');
      const deltaHeading = makeCell('th', 'Δ vs. best external');
      deltaHeading.scope = 'row';
      deltaRow.append(deltaHeading);
      task.delta.forEach((value, i) => deltaRow.append(makeCell('td', `${metrics[i].direction === 'up' ? '+' : '−'}${Math.abs(value).toFixed(metrics[i].decimals)}`)));
      document.getElementById('results-foot').replaceChildren(deltaRow);
      const title = `${dataset.label} · ${task.label}`;
      document.getElementById('results-caption').textContent = title;
      document.getElementById('table-announcement').textContent = `Showing ${title}. Eight methods and four metrics.`;
    }
    function selectDataset(next) {
      dataset = next;
      datasetTabs.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.dataset === dataset.id)));
      taskTabs.replaceChildren();
      for (const task of dataset.tasks) {
        const button = makeButton(task.label, () => renderTable(task));
        button.dataset.task = task.id;
        taskTabs.append(button);
      }
      renderTable(dataset.tasks.find(task => task.id === rememberedTasks.get(dataset.id)) || dataset.tasks[0]);
    }
    for (const item of data.datasets) {
      const button = makeButton(item.label, () => selectDataset(item));
      button.dataset.dataset = item.id;
      datasetTabs.append(button);
    }
    selectDataset(dataset);
  }

  const frame = document.getElementById('method-animation');
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.data?.type !== 'spira-animation-resize') return;
    const height = Number(event.data.height);
    if (Number.isFinite(height) && height > 0) frame.style.height = `${Math.min(1800, Math.max(280, Math.ceil(height)))}px`;
  });

  const lightbox = document.getElementById('image-lightbox');
  let lastFigure = null;
  function closeLightbox() { lightbox.close(); }
  lightbox.querySelector('button').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  lightbox.addEventListener('close', () => { document.body.style.overflow = ''; lastFigure?.focus({ preventScroll: true }); });
  // Keep the preview visible while a requested high-resolution PNG downloads.
  window.SPIRA_SHOW_ORIGINAL = async (image, url) => {
    const preview = image.src;
    if (preview === url) return;
    try { await image.decode(); } catch { /* The original can still load. */ }
    if (!image.isConnected || !image.closest('dialog[open]')) return;
    image.addEventListener('error', () => { image.src = preview; }, { once: true });
    image.src = url;
  };

  document.querySelectorAll('a[data-image]').forEach(slot => {
    const image = slot.querySelector('img');
    const original = slot.href;
    const fallback = () => {
      image.removeAttribute('srcset');
      image.src = original;
    };
    if (image.complete && !image.naturalWidth) fallback();
    else image.addEventListener('error', fallback, { once: true });
    if (window.SPIRA_ENHANCE_FIGURE?.(slot, image)) return;
    slot.setAttribute('role', 'button');
    slot.setAttribute('aria-haspopup', 'dialog');
    slot.setAttribute('aria-label', `Expand figure: ${image.alt}`);
    slot.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      lastFigure = slot;
      const expanded = new Image();
      expanded.alt = image.alt;
      expanded.decoding = 'async';
      expanded.src = image.currentSrc || image.src;
      lightbox.querySelector('img').replaceWith(expanded);
      lightbox.querySelector('p').textContent = slot.closest('figure')?.querySelector('figcaption')?.textContent || '';
      lightbox.showModal();
      window.SPIRA_SHOW_ORIGINAL(expanded, original);
      document.body.style.overflow = 'hidden';
    });
    slot.addEventListener('keydown', event => {
      if (event.key === ' ') { event.preventDefault(); slot.click(); }
    });
  });
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.paper-figure img[loading="lazy"]').forEach(image => { image.loading = 'eager'; });
  });

  const citation = (config.bibtex || '').trim();
  const copy = document.getElementById('copy-bibtex');
  const copyLabel = copy.querySelector('[data-copy-label]');
  if (citation) {
    document.getElementById('bibtex-code').textContent = citation;
    document.getElementById('bibtex-empty').hidden = true;
    copy.disabled = false;
  }
  copy.addEventListener('click', async () => {
    if (!citation || copy.disabled) return;
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(citation);
      copyLabel.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('bibtex-code'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyLabel.textContent = 'Selected · press Ctrl/Cmd+C';
    }
    window.setTimeout(() => { copyLabel.textContent = 'Copy'; }, 2500);
  });

})();
