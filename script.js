(() => {
  const directionsUrl = 'https://share.google/YPhUj65R23aLmPzup';
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => { link.href = directionsUrl; link.removeAttribute('target'); link.textContent = 'Directions'; });
  document.querySelectorAll('[data-whatsapp-widget], .whatsapp-widget, .whatsapp-float').forEach((item) => item.remove());
  document.querySelectorAll('footer').forEach((footer) => {
    const intro = footer.querySelector('.footer__intro');
    if (intro && !intro.textContent.includes('1,00,000')) intro.textContent = '🥇 1st Dr BRC Hospital in Delhi NCR · Sector 42, Gurugram · Trusted by 1,00,000+ families. Chronic illness care · Detox · Lifestyle.';
    if (footer.querySelector('a[href*="facebook.com/DrBRCPremierGurugram"]')) return;
    const host = footer.querySelector('.nr-footer__contact') || footer.querySelector('.footer__top > div:last-child .footer__links') || footer.querySelector('.footer__top > div:last-child');
    if (!host) return;
    const group = document.createElement('div');
    group.className = footer.classList.contains('nr-footer') ? 'nr-footer__socials' : 'footer__socials';
    group.setAttribute('aria-label', 'Follow Dr. BRC Premier Hospital');
    group.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px';
    [
      ['Instagram', 'https://www.instagram.com/drbrcpremierhospital.gurugram/'],
      ['Facebook', 'https://www.facebook.com/DrBRCPremierGurugram/']
    ].forEach(([label, href]) => {
      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label + ' ↗';
      link.style.cssText = 'display:inline-flex;align-items:center;min-height:32px;padding:5px 10px;border:1px solid rgba(255,255,255,.32);border-radius:999px;color:#fff;text-decoration:none;font-size:12px;font-weight:700';
      group.append(link);
    });
    host.append(group);
  });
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
    const slides = [...track.querySelectorAll('[data-slide]')];
    const dots = [...carousel.querySelectorAll('[data-slide-to]')];
    const fullSlide = carousel.hasAttribute('data-full-slide');
    const autoplayDelay = Number(carousel.dataset.autoplay) || 0;
    const autoplayToggle = carousel.querySelector('[data-autoplay-toggle]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = 0;
    let autoplayTimer = 0;
    let autoplayPaused = false;
    let carouselInView = true;
    const stopAutoplay = () => {
      window.clearTimeout(autoplayTimer);
      autoplayTimer = 0;
    };
    const updateToggle = () => {
      if (!autoplayToggle) return;
      autoplayToggle.disabled = reducedMotion.matches;
      if (reducedMotion.matches) {
        autoplayToggle.setAttribute('aria-label', 'Automatic slide rotation is disabled because reduced motion is enabled');
        autoplayToggle.title = 'Automatic slide rotation is disabled because reduced motion is enabled';
        autoplayToggle.innerHTML = '<span aria-hidden="true">▶</span>';
        return;
      }
      const label = autoplayPaused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation';
      autoplayToggle.setAttribute('aria-label', label);
      autoplayToggle.title = label;
      autoplayToggle.innerHTML = autoplayPaused
        ? '<span aria-hidden="true">▶</span>'
        : '<span aria-hidden="true">Ⅱ</span>';
    };
    const isTemporarilyPaused = () => document.hidden
      || !carouselInView
      || reducedMotion.matches
      || carousel.matches(':hover')
      || carousel.contains(document.activeElement);
    const scheduleAutoplay = () => {
      stopAutoplay();
      if (!autoplayDelay || slides.length < 2 || autoplayPaused || isTemporarilyPaused()) return;
      autoplayTimer = window.setTimeout(() => {
        goTo(active + 1);
        scheduleAutoplay();
      }, autoplayDelay);
    };
    const updatePreview = (targetIndex) => {
      if (!slides.length) return;
      active = Number.isInteger(targetIndex)
        ? ((targetIndex % slides.length) + slides.length) % slides.length
        : Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
      dots.forEach((dot, index) => {
        if (index === active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      const count = carousel.querySelector('[data-carousel-count]');
      if (count) count.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      const next = slides[(active + 1) % slides.length];
      const previewImage = carousel.querySelector('[data-preview-image]');
      const previewTitle = carousel.querySelector('[data-preview-title]');
      const previewCopy = carousel.querySelector('[data-preview-copy]');
      const previewKicker = carousel.querySelector('[data-preview-kicker]');
      const image = next.querySelector('img');
      if (image && previewImage) { previewImage.src = image.src; previewImage.alt = ''; }
      if (previewTitle) previewTitle.textContent = next.querySelector('h1,h2')?.textContent.replace(/\s+/g, ' ').trim() || 'Explore the next slide';
      if (previewCopy) previewCopy.textContent = next.querySelector('.nr-hero__lead')?.textContent || '';
      if (previewKicker) previewKicker.textContent = String((active + 2) > slides.length ? 1 : active + 2).padStart(2, '0') + ' · NEXT';
    };
    const goTo = (index) => {
      if (!slides.length) return;
      active = ((index % slides.length) + slides.length) % slides.length;
      track.scrollTo({
        left: active * track.clientWidth,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
      updatePreview(active);
      scheduleAutoplay();
    };
    const move = (direction) => {
      if (fullSlide && slides.length) goTo(active + direction);
      else track.scrollBy({ left: direction * Math.max(240, track.clientWidth * .78), behavior: 'smooth' });
    };
    carousel.querySelectorAll('[data-prev]').forEach((button) => button.addEventListener('click', () => move(-1)));
    carousel.querySelectorAll('[data-next]').forEach((button) => button.addEventListener('click', () => move(1)));
    dots.forEach((dot) => dot.addEventListener('click', () => goTo(Number(dot.dataset.slideTo) || 0)));
    autoplayToggle?.addEventListener('click', () => {
      autoplayPaused = !autoplayPaused;
      updateToggle();
      scheduleAutoplay();
    });
    track.addEventListener('scroll', () => window.requestAnimationFrame(() => {
      updatePreview();
      scheduleAutoplay();
    }), { passive: true });
    window.addEventListener('resize', () => {
      track.scrollTo({ left: active * track.clientWidth, behavior: 'auto' });
      updatePreview(active);
      scheduleAutoplay();
    });
    carousel.addEventListener('pointerenter', stopAutoplay);
    carousel.addEventListener('pointerleave', scheduleAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', () => window.setTimeout(scheduleAutoplay, 0));
    document.addEventListener('visibilitychange', scheduleAutoplay);
    reducedMotion.addEventListener?.('change', () => {
      updateToggle();
      scheduleAutoplay();
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        carouselInView = entry.isIntersecting;
        scheduleAutoplay();
      });
      observer.observe(carousel);
    }
    updatePreview();
    updateToggle();
    scheduleAutoplay();
  });

  const revealSelector = [
    '.nr-section-head', '.nr-service', '.nr-leader', '.nr-therapy', '.nr-post',
    '.nr-faq__list details', '.nr-visit__details', '.nr-footer__top > *',
    '.page-hero > .wrap', '.service-card', '.topic', '.therapy-item', '.person',
    '.journal-card', '.leadership-card', '.info-card', '.callout', '.facility-photo',
    '.facility-info'
  ].join(',');
  const revealItems = [...document.querySelectorAll(revealSelector)];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motionPreference.matches && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach((item) => {
      const index = item.parentElement ? [...item.parentElement.children].indexOf(item) : 0;
      item.style.setProperty('--motion-delay', Math.min(Math.max(index, 0), 4) * 65 + 'ms');
      item.classList.add('motion-reveal');
      revealObserver.observe(item);
    });
  }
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
