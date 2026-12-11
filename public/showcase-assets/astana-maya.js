(() => {
  const root = document.querySelector('.astana-maya');
  if (!root) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Lazy photos stay transparent (CSS) until decoded, then fade in.
  for (const img of root.querySelectorAll('img[loading="lazy"]')) {
    const done = () => img.classList.add('is-loaded');
    if (img.complete) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
  }

  // Text parts that follow their block in order; --n is the index among matching siblings.
  const PARTS = [
    '.type__head', '.type__row', '.type__text', '.estate__name > *', '.estate__info > *', '.estate__desc > :not(img)',
    '.kicker > *', '.prop__head', '.prop__info > *', '.plan__tabs', '.plan__tip', '.search > *', '.stepper > *',
    '.card', '.col', '.col__title', '.col li', '.tags li', '.footer__left > *',
  ].join(', ');

  // Headings and the sale line: wrap each word so CSS can slide it up out of a mask.
  const splitWords = (el) => {
    let index = 0;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    for (const text of texts) {
      const fragment = document.createDocumentFragment();
      for (const part of text.nodeValue.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          fragment.append(part);
          continue;
        }
        const outer = document.createElement('span');
        const inner = document.createElement('span');
        outer.className = 'w';
        inner.className = 'w__i';
        inner.style.setProperty('--wi', index++);
        inner.textContent = part;
        outer.append(inner);
        fragment.append(outer);
      }
      text.replaceWith(fragment);
    }
    el.classList.add('is-split');
  };

  // Property type counts run up from zero when their card appears.
  const countUp = (el) => {
    const match = el.textContent.trim().match(/^(\d+)(\D*)$/);
    if (!match) return;
    const end = Number(match[1]);
    const suffix = match[2];
    const begin = performance.now();
    const tick = (now) => {
      const t = Math.min((now - begin) / 1400, 1);
      el.textContent = `${Math.round(end * (1 - (1 - t) ** 3))}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = `0${suffix}`;
    requestAnimationFrame(tick);
  };

  if (!reduceMotion.matches) {
    const counters = new Map();
    for (const part of root.querySelectorAll(PARTS)) {
      const n = counters.get(part.parentElement) ?? 0;
      counters.set(part.parentElement, n + 1);
      part.style.setProperty('--n', n);
      part.classList.add('am-part');
    }
    for (const heading of root.querySelectorAll('.display, .footer__sale')) splitWords(heading);
  }

  // Reveal: animate blocks in as they scroll into view, staggered within each section.
  const revealTargets = [...root.querySelectorAll('[data-reveal]')];
  const reveal = (node) => {
    node.classList.add('is-revealed');
    if (!reduceMotion.matches) node.querySelectorAll('.type__head span').forEach(countUp);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    for (const group of root.querySelectorAll('section, footer, .wrap > [data-reveal]')) {
      const targets = [...group.querySelectorAll('[data-reveal]')];
      if (group.hasAttribute('data-reveal')) targets.unshift(group);
      targets.forEach((node, index) => {
        node.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
        observer.observe(node);
      });
    }
  } else {
    revealTargets.forEach(reveal);
  }

  // Mobile menu: native modal dialog, faded in after it opens and out before it closes.
  const menu = root.querySelector('[data-am-menu]');
  const toggle = root.querySelector('[data-am-menu-open]');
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

  // Property type arrows: scroll the card rail one card at a time (the rail only scrolls below 1101px).
  const rail = root.querySelector('[data-am-rail]');
  for (const button of root.querySelectorAll('[data-am-step]')) {
    button.addEventListener('click', () => {
      const card = rail?.firstElementChild;
      if (!card) return;
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0);
      const behavior = reduceMotion.matches ? 'auto' : 'smooth';
      rail.scrollBy({ left: Number(button.dataset.amStep) * step, behavior });
    });
  }

  // Floor tabs: one pressed at a time. Only the second floor has a drawing, so the image stays.
  const tabs = root.querySelector('[data-am-tabs]');
  tabs?.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const tab of tabs.querySelectorAll('button')) {
      tab.setAttribute('aria-pressed', String(tab === button));
    }
  });
})();
