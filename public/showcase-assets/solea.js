(() => {
  const root = document.querySelector('.solea');
  if (!root) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Reveal: fade blocks up once they scroll into view. Gallery cards replay when their tab is shown again.
  const reveal = (node) => node.classList.add('is-revealed');
  const observer =
    'IntersectionObserver' in window && !reducedMotion.matches
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              reveal(entry.target);
              observer.unobserve(entry.target);
            }
          },
          { threshold: 0.16 }
        )
      : null;
  const watch = (node) => (observer ? observer.observe(node) : reveal(node));
  root.querySelectorAll('[data-reveal]').forEach(watch);

  // Mobile menu: native modal dialog. data-open drives the enter and exit transitions.
  const menu = root.querySelector('[data-solea-menu]');
  const menuToggle = root.querySelector('[data-solea-menu-open]');
  const hero = root.querySelector('.hero');
  const mobile = window.matchMedia('(max-width: 768px)');
  let menuTimer;

  const setMenuState = (open) => {
    menu?.setAttribute('data-open', String(open));
    hero?.setAttribute('data-menu-open', String(open));
    menuToggle?.setAttribute('aria-expanded', String(open));
  };

  const openMenu = () => {
    if (!(menu instanceof HTMLDialogElement) || menu.open) return;
    window.clearTimeout(menuTimer);
    menu.showModal();
    document.body.dataset.scrollLock = 'mobile-menu';
    requestAnimationFrame(() => requestAnimationFrame(() => setMenuState(true)));
  };

  const closeMenu = (immediate = false) => {
    if (!(menu instanceof HTMLDialogElement) || !menu.open) return;
    setMenuState(false);
    window.clearTimeout(menuTimer);
    menuTimer = window.setTimeout(() => menu.close(), immediate || reducedMotion.matches ? 0 : 680);
  };

  menu?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeMenu();
  });
  menu?.addEventListener('close', () => {
    setMenuState(false);
    delete document.body.dataset.scrollLock;
    if (menuToggle instanceof HTMLElement) menuToggle.focus({ preventScroll: true });
  });
  mobile.addEventListener('change', () => {
    if (!mobile.matches) closeMenu(true);
  });

  // Story: light each word in reading order as the section scrolls past.
  const story = root.querySelector('[data-solea-story]');
  const words = story ? [...story.querySelectorAll('.story__word')] : [];
  let storyFrame = 0;

  const paintStory = () => {
    storyFrame = 0;
    if (!story) return;
    let progress = 1;
    if (!reducedMotion.matches) {
      const box = story.getBoundingClientRect();
      const viewport = window.innerHeight || document.documentElement.clientHeight;
      const span = Math.max(box.height - viewport * 0.72, 1);
      progress = Math.min(Math.max((-box.top + viewport * 0.32) / span, 0), 1);
    }
    words.forEach((word, index) => {
      word.classList.toggle('story__word--active', progress > 0 && (index + 1) / words.length <= progress);
    });
  };
  const scheduleStory = () => {
    if (!storyFrame) storyFrame = requestAnimationFrame(paintStory);
  };

  if (story) {
    paintStory();
    window.addEventListener('scroll', scheduleStory, { passive: true });
    window.addEventListener('resize', scheduleStory);
    reducedMotion.addEventListener('change', scheduleStory);
  }

  // Gallery tabs: show the chosen category's panel and replay its cards' reveal.
  const selectTab = (tab, focus = false) => {
    const list = tab.closest('[data-solea-tabs]');
    if (!list) return;
    for (const item of list.querySelectorAll('[role="tab"]')) {
      const active = item === tab;
      const wasActive = item.getAttribute('aria-selected') === 'true';
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls') || '');
      if (!panel || active === wasActive) continue;
      panel.hidden = !active;
      if (!active) continue;
      for (const card of panel.querySelectorAll('[data-reveal]')) {
        card.classList.remove('is-revealed');
        watch(card);
      }
    }
    if (focus) tab.focus();
  };

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target;
    if (target.closest('[data-solea-menu-open]')) return openMenu();
    if (target.closest('[data-solea-menu-close]')) return closeMenu();
    const tab = target.closest('[data-solea-tabs] [role="tab"]');
    if (tab) selectTab(tab);
  });

  root.addEventListener('keydown', (event) => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest('[data-solea-tabs] [role="tab"]');
    if (!tab) return;
    const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
    const index = tabs.indexOf(tab);
    const moves = { ArrowRight: 1, ArrowLeft: -1 };
    let next;
    if (event.key in moves) next = tabs[(index + moves[event.key] + tabs.length) % tabs.length];
    else if (event.key === 'Home') next = tabs[0];
    else if (event.key === 'End') next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    selectTab(next, true);
  });
})();
