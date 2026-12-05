(() => {
  const directionsUrl = 'https://share.google/YPhUj65R23aLmPzup';
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => { link.href = directionsUrl; link.removeAttribute('target'); link.textContent = 'Directions'; });
  document.querySelectorAll('[data-whatsapp-widget], .whatsapp-widget, .whatsapp-float').forEach((item) => item.remove());
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-navigation]');
  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  };
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(isOpen));
      navigation.classList.toggle('is-open', isOpen);
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-track]');
    if (!track) return;
    carousel.querySelector('[data-prev]')?.addEventListener('click', () => track.scrollBy({left: -Math.max(240, track.clientWidth * .78), behavior: 'smooth'}));
    carousel.querySelector('[data-next]')?.addEventListener('click', () => track.scrollBy({left: Math.max(240, track.clientWidth * .78), behavior: 'smooth'}));
  });
  const search = document.querySelector('[data-blog-search]');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const blogCards = [...document.querySelectorAll('[data-blog-card]')];
  const empty = document.querySelector('[data-blog-empty]');
  let activeCategory = 'all';
  const updateBlogCards = () => {
    if (!search) return;
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    blogCards.forEach((card) => {
      const matchesText = card.textContent.toLocaleLowerCase().includes(query);
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      card.hidden = !(matchesText && matchesCategory);
      if (!card.hidden) visible += 1;
    });
    if (empty) empty.hidden = visible > 0;
  };
  search?.addEventListener('input', updateBlogCards);
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    activeCategory = button.dataset.filter || 'all';
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    updateBlogCards();
  }));
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();

document.addEventListener('click',event=>{const link=event.target.closest('a[href]');if(!link)return;const href=link.getAttribute('href')||'';if(href.startsWith('tel:'))window.gtag?.('event','phone_click',{event_category:'engagement'});if(href.includes('share.google'))window.gtag?.('event','directions_click',{event_category:'engagement'});});
