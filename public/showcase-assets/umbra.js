/**
 * Umbra page behavior. Loaded by layout/blank.liquid for the "umbra" page template.
 * Covers the mobile menu, hero and testimonial carousels, the deals showcase and countdown,
 * product wishlist / compare / quick view / cart, and scroll reveal.
 * Interface strings come from the JSON in #umbra-strings (snippets/umbra-shop-ui.liquid).
 * Every init is idempotent so theme editor section reloads can run it again.
 */
(() => {
  const MAX_COMPARE = 4;
  const WISHLIST_KEY = 'umbra-wishlist';
  const COMPARE_KEY = 'umbra-compare';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  let strings = {};
  try {
    strings = JSON.parse($('#umbra-strings')?.textContent || '{}');
  } catch {
    strings = {};
  }

  const text = (key, vars = {}) =>
    Object.entries(vars).reduce((out, [name, value]) => out.replaceAll(`%${name}%`, value), strings[key] ?? '');

  const create = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };

  const load = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };

  const save = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  };

  /* mobile menu */

  const setNavOpen = (toggle, nav, open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  const initNav = (root) => {
    $$('[data-umbra-nav-toggle]', root).forEach((toggle) => {
      if (toggle.dataset.ready) return;
      toggle.dataset.ready = 'true';
      const nav = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!nav) return;
      toggle.addEventListener('click', () => setNavOpen(toggle, nav, !nav.classList.contains('is-open')));
      nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setNavOpen(toggle, nav, false);
      });
    });
  };

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const nav = $('[data-umbra-nav].is-open');
    const toggle = nav && $(`[aria-controls="${nav.id}"]`);
    if (!toggle) return;
    setNavOpen(toggle, nav, false);
    toggle.focus();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth <= 760) return;
    const nav = $('[data-umbra-nav].is-open');
    const toggle = nav && $(`[aria-controls="${nav.id}"]`);
    if (toggle) setNavOpen(toggle, nav, false);
  });

  /* carousels */

  const carousels = new Set();

  document.addEventListener('visibilitychange', () => {
    carousels.forEach((carousel) => (document.hidden ? carousel.stop() : carousel.start()));
  });

  const initCarousel = (root, { slideSelector, interval, onChange }) => {
    const slides = $$(slideSelector, root);
    if (slides.length < 2) return;

    const prev = $('[data-umbra-prev]', root);
    const next = $('[data-umbra-next]', root);
    const dots = $$('[data-umbra-dot]', root);
    const live = $('[aria-live]', root);
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let timer = null;
    let leaveTimer = null;

    slides.forEach((slide, i) => {
      if (i === index) return;
      slide.setAttribute('aria-hidden', 'true');
      slide.inert = true;
    });

    const show = (target, direction) => {
      const count = slides.length;
      target = (target + count) % count;
      if (target === index) return;
      const old = slides[index];
      root.style.setProperty('--umbra-dir', direction || (target > index ? 1 : -1));
      slides.forEach((slide) => slide.classList.remove('is-leaving'));
      old.classList.remove('is-active');
      old.classList.add('is-leaving');
      old.setAttribute('aria-hidden', 'true');
      old.inert = true;
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => old.classList.remove('is-leaving'), 700);
      index = target;
      const current = slides[index];
      current.classList.add('is-active');
      current.removeAttribute('aria-hidden');
      current.inert = false;
      onChange?.(index, slides, dots);
    };

    const carousel = {
      root,
      stop() {
        clearInterval(timer);
        timer = null;
      },
      start() {
        carousel.stop();
        if (reduceMotion || !interval) return;
        timer = setInterval(() => show(index + 1, 1), interval);
      },
    };

    const go = (target, direction) => {
      live?.setAttribute('aria-live', 'polite');
      show(target, direction);
      carousel.start();
    };

    prev?.addEventListener('click', () => go(index - 1, -1));
    next?.addEventListener('click', () => go(index + 1, 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i, i > index ? 1 : -1)));

    root.addEventListener('mouseenter', carousel.stop);
    root.addEventListener('mouseleave', carousel.start);
    root.addEventListener('focusin', carousel.stop);
    root.addEventListener('focusout', (event) => {
      if (!root.contains(event.relatedTarget)) carousel.start();
    });

    let startX = null;
    root.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' || event.target.closest('button, a, input')) return;
      startX = event.clientX;
    });
    root.addEventListener('pointerup', (event) => {
      if (startX === null) return;
      const delta = event.clientX - startX;
      startX = null;
      if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1);
    });
    root.addEventListener('pointercancel', () => {
      startX = null;
    });

    carousels.forEach((existing) => {
      if (!existing.root.isConnected) {
        existing.stop();
        carousels.delete(existing);
      }
    });
    carousels.add(carousel);

    onChange?.(index, slides, dots);
    carousel.start();
  };

  const initCarousels = (root) => {
    $$('[data-umbra-carousel="hero"]', root).forEach((hero) => {
      if (hero.dataset.ready) return;
      hero.dataset.ready = 'true';
      const prev = $('[data-umbra-prev]', hero);
      const next = $('[data-umbra-next]', hero);
      initCarousel(hero, {
        slideSelector: '.umbra-hero__slide',
        interval: Number(hero.dataset.interval) || 0,
        onChange(i, slides, dots) {
          const count = slides.length;
          dots.forEach((dot, d) => dot.setAttribute('aria-current', String(d === i)));
          if (prev) prev.style.backgroundImage = `url("${slides[(i - 1 + count) % count].dataset.thumb}")`;
          if (next) next.style.backgroundImage = `url("${slides[(i + 1) % count].dataset.thumb}")`;
        },
      });
    });

    $$('[data-umbra-carousel="testimonials"]', root).forEach((testi) => {
      if (testi.dataset.ready) return;
      testi.dataset.ready = 'true';
      initCarousel(testi, {
        slideSelector: '.umbra-testi__slide',
        interval: Number(testi.dataset.interval) || 0,
      });
    });
  };

  /* deals: showcase and countdown */

  const initShowcase = (root) => {
    $$('[data-umbra-showcase]', root).forEach((showcase) => {
      if (showcase.dataset.ready) return;
      showcase.dataset.ready = 'true';
      const views = $$('.umbra-deals__view', showcase);
      const thumbs = $$('.umbra-deals__thumbs button', showcase);
      const name = $('[data-showcase-name]', showcase);
      const category = $('[data-showcase-category]', showcase);
      const price = $('[data-showcase-price]', showcase);
      const compare = $('[data-showcase-compare]', showcase);

      thumbs.forEach((thumb, i) => {
        thumb.addEventListener('click', () => {
          thumbs.forEach((other) => {
            other.classList.toggle('is-on', other === thumb);
            other.setAttribute('aria-pressed', String(other === thumb));
          });
          views.forEach((view, v) => view.classList.toggle('is-on', v === i));
          if (name) name.textContent = thumb.dataset.name;
          if (category) category.textContent = thumb.dataset.category;
          if (price) price.textContent = thumb.dataset.price;
          if (compare) {
            compare.textContent = thumb.dataset.compare;
            compare.hidden = !thumb.dataset.compare;
          }
        });
      });
    });
  };

  const countdowns = new Set();

  const tickCountdowns = () => {
    countdowns.forEach((countdown) => {
      if (!countdown.node.isConnected) {
        countdowns.delete(countdown);
        return;
      }
      const left = Math.max(0, countdown.end - Date.now());
      const parts = {
        days: Math.floor(left / 86400000),
        hours: Math.floor(left / 3600000) % 24,
        minutes: Math.floor(left / 60000) % 60,
        seconds: Math.floor(left / 1000) % 60,
      };
      Object.entries(parts).forEach(([unit, value]) => {
        const output = $(`[data-unit="${unit}"]`, countdown.node);
        if (output) output.textContent = String(value).padStart(2, '0');
      });
    });
  };

  setInterval(tickCountdowns, 1000);

  const initCountdown = (root) => {
    $$('[data-umbra-countdown]', root).forEach((node) => {
      if (node.dataset.ready) return;
      node.dataset.ready = 'true';
      const end = Date.parse((node.dataset.end || '').trim().replace(' ', 'T'));
      if (Number.isNaN(end)) return;
      countdowns.add({ node, end });
      tickCountdowns();
    });
  };

  /* products: cart, wishlist, compare, quick view */

  const products = {};
  let wish = load(WISHLIST_KEY);
  let compare = load(COMPARE_KEY);
  let currentQuickView = null;
  let toastTimer = null;
  let shopReady = false;

  const notify = (message) => {
    const toast = $('[data-umbra-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2200);
  };

  const priceNode = (product) => {
    const wrapper = create('span');
    wrapper.append(product.price);
    if (product.compare) wrapper.append(' ', create('s', '', product.compare));
    return wrapper;
  };

  const renderState = () => {
    $$('[data-umbra-card]').forEach((card) => {
      const product = products[card.dataset.id];
      if (!product) return;
      const inWish = wish.includes(product.id);
      const wishButton = $('[data-action="wishlist"]', card);
      wishButton?.setAttribute('aria-pressed', String(inWish));
      wishButton?.setAttribute(
        'aria-label',
        text(inWish ? 'removeFromWishlistLabel' : 'addToWishlistLabel', { title: product.title })
      );
      $('[data-action="compare"]', card)?.setAttribute('aria-pressed', String(compare.includes(product.id)));
    });

    $$('[data-umbra-wish-open]').forEach((button) => {
      button.setAttribute('aria-label', text('wishlistLabel', { count: wish.length }));
      const badge = $('[data-umbra-wish-count]', button);
      if (badge) {
        badge.textContent = wish.length;
        badge.hidden = wish.length === 0;
      }
    });

    const bar = $('[data-umbra-compare-bar]');
    if (bar) {
      bar.classList.toggle('is-on', compare.length > 0);
      bar.setAttribute('aria-hidden', String(compare.length === 0));
      $$('button', bar).forEach((button) => {
        button.tabIndex = compare.length ? 0 : -1;
      });
      const label = $('[data-umbra-compare-label]', bar);
      if (label) label.textContent = text(compare.length === 1 ? 'compareCountOne' : 'compareCountOther', { count: compare.length });
    }

    const quickView = $('#umbra-quick-view');
    const wishButton = quickView && $('[data-qv-wish]', quickView);
    if (wishButton && currentQuickView) {
      const on = wish.includes(currentQuickView);
      wishButton.setAttribute('aria-pressed', String(on));
      wishButton.textContent = text(on ? 'inWishlist' : 'addToWishlist');
    }

    save(WISHLIST_KEY, wish);
    save(COMPARE_KEY, compare);
  };

  const toggleWish = (id) => {
    const product = products[id];
    if (!product) return;
    if (wish.includes(id)) {
      wish = wish.filter((item) => item !== id);
      notify(text('wishlistRemoved', { title: product.title }));
    } else {
      wish = [...wish, id];
      notify(text('wishlistAdded', { title: product.title }));
    }
    renderState();
  };

  const toggleCompare = (id) => {
    const product = products[id];
    if (!product) return;
    if (compare.includes(id)) {
      compare = compare.filter((item) => item !== id);
      notify(text('compareRemoved', { title: product.title }));
    } else if (compare.length >= MAX_COMPARE) {
      notify(text('compareMax', { max: MAX_COMPARE }));
      return;
    } else {
      compare = [...compare, id];
      notify(text('compareAdded', { title: product.title }));
    }
    renderState();
  };

  const addToCart = async (id) => {
    const product = products[id];
    if (!product?.variant) return;
    const root = window.Shopify?.routes?.root || '/';
    try {
      const response = await fetch(`${root}cart/add.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ items: [{ id: Number(product.variant), quantity: 1 }] }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const cart = await (await fetch(`${root}cart.js`, { headers: { Accept: 'application/json' } })).json();
      $$('[data-umbra-cart]').forEach((link) => {
        link.setAttribute('aria-label', text('cartLabel', { count: cart.item_count }));
        const badge = $('[data-umbra-cart-count]', link);
        if (badge) {
          badge.textContent = cart.item_count;
          badge.hidden = cart.item_count === 0;
        }
      });
      notify(text('cartAdded', { title: product.title }));
    } catch {
      notify(text('cartError'));
    }
  };

  const openQuickView = (id) => {
    const product = products[id];
    const dialog = $('#umbra-quick-view');
    if (!product || !dialog) return;
    currentQuickView = id;
    const image = $('[data-qv-image]', dialog);
    image.src = product.image;
    image.alt = product.alt;
    $('[data-qv-title]', dialog).textContent = product.title;
    $('[data-qv-category]', dialog).textContent = product.category;
    $('[data-qv-price]', dialog).textContent = product.price;
    $('[data-qv-compare]', dialog).textContent = product.compare;
    $('[data-qv-cart]', dialog).hidden = !product.variant;
    const details = $('[data-qv-details]', dialog);
    details.hidden = !product.url;
    if (product.url) details.href = product.url;
    renderState();
    dialog.showModal();
  };

  const fillGrid = (grid, ids, onRemove) => {
    grid.replaceChildren();
    if (!ids.length) {
      grid.append(create('p', '', text('empty')));
      return;
    }
    ids.forEach((id) => {
      const product = products[id];
      if (!product) return;
      const item = create('div', 'umbra-cmp__item');
      const image = create('img');
      image.src = product.image;
      image.alt = product.alt;
      image.width = 120;
      image.height = 140;
      const heading = create('h3');
      if (product.url) {
        const link = create('a', '', product.title);
        link.href = product.url;
        heading.append(link);
      } else {
        heading.textContent = product.title;
      }
      const list = create('dl');
      const priceValue = create('dd', 'umbra-cmp__price');
      priceValue.append(priceNode(product));
      list.append(create('dt', '', text('category')), create('dd', '', product.category), create('dt', '', text('price')), priceValue);
      const remove = create('button', 'umbra-cmp__remove', text('remove'));
      remove.type = 'button';
      remove.addEventListener('click', () => onRemove(id));
      item.append(image, heading, list, remove);
      grid.append(item);
    });
  };

  const openCompare = () => {
    const dialog = $('#umbra-compare');
    fillGrid($('[data-umbra-compare-grid]', dialog), compare, (id) => {
      toggleCompare(id);
      if (compare.length) openCompare();
      else dialog.close();
    });
    if (!dialog.open) dialog.showModal();
  };

  const openWishlist = () => {
    const dialog = $('#umbra-wishlist');
    fillGrid($('[data-umbra-wishlist-grid]', dialog), wish, (id) => {
      toggleWish(id);
      openWishlist();
    });
    if (!dialog.open) dialog.showModal();
  };

  // One-time wiring for the shared interface rendered by snippets/umbra-shop-ui.liquid.
  const initShop = () => {
    if (shopReady) return;
    const quickView = $('#umbra-quick-view');
    if (!quickView) return;
    shopReady = true;

    document.addEventListener('click', (event) => {
      const wishOpen = event.target.closest('[data-umbra-wish-open]');
      if (wishOpen) {
        openWishlist();
        return;
      }
      const button = event.target.closest('[data-umbra-card] [data-action]');
      if (!button) return;
      const id = button.closest('[data-umbra-card]').dataset.id;
      const action = button.dataset.action;
      if (action === 'wishlist') toggleWish(id);
      else if (action === 'compare') toggleCompare(id);
      else if (action === 'quick') openQuickView(id);
      else if (action === 'cart') addToCart(id);
    });

    $('[data-qv-cart]', quickView).addEventListener('click', () => {
      addToCart(currentQuickView);
      quickView.close();
    });
    $('[data-qv-wish]', quickView).addEventListener('click', () => toggleWish(currentQuickView));
    $('[data-umbra-compare-open]').addEventListener('click', openCompare);
    $('[data-umbra-compare-clear]').addEventListener('click', () => {
      compare = [];
      renderState();
      notify(text('compareCleared'));
    });

    $$('dialog.umbra-modal').forEach((dialog) => {
      $('[data-umbra-close]', dialog).addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener('close', () => {
        if (dialog === quickView) currentQuickView = null;
      });
    });
  };

  const initProducts = (root) => {
    $$('[data-umbra-card]', root).forEach((card) => {
      const { id, title, category, price, compare: comparePrice, image, alt, url, variant } = card.dataset;
      products[id] = { id, title, category, price, compare: comparePrice, image, alt, url, variant };
    });
    initShop();
    wish = wish.filter((id) => products[id]);
    compare = compare.filter((id) => products[id]);
    renderState();
  };

  /* scroll reveal */

  let revealObserver = null;

  const revealSelector = [
    '.umbra-tile',
    '.umbra-products .umbra-sec-title',
    '.umbra-products .umbra-sec-sub',
    '.umbra-card',
    '.umbra-products__more',
    '.umbra-deals__hot',
    '.umbra-deals__sale',
    '.umbra-blog .umbra-sec-title',
    '.umbra-blog .umbra-sec-sub',
    '.umbra-blog__row > *',
    '.umbra-insta__row > *',
    '.umbra-subscribe__copy',
    '.umbra-testi',
    '.umbra-footer__cols > *',
    '.umbra-pay',
    '.umbra-copy',
  ].join(', ');

  const initReveal = (root) => {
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
            node.classList.remove('umbra-reveal', 'is-in');
            node.style.removeProperty('--umbra-d');
          });
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    const targets = $$(revealSelector, root).filter((node) => !node.dataset.revealed);
    targets.forEach((node) => {
      node.dataset.revealed = 'true';
      const siblings = Array.from(node.parentElement.children).filter((child) => child.matches(revealSelector));
      node.style.setProperty('--umbra-d', `${(siblings.indexOf(node) % 6) * 0.08}s`);
      node.classList.add('umbra-reveal');
      revealObserver.observe(node);
    });
  };

  const init = (root = document) => {
    initNav(root);
    initCarousels(root);
    initShowcase(root);
    initCountdown(root);
    initProducts(root);
    initReveal(root);
  };

  init();
  document.addEventListener('shopify:section:load', (event) => init(event.target));
})();
