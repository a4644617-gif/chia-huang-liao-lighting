const filters = document.querySelector('#project-filters');
const projects = Array.from(document.querySelectorAll('#project-grid [data-category]'));
const status = document.querySelector('#filter-status');
const resetCategory = document.querySelector('#reset-category');

if (filters && status && projects.length) {
  const types = ['全部', ...new Set(projects.map(project => project.dataset.category))];
  const categoryKey = 'liao-portfolio-category';
  let selected = '全部';
  try {
    const saved = sessionStorage.getItem(categoryKey);
    if (types.includes(saved)) selected = saved;
  } catch {
    // Filtration still works when browser storage is disabled.
  }

  const buttons = types.map(type => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = type;
    button.setAttribute('aria-controls', 'project-grid');
    button.addEventListener('click', () => {
      selectType(type);
      try {
        sessionStorage.setItem(categoryKey, type);
      } catch {
        // Current filters do not depend on browser storage.
      }
    });
    return button;
  });

  function selectType(type) {
    let count = 0;
    for (const project of projects) {
      project.hidden = type !== '全部' && project.dataset.category !== type;
      if (!project.hidden) count += 1;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.textContent === type));
    }
    if (resetCategory) resetCategory.hidden = type === '全部';
    status.textContent = type + '，共 ' + count + ' 個專案';
  }

  resetCategory?.addEventListener('click', () => {
    buttons[0].click();
    buttons[0].focus({ preventScroll: true });
  });
  filters.append(...buttons);
  selectType(selected);
  filters.hidden = false;
}
