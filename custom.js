(function () {
  // 1. Alternador de tema claro / oscuro
  const lightSheet = document.getElementById('theme-light');
  const darkSheet = document.getElementById('theme-dark');
  const toggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (lightSheet) lightSheet.disabled = isDark;
    if (darkSheet) darkSheet.disabled = !isDark;
    document.body.classList.toggle('dark-mode', isDark);
    if (toggleBtn) {
      toggleBtn.textContent = isDark ? '☀️ Modo claro' : '🌙 Modo oscuro';
    }
    localStorage.setItem('docs-theme', theme);
  }

  if (toggleBtn) {
    applyTheme(localStorage.getItem('docs-theme') || 'light');
    toggleBtn.addEventListener('click', function () {
      const nextTheme = darkSheet && darkSheet.disabled ? 'dark' : 'light';
      applyTheme(nextTheme);
    });
  }

  // 2. Tirador para redimensionar el ancho del menú lateral
  const resizer = document.createElement('div');
  resizer.id = 'sidebar-resizer';
  resizer.title = 'Arrastra para ajustar el ancho del menú';
  document.body.appendChild(resizer);

  const minWidth = 220;
  const maxWidth = 520;
  let isResizing = false;

  function applySidebarWidth(width) {
    const clamped = Math.max(minWidth, Math.min(maxWidth, width));
    const sidebar = document.querySelector('.sidebar');
    const content = document.querySelector('.content');
    const toggle = document.querySelector('.sidebar-toggle');

    if (sidebar) sidebar.style.width = clamped + 'px';
    if (content && window.innerWidth > 768) {
      content.style.left = clamped + 'px';
      content.style.width = `calc(100% - ${clamped}px)`;
    }
    if (toggle && window.innerWidth > 768) {
      toggle.style.left = (clamped - 36) + 'px';
    }
    resizer.style.left = clamped + 'px';
    localStorage.setItem('docs-sidebar-width', clamped);
  }

  const savedWidth = parseInt(localStorage.getItem('docs-sidebar-width'), 10);
  if (!Number.isNaN(savedWidth)) {
    setTimeout(() => applySidebarWidth(savedWidth), 150);
  }

  resizer.addEventListener('mousedown', function (e) {
    e.preventDefault();
    isResizing = true;
    resizer.classList.add('resizing');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });

  document.addEventListener('mousemove', function (e) {
    if (!isResizing) return;
    applySidebarWidth(e.clientX);
  });

  document.addEventListener('mouseup', function () {
    if (!isResizing) return;
    isResizing = false;
    resizer.classList.remove('resizing');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  });

  // 3. Colapsar y expandir categorías principales (funciona en portada y subguías)
  function syncCategoryStates() {
    const collapsedState = JSON.parse(localStorage.getItem('docs-collapsed-cats') || '{}');
    const topItems = document.querySelectorAll('.sidebar-nav > ul > li');

    topItems.forEach((li) => {
      const subList = li.querySelector(':scope > ul');
      const header = li.querySelector(':scope > p, :scope > strong');
      if (!subList || !header) return;

      li.classList.add('cat-collapsible');
      const catKey = header.textContent.trim();
      li.classList.toggle('cat-collapsed', Boolean(collapsedState[catKey]));
    });
  }

  document.addEventListener('click', function (e) {
    const header = e.target.closest('.sidebar-nav > ul > li.cat-collapsible > p, .sidebar-nav > ul > li.cat-collapsible > strong');
    if (!header) return;

    e.preventDefault();
    e.stopPropagation();

    const li = header.parentElement;
    const catKey = header.textContent.trim();
    const isNowCollapsed = li.classList.toggle('cat-collapsed');

    const current = JSON.parse(localStorage.getItem('docs-collapsed-cats') || '{}');
    current[catKey] = isNowCollapsed;
    localStorage.setItem('docs-collapsed-cats', JSON.stringify(current));
  });

  if (window.$docsify) {
    window.$docsify.plugins = (window.$docsify.plugins || []).concat(function (hook) {
      hook.doneEach(function () {
        syncCategoryStates();
      });
    });
  }

  setTimeout(syncCategoryStates, 200);
})();