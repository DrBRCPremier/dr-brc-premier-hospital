(() => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-primary-nav]');

  const closeMenu = () => {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  const widget = document.querySelector('[data-whatsapp-widget]');
  const widgetToggle = document.querySelector('[data-whatsapp-toggle]');
  const widgetPanel = document.querySelector('[data-whatsapp-panel]');
  const widgetClose = document.querySelector('[data-whatsapp-close]');
  const setWidgetOpen = (open) => {
    if (!widgetToggle || !widgetPanel) return;
    widgetPanel.hidden = !open;
    widgetToggle.setAttribute('aria-expanded', String(open));
  };

  if (widget && widgetToggle && widgetPanel) {
    widgetToggle.addEventListener('click', () => {
      setWidgetOpen(widgetToggle.getAttribute('aria-expanded') !== 'true');
    });
    widgetClose?.addEventListener('click', () => setWidgetOpen(false));
    document.addEventListener('click', (event) => {
      if (!widget.contains(event.target)) setWidgetOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setWidgetOpen(false);
    });
  }

  document.querySelectorAll('.slider-wrap').forEach((slider) => {
    const track = slider.querySelector('[data-slider]');
    const previous = slider.querySelector('[data-slide="prev"]');
    const next = slider.querySelector('[data-slide="next"]');
    if (!track || !previous || !next) return;
    previous.addEventListener('click', () => track.scrollBy({ left: -Math.max(220, track.clientWidth * 0.72), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: Math.max(220, track.clientWidth * 0.72), behavior: 'smooth' }));
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
