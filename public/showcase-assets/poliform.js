(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const revealSelector = [
    '.cid-hero__title',
    '.cid-hero__text',
    '.cid-hero__video',
    '.cid-hero__badge',
    '.cid-collection__head > .cid-heading',
    '.cid-collection__head-right > *',
    '.cid-card',
    '.cid-minimal__photo',
    '.cid-side-card',
    '.cid-stat',
    '.cid-timeless__img',
    '.cid-timeless__text > *',
    '.cid-footer__cta > *',
    '.cid-footer__img',
    '.cid-footer__col',
    '.cid-footer__logo',
  ].join(', ');

  let revealObserver = null;
  let countObserver = null;

  const initReveal = (scope) => {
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
            node.classList.remove('cid-reveal', 'is-in');
            node.style.removeProperty('--cid-d');
          });
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    const targets = Array.from(scope.querySelectorAll(revealSelector)).filter((node) => !node.dataset.revealed);
    targets.forEach((node) => {
      node.dataset.revealed = 'true';
      const siblings = Array.from(node.parentElement.children).filter((child) => child.matches(revealSelector));
      node.style.setProperty('--cid-d', `${(siblings.indexOf(node) % 6) * 0.08}s`);
      node.classList.add('cid-reveal');
      revealObserver.observe(node);
    });
  };

  /* stats count up from zero, keeping any suffix such as "+" */

  const initCountUp = (scope) => {
    countObserver ??= new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const { target } = entry;
          countObserver.unobserve(target);
          const textNode = target.countNode;
          const end = target.countEnd;
          const suffix = target.countSuffix;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / 1400, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            textNode.nodeValue = `${Math.round(end * eased)}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );

    scope.querySelectorAll('.cid-stat__num').forEach((num) => {
      if (num.dataset.counted) return;
      const textNode = Array.from(num.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      const match = textNode?.nodeValue.match(/^(\d+)(\D*)$/);
      if (!match || Number(match[1]) < 10) return;
      num.dataset.counted = 'true';
      num.countNode = textNode;
      num.countEnd = Number(match[1]);
      num.countSuffix = match[2];
      textNode.nodeValue = `0${match[2]}`;
      countObserver.observe(num);
    });
  };

  const init = (scope) => {
    initReveal(scope);
    initCountUp(scope);
  };

  init(document);
  document.addEventListener('shopify:section:load', (event) => {
    if (event.target instanceof Element) init(event.target);
  });
})();
