(() => {
  const root = document;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggleMenu = (button) => {
    const header = button.closest('.fm-header');
    if (!header) return;
    const open = header.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  };

  const filterProducts = (button) => {
    const section = button.closest('[data-fm-products]');
    if (!section) return;
    const key = button.dataset.fmTab;
    section.querySelectorAll('[data-fm-tab]').forEach((tab) => {
      const on = tab === button;
      tab.classList.toggle('is-on', on);
      tab.setAttribute('aria-pressed', String(on));
    });
    let shown = 0;
    section.querySelectorAll('[data-fm-groups]').forEach((card) => {
      const groups = card.dataset.fmGroups.split(',').map((group) => group.trim());
      const hide = !groups.includes(key);
      card.hidden = hide;
      if (hide || reduceMotion || card.classList.contains('fm-reveal')) return;
      card.classList.remove('is-shown');
      card.style.setProperty('--fm-d', `${shown++ * 0.06}s`);
      void card.offsetWidth;
      card.classList.add('is-shown');
    });
  };

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const menu = event.target.closest('[data-fm-menu]');
    if (menu) return toggleMenu(menu);
    const tab = event.target.closest('[data-fm-tab]');
    if (tab) return filterProducts(tab);
    const toggle = event.target.closest('[data-fm-toggle]');
    if (toggle) {
      const on = toggle.classList.toggle('is-on');
      toggle.setAttribute('aria-pressed', String(on));
    }
  });

  const tick = () => {
    root.querySelectorAll('[data-fm-countdown]').forEach((node) => {
      const end = Date.parse(node.dataset.end || '');
      if (Number.isNaN(end)) return;
      let left = Math.max(0, end - Date.now());
      const parts = {};
      parts.d = Math.floor(left / 86400000);
      left -= parts.d * 86400000;
      parts.h = Math.floor(left / 3600000);
      left -= parts.h * 3600000;
      parts.m = Math.floor(left / 60000);
      left -= parts.m * 60000;
      parts.s = Math.floor(left / 1000);
      Object.entries(parts).forEach(([unit, value]) => {
        const target = node.querySelector(`[data-unit="${unit}"]`);
        if (target) target.textContent = String(value);
      });
    });
  };

  if (root.querySelector('[data-fm-countdown]')) {
    tick();
    setInterval(tick, 1000);
  }

  /* scroll reveal */

  let revealObserver = null;

  const revealSelector = [
    '.fm-hero-copy > *',
    '.fm-room-card',
    '.fm-feature',
    '.fm-cat',
    '.fm-products .fm-center > *',
    '.fm-tabs',
    '.fm-pcard',
    '.fm-flash-copy',
    '.fm-flash-photos > *',
    '.fm-deals-head > *',
    '.fm-dcard',
    '.fm-promo',
    '.fm-testimonials .fm-center > *',
    '.fm-tcard',
    '.fm-blog-head > *',
    '.fm-bcard',
    '.fm-ig .fm-center > *',
    '.fm-ig-row > *',
    '.fm-faq .fm-center > :not(.fm-faq-list)',
    '.fm-faq-item',
    '.fm-news .fm-wrap > *',
    '.fm-footer-grid > *',
  ].join(', ');

  const initReveal = (scope) => {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    revealObserver ??= new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          revealObserver.unobserve(node);
          node.classList.add('is-in');
          node.addEventListener('transitionend', function done(event) {
            if (event.target !== node || event.propertyName !== 'transform') return;
            node.removeEventListener('transitionend', done);
            node.classList.remove('fm-reveal', 'is-in');
            node.style.removeProperty('--fm-d');
          });
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    const targets = Array.from(scope.querySelectorAll(revealSelector)).filter((node) => !node.dataset.revealed);
    targets.forEach((node) => {
      node.dataset.revealed = 'true';
      const siblings = Array.from(node.parentElement.children).filter((child) => child.matches(revealSelector));
      node.style.setProperty('--fm-d', `${(siblings.indexOf(node) % 6) * 0.08}s`);
      node.classList.add('fm-reveal');
      revealObserver.observe(node);
    });
  };

  initReveal(root);
  root.addEventListener('shopify:section:load', (event) => {
    if (event.target instanceof Element) initReveal(event.target);
  });
})();
