(() => {
  const root = document.querySelector('.human-range');
  if (!root) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Count a number up from zero once its block is on screen.
  const countUp = (el) => {
    const end = Number(el.textContent.trim());
    if (!Number.isFinite(end) || reduceMotion.matches) return;
    const width = el.textContent.trim().length;
    const begin = performance.now();
    const tick = (now) => {
      const t = Math.min((now - begin) / 1300, 1);
      el.textContent = String(Math.round(end * (1 - (1 - t) ** 3))).padStart(width, '0');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Reveal: fade blocks in as they scroll into view, staggered within each section.
  const reveal = (node) => {
    node.classList.add('is-revealed');
    node.querySelectorAll('[data-hr-count]').forEach(countUp);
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
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );
    for (const group of root.querySelectorAll('section, footer')) {
      group.querySelectorAll('[data-reveal]').forEach((node, index) => {
        node.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`);
        observer.observe(node);
      });
    }
  } else {
    root.querySelectorAll('[data-reveal]').forEach(reveal);
  }

  // Word ticker behind the phone: duplicate the words once so the loop is seamless.
  const ticker = root.querySelector('[data-hr-ticker]');
  if (ticker && !reduceMotion.matches) {
    ticker.append(...[...ticker.children].map((node) => node.cloneNode(true)));
    ticker.classList.add('is-moving');
  }

  // Mobility journey: each day moves the marker along the curve; the arrows step the week.
  const journey = root.querySelector('[data-hr-journey]');
  if (journey) {
    const curve = journey.querySelector('[data-hr-curve]');
    const marker = journey.querySelector('[data-hr-marker]');
    const dot = journey.querySelector('[data-hr-dot]');
    const days = [...journey.querySelectorAll('.days button')];
    const range = journey.querySelector('[data-hr-range]');
    // Day centres in chart coordinates, matching the circles under the chart.
    const DAY_X = [284, 314.5, 345, 375, 405.5, 436, 466.5];
    const pointAtX = (x) => {
      const total = curve.getTotalLength();
      let low = 0;
      let high = total;
      for (let i = 0; i < 24; i++) {
        const mid = (low + high) / 2;
        if (curve.getPointAtLength(mid).x < x) low = mid;
        else high = mid;
      }
      return curve.getPointAtLength(high);
    };
    const select = (button) => {
      const index = days.indexOf(button);
      const point = pointAtX(Math.min(DAY_X[index], 466));
      marker.setAttribute('transform', `translate(${point.x} 0)`);
      dot.setAttribute('cy', String(point.y));
      for (const day of days) day.setAttribute('aria-pressed', String(day === button));
    };
    journey.querySelector('.days').addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (button) select(button);
    });

    const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
    let start = new Date(2025, 10, 15);
    for (const button of journey.querySelectorAll('[data-hr-week]')) {
      button.addEventListener('click', () => {
        start = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * Number(button.dataset.hrWeek));
        const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
        range.textContent = `${format.format(start)} - ${format.format(end)}`;
      });
    }
  }

  // Routine tabs: one pressed at a time. Every tab shows the same sport cards.
  const tabs = root.querySelector('[data-hr-tabs]');
  tabs?.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const tab of tabs.querySelectorAll('button')) tab.setAttribute('aria-pressed', String(tab === button));
  });

  // Sport rail: start centred on the running card, as in the design, without moving the page.
  const rail = root.querySelector('[data-hr-rail]');
  const startCard = rail?.querySelector('[data-hr-start]');
  const centre = () => {
    if (!rail || !startCard) return;
    rail.scrollLeft = startCard.offsetLeft - (rail.clientWidth - startCard.offsetWidth) / 2;
  };
  centre();
  window.addEventListener('load', centre, { once: true });
})();
