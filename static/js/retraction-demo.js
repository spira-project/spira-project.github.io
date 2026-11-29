(() => {
  'use strict';

  function initializeRetractionDemo() {
    const root = document.querySelector('.retraction-demo');
    if (!root) return;
    const slider = root.querySelector('#retraction-slider');
    if (!slider) return;

    const elements = Object.fromEntries([
      'retraction-value', 'retained-value', 'retracted-value',
      'retained-coefficient', 'prediction-point', 'prediction-label',
      'retained-segment', 'retracted-segment', 'retained-meter',
      'retracted-meter', 'retraction-description'
    ].map(id => [id, root.querySelector(`#${id}`)]));
    if (Object.values(elements).some(element => !element)) return;
    const imageCases = [...root.querySelectorAll('.retraction-case')]
      .map((caseElement, index) => ({
        label: caseElement.dataset.case || String(index + 1),
        output: caseElement.querySelector('[data-retraction-output]'),
        overlay: caseElement.querySelector('[data-prefix-overlay]')
      }))
      .filter(imageCase => imageCase.output && imageCase.overlay);

    function update() {
      const parsed = Number.parseFloat(slider.value);
      const s = Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0.5;
      const retained = 1 - s;
      const retainedPercent = Math.round(retained * 100);
      const retractedPercent = Math.round(s * 100);
      const x = 60 + retained * 480;

      slider.value = s.toFixed(2);
      slider.setAttribute('aria-valuetext',
        `${s.toFixed(2)}: retain ${retainedPercent}% and retract ${retractedPercent}% of the prefix correction`);
      elements['retraction-value'].textContent = s.toFixed(2);
      elements['retained-value'].textContent = `${retainedPercent}%`;
      elements['retracted-value'].textContent = `${retractedPercent}%`;
      elements['retained-coefficient'].textContent = retained.toFixed(2);
      elements['prediction-point'].setAttribute('cx', String(x));
      elements['prediction-label'].setAttribute('x', String(x));
      elements['retained-segment'].setAttribute('x2', String(x));
      elements['retracted-segment'].setAttribute('x1', String(x));
      elements['retained-segment'].style.opacity = retained === 0 ? '0' : '1';
      elements['retracted-segment'].style.opacity = s === 0 ? '0' : '1';
      elements['retained-meter'].style.width = `${retainedPercent}%`;
      elements['retracted-meter'].style.width = `${retractedPercent}%`;
      // Steepen only the illustrative image crossfade. The actual logit path,
      // equation and retained/retracted ratios remain linear in 1 - s.
      const displayWeight = retained ** 2 / (retained ** 2 + s ** 2);
      imageCases.forEach(imageCase => {
        imageCase.overlay.style.opacity = String(displayWeight);
        imageCase.output.setAttribute('aria-label',
          `Case ${imageCase.label}: simulated output at s=${s.toFixed(2)}`);
      });

      elements['retraction-description'].textContent = s === 0
        ? 'Keep the full prefix correction.'
        : s === 1
          ? 'Return to the source-only prediction.'
          : s === 0.5
            ? 'Keep half of the prefix correction.'
            : `Keep ${retainedPercent}% of the prefix correction.`;
    }

    update();
    slider.disabled = false;
    slider.addEventListener('input', update);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeRetractionDemo, { once: true });
  } else {
    initializeRetractionDemo();
  }
})();
