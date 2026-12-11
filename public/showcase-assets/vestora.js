(() => {
  const root = document.querySelector('.vestora');
  if (!root) return;

  // Reveal: fade in blocks as they scroll into view, staggered within each section.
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
      section.querySelectorAll('[data-reveal]').forEach((node, index) => {
        node.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
        observer.observe(node);
      });
    }
  } else {
    revealTargets.forEach(reveal);
  }

  // Mobile menu: native modal dialog, with the exit animation played before it closes.
  const menu = root.querySelector('[data-vestora-menu]');
  const menuToggle = root.querySelector('[data-vestora-menu-open]');
  let menuTimer;

  const openMenu = () => {
    if (!(menu instanceof HTMLDialogElement) || menu.open) return;
    window.clearTimeout(menuTimer);
    menu.classList.remove('mobile-menu--closing');
    menu.showModal();
    document.body.classList.add('mobile-menu-open');
    menuToggle?.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    if (!(menu instanceof HTMLDialogElement) || !menu.open) return;
    menu.classList.add('mobile-menu--closing');
    window.clearTimeout(menuTimer);
    menuTimer = window.setTimeout(() => {
      menu.close();
      menu.classList.remove('mobile-menu--closing');
    }, 360);
  };

  menu?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeMenu();
  });
  menu?.addEventListener('close', () => {
    document.body.classList.remove('mobile-menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });

  // Tabs: each tablist switches its panels and shows the active tab's description.
  const selectTab = (tab, focus = false) => {
    const list = tab.closest('[data-vestora-tabs]');
    if (!list) return;
    for (const item of list.querySelectorAll('[role="tab"]')) {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const description = item.querySelector('p');
      if (description) description.hidden = !active;
      const panel = document.getElementById(item.getAttribute('aria-controls') || '');
      if (panel) panel.hidden = !active;
    }
    if (focus) tab.focus();
  };

  // Carousel: three copies of the cards; after a step lands outside the middle copy,
  // jump back by one copy without animation so the loop is seamless.
  const rail = root.querySelector('[data-vestora-carousel]');
  const cards = rail ? [...rail.querySelectorAll('.testimonial-card')] : [];
  const cardCount = cards.length / 3;
  let carouselIndex = cardCount;
  let carouselBusy = false;
  const carouselQueue = [];

  const renderCarousel = () => {
    if (!rail) return;
    rail.style.setProperty('--carousel-offset', String(carouselIndex - cardCount));
    cards.forEach((card, index) => {
      const active = index === carouselIndex;
      const image = card.querySelector('img');
      if (active) {
        card.removeAttribute('aria-hidden');
        card.setAttribute('aria-current', 'true');
        card.setAttribute('aria-label', card.dataset.label || '');
      } else {
        card.setAttribute('aria-hidden', 'true');
        card.removeAttribute('aria-current');
        card.removeAttribute('aria-label');
      }
      if (image) image.alt = active ? card.dataset.name || '' : '';
    });
  };

  const stepCarousel = (step) => {
    carouselBusy = true;
    rail?.classList.remove('testimonial-rail--static');
    carouselIndex += step;
    renderCarousel();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) settleCarousel();
  };

  const settleCarousel = () => {
    let next = carouselIndex;
    if (next >= cardCount * 2) next -= cardCount;
    else if (next <= 0) next += cardCount;

    const continueQueue = () => {
      const step = carouselQueue.shift();
      if (step) stepCarousel(step);
      else carouselBusy = false;
    };

    if (next === carouselIndex) return continueQueue();
    rail?.classList.add('testimonial-rail--static');
    carouselIndex = next;
    renderCarousel();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        rail?.classList.remove('testimonial-rail--static');
        continueQueue();
      })
    );
  };

  if (rail) {
    const activeLabel = cards[carouselIndex]?.getAttribute('aria-label') || '';
    const activeName = cards[carouselIndex]?.dataset.name || '';
    for (const card of cards) {
      card.dataset.label = activeLabel.replace(activeName, card.dataset.name || '');
    }
    rail.addEventListener('transitionend', (event) => {
      if (event.target === rail && event.propertyName === 'transform') settleCarousel();
    });
  }

  // Accordion: opening one answer closes the others; the open answer stays open.
  const openAnswer = (button) => {
    const accordion = button.closest('[data-vestora-accordion]');
    if (!accordion) return;
    for (const item of accordion.querySelectorAll('article')) {
      const toggle = item.querySelector('button');
      const open = toggle === button;
      item.classList.toggle('open', open);
      toggle?.setAttribute('aria-expanded', String(open));
      const answer = document.getElementById(toggle?.getAttribute('aria-controls') || '');
      if (answer) answer.hidden = !open;
      const openIcon = item.querySelector('[data-open-icon]');
      const closedIcon = item.querySelector('[data-closed-icon]');
      if (openIcon) openIcon.hidden = !open;
      if (closedIcon) closedIcon.hidden = open;
    }
  };

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target;
    if (target.closest('[data-vestora-menu-open]')) return openMenu();
    if (target.closest('[data-vestora-menu-close]')) return closeMenu();
    const tab = target.closest('[data-vestora-tabs] [role="tab"]');
    if (tab) return selectTab(tab);
    const step = target.closest('[data-vestora-carousel-step]');
    if (step instanceof HTMLElement) {
      const direction = Number(step.dataset.vestoraCarouselStep);
      if (carouselBusy) carouselQueue.push(direction);
      else stepCarousel(direction);
      return;
    }
    const question = target.closest('[data-vestora-accordion] button');
    if (question) openAnswer(question);
  });

  root.addEventListener('keydown', (event) => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest('[data-vestora-tabs] [role="tab"]');
    if (!tab) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(tab);
    const moves = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next;
    if (event.key in moves) next = tabs[(index + moves[event.key] + tabs.length) % tabs.length];
    else if (event.key === 'Home') next = tabs[0];
    else if (event.key === 'End') next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    selectTab(next, true);
  });

  // Glass card: Chromium supports an SVG displacement filter in backdrop-filter. Build its map at the
  // card's rendered size; Safari and Firefox keep the blurred fallback.
  const supportsGlass = (filterId) => {
    const agent = navigator.userAgent;
    if ((/Safari/.test(agent) && !/Chrome/.test(agent)) || /Firefox/.test(agent)) return false;
    const probe = document.createElement('div');
    probe.style.backdropFilter = `url(#${filterId})`;
    return probe.style.backdropFilter !== '';
  };

  for (const surface of root.querySelectorAll('[data-vestora-glass]')) {
    if (!(surface instanceof HTMLElement)) continue;
    const filterId = surface.dataset.vestoraGlass || '';
    const map = surface.querySelector('feImage');
    if (!map || !supportsGlass(filterId)) continue;

    const radius = Number(surface.dataset.radius);
    const border = Number(surface.dataset.border);
    const brightness = Number(surface.dataset.brightness);
    const opacity = Number(surface.dataset.opacity);
    const blur = Number(surface.dataset.blur);
    const red = `${filterId}-red`;
    const blue = `${filterId}-blue`;

    const drawMap = () => {
      const box = surface.getBoundingClientRect();
      const width = box.width || 400;
      const height = box.height || 200;
      const inset = Math.min(width, height) * (border * 0.5);
      const svg = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${red}" x1="100%" x2="0%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="red"/></linearGradient><linearGradient id="${blue}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0000"/><stop offset="100%" stop-color="blue"/></linearGradient></defs><rect width="${width}" height="${height}" fill="black"/><rect width="${width}" height="${height}" rx="${radius}" fill="url(#${red})"/><rect width="${width}" height="${height}" rx="${radius}" fill="url(#${blue})" style="mix-blend-mode:difference"/><rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}" rx="${radius}" fill="hsl(0 0% ${brightness}% / ${opacity})" style="filter:blur(${blur}px)"/></svg>`;
      map.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(svg)}`);
    };

    drawMap();
    surface.classList.replace('glass-surface--fallback', 'glass-surface--svg');
    if ('ResizeObserver' in window) new ResizeObserver(drawMap).observe(surface);
  }
})();
