(() => {
  const root = document.querySelector('.vitaloka');
  if (!root) return;

  // Reveal: animate blocks in as they scroll into view, staggered within each section.
  const revealTargets = [...root.querySelectorAll('[data-reveal]')];
  const reveal = (node) => node.classList.add('is-revealed');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    for (const section of root.querySelectorAll(':scope > section, :scope > footer')) {
      const targets = [...section.querySelectorAll('[data-reveal]')];
      if (section.hasAttribute('data-reveal')) targets.unshift(section);
      targets.forEach((node, index) => {
        node.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
        observer.observe(node);
      });
    }
  } else {
    revealTargets.forEach(reveal);
  }

  // Mobile menu: native modal dialog, faded in after it opens and out before it closes.
  const menu = root.querySelector('[data-vitaloka-menu]');
  const toggle = root.querySelector('[data-vitaloka-menu-open]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const openMenu = () => {
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => menu.setAttribute('data-open', ''));
  };
  const closeMenu = () => {
    if (!menu.open) return;
    menu.removeAttribute('data-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (reduceMotion.matches) menu.close();
    else setTimeout(() => menu.close(), 300);
  };
  if (menu && toggle) {
    toggle.addEventListener('click', openMenu);
    menu.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeMenu();
    });
    menu.addEventListener('click', (event) => {
      // A click on the backdrop lands on the dialog itself; a click on a link navigates in page.
      if (event.target === menu || event.target.closest('a')) closeMenu();
    });
    menu.addEventListener('close', () => {
      menu.removeAttribute('data-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', (event) => {
      if (event.matches && menu.open) menu.close();
    });
  }

  // FAQ: one answer open at a time.
  const faq = root.querySelector('.faq__list');
  faq?.addEventListener('click', (event) => {
    const button = event.target.closest('.faq__q');
    if (!button) return;
    const open = button.getAttribute('aria-expanded') !== 'true';
    for (const question of faq.querySelectorAll('.faq__q')) {
      const isTarget = question === button && open;
      question.setAttribute('aria-expanded', String(isTarget));
      question.parentElement.classList.toggle('faq__item--open', isTarget);
      const answer = document.getElementById(question.getAttribute('aria-controls'));
      if (answer) answer.hidden = !isTarget;
    }
  });
})();
