(() => {
  'use strict';
  const data = window.SPIRA_ABLATION;
  const table = document.getElementById('ablation-table');
  if (!data?.datasets?.length || !table) return;

  const datasetTabs = document.getElementById('ablation-dataset-tabs');
  const taskTabs = document.getElementById('ablation-task-tabs');
  const body = document.getElementById('ablation-body');
  const caption = document.getElementById('ablation-caption');
  const announcement = document.getElementById('ablation-announcement');
  const methods = new Map(data.methods.map(method => [method.id, method]));
  let dataset = data.datasets[0];

  function makeCell(tag, text, className = '') {
    const cell = document.createElement(tag);
    cell.textContent = text;
    if (className) cell.className = className;
    return cell;
  }

  function makeButton(label, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-controls', 'ablation-table');
    button.addEventListener('click', onClick);
    return button;
  }

  function renderTable(task) {
    taskTabs.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.task === task.id));
    });
    const ranks = data.metrics.map((metric, index) =>
      [...new Set(task.rows.map(row => row.values[index]))]
        .sort((a, b) => metric.direction === 'up' ? b - a : a - b)
    );
    body.replaceChildren();
    let previousGroup = '';
    task.rows.forEach((row, rowIndex) => {
      const method = methods.get(row.method);
      if (method.group !== previousGroup) {
        const group = document.createElement('tr');
        group.className = 'group-row';
        const heading = makeCell('th', method.group);
        heading.colSpan = 5;
        heading.scope = 'row';
        group.append(heading);
        body.append(group);
      }
      previousGroup = method.group;

      const tr = document.createElement('tr');
      tr.dataset.method = row.method;
      tr.className = `data-row${rowIndex % 2 === 0 ? ' is-striped' : ''}${row.method === 'spira' ? ' ours' : ''}`;
      const heading = makeCell('th', method.label);
      heading.scope = 'row';
      if (row.method === 'spira') {
        const badge = document.createElement('span');
        badge.className = 'ours-tag';
        badge.textContent = 'Ours';
        heading.append(badge);
      }
      tr.append(heading);
      row.values.forEach((value, index) => {
        const rankClass = value === ranks[index][0] ? 'best' : value === ranks[index][1] ? 'second' : '';
        const cell = makeCell('td', value.toFixed(data.metrics[index].decimals), rankClass);
        if (rankClass) cell.setAttribute('aria-label', `${cell.textContent}, ${rankClass === 'best' ? 'best' : 'second best'}`);
        tr.append(cell);
      });
      body.append(tr);
    });
    const title = `${dataset.label} · ${task.label}`;
    caption.textContent = title;
    announcement.textContent = `Showing ablation results for ${title}. Six variants and four metrics.`;
  }

  function selectDataset(next) {
    dataset = next;
    datasetTabs.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.dataset === dataset.id));
    });
    taskTabs.replaceChildren();
    dataset.tasks.forEach(task => {
      const button = makeButton(task.label, () => renderTable(task));
      button.dataset.task = task.id;
      taskTabs.append(button);
    });
    renderTable(dataset.tasks[0]);
  }

  datasetTabs.replaceChildren();
  data.datasets.forEach(item => {
    const button = makeButton(item.label, () => selectDataset(item));
    button.dataset.dataset = item.id;
    datasetTabs.append(button);
  });
  selectDataset(dataset);
})();
