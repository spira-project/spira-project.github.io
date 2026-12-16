/* Hover geometry is normalized to the original figure, independent of preview resolution. */
(() => {
  'use strict';
  const manifest = { ...window.SPIRA_FIGURE_REGIONS, ...window.SPIRA_CONTEXT_FIGURE_REGIONS };
  if (!manifest) return;
  // One short, curated phrase per caption. These exact substrings retain the
  // source wording and reuse the Abstract's shared gradient-text styling.
  const readoutEmphasis = {
    1: {
      $intro: 'matched predictive effects',
      'teaser-source': 'patient-specific anatomy',
      'teaser-prefix': 'usefulness can differ',
      'teaser-source-dominant': 'little prefix correction',
      'teaser-prefix-beneficial': 'target-specific ambiguity',
      'teaser-helpful-correction': 'retention of useful correction',
      'teaser-harmful-correction': 'utility-aware retraction'
    },
    2: {
      $intro: 'matched effects do not determine target utility',
      'motivation-without-prefix': 'source-only distribution',
      'motivation-with-prefix': 'lowers token prediction error',
      'motivation-subjects-improved': '91.9% of held-out subjects',
      'motivation-average-reduction': '4.9%',
      'motivation-regional-map': 'spatially uneven',
      'motivation-large-benefit': 'larger local reduction',
      'motivation-little-benefit': 'little extra benefit',
      'motivation-observed-concentration': '53.2% of positive error reduction',
      'motivation-uniform-reference': 'uniform-benefit reference',
      'motivation-matched-band': '45th–55th percentile range',
      'motivation-worsening-box': 'Negative GT log-likelihood changes',
      'motivation-neutral-box': 'neutral range around zero',
      'motivation-improving-box': 'Positive GT log-likelihood changes',
      'motivation-composition-worsening': '29.3% reduce true-target likelihood',
      'motivation-composition-neutral': '30.7%',
      'motivation-composition-improving': '40.0%',
      'motivation-within-subject-mixture': 'All 248 eligible subjects',
      'motivation-example-a': '−0.255',
      'motivation-example-b': '0.037',
      'motivation-example-c': '0.271'
    },
    5: {
      $intro: 'Target alignment',
      'utility-share-retain': 'retains the entire prefix correction',
      'utility-share-partial': 'partially removed',
      'utility-share-retract': 'return to source-only prediction',
      'regret-retain': 'maximal zero-regret oracle',
      'regret-partial': 'maximal safe s*',
      'regret-retract': 'along the full path',
      'confidence-retain': '44.4% to 39.8%',
      'confidence-partial': '11.3% to 13.5%',
      'confidence-retract': '44.3% to 46.7%'
    },
    6: {
      $intro: 'free-running generation',
      'gain-brats-source': 'selective retention',
      'gain-brats-global': 'SPIRA’s adaptive gate',
      'gain-brats-effect': 'predictive effect alone is insufficient',
      'gain-brats-spira': '6.8%',
      'gain-brats-oracle': 'zero local regret',
      'gain-brats-minloss': 'less free-running gain',
      'gain-synthrad-source': 'selective retention',
      'gain-synthrad-global': 'SPIRA’s adaptive gate',
      'gain-synthrad-effect': 'predictive effect alone is insufficient',
      'gain-synthrad-spira': '6.1%',
      'gain-synthrad-oracle': 'zero local regret',
      'gain-synthrad-minloss': 'less free-running gain',
      'gain-autopet-source': 'selective retention',
      'gain-autopet-global': 'SPIRA’s adaptive gate',
      'gain-autopet-effect': 'predictive effect alone is insufficient',
      'gain-autopet-spira': '5.7%',
      'gain-autopet-oracle': 'zero local regret',
      'gain-autopet-minloss': 'less free-running gain',
      'oracle-kl-full': '0.0311 nats per factor',
      'oracle-kl-source': '0.0423 nats per factor',
      'oracle-kl-global': '0.0210 nats per factor',
      'oracle-kl-effect': '0.0148 nats per factor',
      'oracle-kl-spira': '0.0060 nats per factor',
      'decisions-effect': '3.4%',
      'decisions-spira': '7.7%',
      'actionability-oracle': 'greater room for selective retraction',
      'actionability-spira': '2.81% to 8.97%',
      'actionability-effect': '1.51% to 2.77%',
      'actionability-extra-gain': '1.48 percentage points'
    }
  };
  function setReadoutText(node, text, figure, regionId = '$intro') {
    const phrase = readoutEmphasis[figure]?.[regionId];
    const index = phrase ? text.indexOf(phrase) : -1;
    node.replaceChildren();
    if (index < 0) {
      node.append(document.createTextNode(text));
      return;
    }
    const emphasis = document.createElement('strong');
    emphasis.className = 'gradient-text';
    emphasis.textContent = phrase;
    node.append(
      document.createTextNode(text.slice(0, index)),
      emphasis,
      document.createTextNode(text.slice(index + phrase.length))
    );
  }
  const NS = 'http://www.w3.org/2000/svg';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let serial = 0;
  const svg = (tag, attrs = {}) => {
    const node = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };
  const html = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const box = ([x, y, width, height], attrs = {}) => svg('rect', { x, y, width, height, ...attrs });
  const path = points => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const button = (text, handler) => {
    const node = html('button', 'analysis-action', text);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  };
  const dialog = html('dialog', 'analysis-explorer');
  dialog.setAttribute('aria-label', 'Interactive analysis figure');
  document.body.append(dialog);
  let restoreFocus;
  let disposeModal;
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('analysis-explorer-open');
    disposeModal?.();
    dialog.replaceChildren();
    restoreFocus?.focus({ preventScroll: true });
  });
  let backdropDown = false;
  dialog.addEventListener('pointerdown', event => { backdropDown = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdropDown && event.target === dialog) dialog.close();
  });

  function build(meta, image, originalURL, expanded = false) {
    const uid = `analysis-${++serial}`;
    const root = html('div', 'analysis-interactive');
    root.dataset.figure = meta.figure;
    root.style.setProperty('--analysis-ratio', meta.width / meta.height);
    const toolbar = html('div', 'analysis-toolbar');
    const actions = html('div', 'analysis-actions');
    const original = html('a', 'analysis-action', 'Original ↗');
    original.href = originalURL;
    original.target = '_blank';
    original.rel = 'noopener';
    original.setAttribute('aria-label', `Open original Figure ${meta.figure}`);
    actions.append(original);
    if (expanded) {
      const close = button('Close ×', () => dialog.close());
      close.setAttribute('aria-label', 'Close interactive figure');
      actions.append(close);
    } else {
      const expand = button('Expand ↗', () => {
        if (dialog.open) return;
        restoreFocus = expand;
        const detail = new Image(meta.width, meta.height);
        detail.alt = image.alt;
        detail.decoding = 'async';
        detail.src = image.currentSrc || image.src;
        const modal = build(meta, detail, originalURL, true);
        disposeModal = modal.dispose;
        dialog.replaceChildren(modal.root);
        dialog.setAttribute('aria-label', `Explore Figure ${meta.figure}`);
        dialog.style.setProperty('--analysis-modal-width', meta.height > meta.width * .8 ? '770px' : '1250px');
        document.documentElement.classList.add('analysis-explorer-open');
        dialog.showModal();
        window.SPIRA_SHOW_ORIGINAL(detail, originalURL);
        dialog.querySelector('[aria-label="Close interactive figure"]').focus();
      });
      expand.setAttribute('aria-label', `Expand interactive Figure ${meta.figure}`);
      actions.append(expand);
    }
    toolbar.append(actions);
    root.append(toolbar);
    const scroller = html('div', 'analysis-canvas-scroll');
    const stage = html('div', 'analysis-stage');
    image.draggable = false;
    stage.append(image);
    const overlay = svg('svg', { viewBox: '0 0 1000 1000', preserveAspectRatio: 'none', class: 'analysis-overlay', role: 'group', 'aria-label': `Figure ${meta.figure} interactive regions. Arrow keys select a region; Enter pins it; Escape clears the selection.` });
    const defs = svg('defs');
    const shade = svg('g', { class: 'analysis-shade', 'aria-hidden': 'true' });
    const shadeRects = [...(meta.shadeRects || []), ...meta.regions.filter(region => region.rect).map(region => region.rect)];
    shadeRects.forEach(rect => shade.append(box(rect, { fill: '#fff' })));
    const hits = svg('g');
    const highlight = svg('g', { class: 'analysis-highlight', 'aria-hidden': 'true' });
    overlay.append(defs, shade, hits, highlight);
    stage.append(overlay);
    scroller.append(stage);
    root.append(scroller);

    const readout = html('div', 'analysis-readout');
    readout.id = `${uid}-readout`;
    readout.setAttribute('aria-live', 'polite');
    readout.setAttribute('aria-atomic', 'true');
    const title = html('strong', 'analysis-readout-title');
    const detail = html('p', 'analysis-readout-detail');
    readout.append(title, detail);
    root.append(readout);

    let hovered = null, focused = null, pinned = null, shown;
    const targets = [];
    const masks = new Map();
    meta.regions.forEach((region, index) => {
      const maskId = `${uid}-mask-${index}`;
      const mask = svg('mask', { id: maskId, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1000, height: 1000, 'mask-type': 'alpha' });
      if (region.rect) mask.append(box(region.rect, { fill: '#fff' }));
      (region.maskRects || []).forEach(rect => mask.append(box(rect, { fill: '#fff' })));
      (region.paths || []).forEach(points => mask.append(svg('path', { d: path(points), fill: 'none', stroke: '#fff', 'stroke-width': region.maskWidth || 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })));
      // Preserve complete markers on the wide analysis plots. A circular pixel
      // neighborhood needs different x/y radii in the normalized square viewBox.
      if (meta.figure === 5 || meta.figure === 6) {
        const ry = (region.maskWidth || 18) * .8;
        (region.paths || []).filter(points => points.length <= 12).forEach(points =>
          points.forEach(([cx, cy]) => mask.append(svg('ellipse', {
            cx, cy, rx: ry * meta.height / meta.width, ry, fill: '#fff'
          }))));
      }
      defs.append(mask);
      masks.set(region.id, maskId);
      const hit = svg('g', { class: 'analysis-hit', role: 'button', tabindex: index === 0 ? '0' : '-1', 'aria-label': region.label, 'aria-pressed': 'false', 'data-region': region.id });
      if (region.rect) hit.append(box(region.rect));
      (region.hitRects || []).forEach(rect => hit.append(box(rect)));
      (region.paths || []).forEach(points => hit.append(svg('path', { d: path(points) })));
      hit.addEventListener('focus', () => { hovered = null; focused = region.id; render(); });
      hit.addEventListener('blur', () => { focused = null; render(); });
      hit.addEventListener('keydown', event => {
        if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          const delta = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1;
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? targets.length - 1 : (index + delta + targets.length) % targets.length;
          targets.forEach((target, i) => target.setAttribute('tabindex', i === next ? '0' : '-1'));
          targets[next].focus({ preventScroll: true });
          if (expanded) targets[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          pinned = pinned === region.id ? null : region.id;
          render();
        }
      });
      targets.push(hit);
      hits.append(hit);
    });

    function render() {
      const id = hovered || focused || pinned;
      const region = meta.regions.find(item => item.id === id);
      targets.forEach((target, index) => target.setAttribute('aria-pressed', String(meta.regions[index].id === pinned)));
      root.dataset.active = id || '';
      root.dataset.pinned = pinned || '';
      if (shown === id) return;
      shown = id;
      stage.classList.toggle('is-exploring', Boolean(region));
      highlight.replaceChildren();
      highlight.removeAttribute('transform');
      if (!region) {
        title.textContent = '';
        title.hidden = true;
        setReadoutText(detail, meta.intro, meta.figure);
        return;
      }
      title.textContent = region.label;
      title.hidden = false;
      setReadoutText(detail, region.detail, meta.figure, region.id);
      highlight.setAttribute('class', `analysis-highlight ${region.kind === 'line' ? 'is-line' : 'is-tile'}`);
      highlight.append(svg('image', { href: image.currentSrc || image.src, x: 0, y: 0, width: 1000, height: 1000, preserveAspectRatio: 'none', mask: `url(#${masks.get(region.id)})` }));
      if (region.rect) {
        const [x, y, w, h] = region.rect;
        highlight.append(box(region.rect, { fill: 'none', stroke: region.color || '#706bb2', 'stroke-width': 1.8, 'vector-effect': 'non-scaling-stroke' }));
        const scale = reduced.matches ? 1 : region.kind === 'tile' ? 1.025 : 1.04;
        const cx = x + w / 2, cy = y + h / 2;
        highlight.setAttribute('transform', `translate(${cx * (1 - scale)} ${cy * (1 - scale)}) scale(${scale})`);
      }
    }

    // Resolve the nearest line in screen pixels, so overlapping SVG hit paths
    // cannot steal a neighboring series simply because they appear later in DOM.
    function regionAt(event) {
      const bounds = stage.getBoundingClientRect();
      const px = event.clientX - bounds.left, py = event.clientY - bounds.top;
      const x = px / bounds.width * 1000, y = py / bounds.height * 1000;
      const contains = ([rx, ry, rw, rh]) => x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;
      const rectangle = meta.regions.find(region => region.rect && contains(region.rect) || region.hitRects?.some(contains));
      if (rectangle) return rectangle.id;
      let distance = 11, nearest = null;
      meta.regions.forEach(region => (region.paths || []).forEach(points => {
        for (let i = 1; i < points.length; i++) {
          const ax = points[i - 1][0] / 1000 * bounds.width, ay = points[i - 1][1] / 1000 * bounds.height;
          const bx = points[i][0] / 1000 * bounds.width, by = points[i][1] / 1000 * bounds.height;
          const dx = bx - ax, dy = by - ay;
          const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
          const d = Math.hypot(px - ax - t * dx, py - ay - t * dy);
          if (d < distance) { distance = d; nearest = region.id; }
        }
      }));
      return nearest;
    }
    stage.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      hovered = regionAt(event);
      render();
    });
    stage.addEventListener('pointerleave', () => { hovered = null; render(); });
    stage.addEventListener('click', event => {
      // Pin the curve already under the pointer. MouseEvent coordinates can be
      // rounded to integers, unlike PointerEvent, near almost overlapping lines.
      const id = hovered || regionAt(event);
      pinned = pinned === id ? null : id;
      hovered = null;
      focused = null;
      shown = undefined;
      render();
    });
    function clear() { hovered = focused = pinned = null; shown = undefined; render(); }
    image.addEventListener('load', () => {
      highlight.querySelector('image')?.setAttribute('href', image.currentSrc || image.src);
    });
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && (hovered || focused || pinned)) {
        event.preventDefault();
        event.stopPropagation();
        clear();
      }
    });
    const motionChanged = () => { shown = undefined; render(); };
    reduced.addEventListener('change', motionChanged);
    // Initialize with the default caption even though there is no active region.
    shown = undefined;
    render();
    return { root, dispose: () => reduced.removeEventListener('change', motionChanged) };
  }

  // Build the controls without waiting for lazy media. Width and height in the
  // document describe the source PNG, even when the browser selects a preview.
  window.SPIRA_ENHANCE_FIGURE = (slot, image) => {
    const key = slot.dataset.image;
    const meta = manifest[key];
    if (!meta || +image.getAttribute('width') !== meta.width || +image.getAttribute('height') !== meta.height) return false;
    const component = build(meta, image, slot.href);
    component.root.dataset.image = key;
    component.root.dataset.interactive = 'true';
    slot.replaceWith(component.root);
    return true;
  };
})();
