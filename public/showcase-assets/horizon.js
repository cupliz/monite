(() => {
  const root = document.querySelector('.horizon');
  if (!root) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Reveal: fade blocks in as they scroll into view, staggered by their order within each section.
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
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    for (const node of revealTargets) {
      const scope = node.closest('section, header, footer') || node.parentElement;
      const index = scope ? [...scope.querySelectorAll('[data-reveal]')].indexOf(node) : 0;
      node.style.setProperty('--reveal-delay', `${Math.max(index, 0) * 120}ms`);
      observer.observe(node);
    }
  } else {
    revealTargets.forEach(reveal);
  }

  // Menu: below 1200px the nav links collapse into a dropdown toggled by the menu button.
  const menu = root.querySelector('[data-horizon-menu]');
  const menuToggle = root.querySelector('[data-horizon-menu-toggle]');

  const setMenu = (open) => {
    if (!menu || !menuToggle) return;
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? menuToggle.dataset.labelClose : menuToggle.dataset.labelOpen);
  };
  const menuOpen = () => menuToggle?.getAttribute('aria-expanded') === 'true';

  // Restaurant: three dishes rotate through the left, center and right slots.
  const restaurant = root.querySelector('[data-horizon-restaurant]');
  const dishes = restaurant ? [...restaurant.querySelectorAll('[data-horizon-dish]')] : [];
  const dishCount = restaurant?.querySelector('[data-horizon-dish-count]');
  let dishIndex = 0;

  const showDish = (index) => {
    dishIndex = (index + dishes.length) % dishes.length;
    dishes.forEach((dish, position) => {
      const offset = (position - dishIndex + dishes.length) % dishes.length;
      const slot = offset === 0 ? 2 : offset === 1 ? 3 : 1;
      dish.className = `restaurant__image restaurant__image--${slot}`;
      dish.classList.toggle('restaurant__image--active', offset === 0);
    });
    if (dishCount) dishCount.textContent = String(dishIndex + 1).padStart(2, '0');
  };

  // Experiences: each category shows its number, description and image.
  const experiences = root.querySelector('[data-horizon-experiences]');
  const experienceButtons = experiences ? [...experiences.querySelectorAll('[data-horizon-experience]')] : [];
  const experienceImages = experiences ? [...experiences.querySelectorAll('[data-horizon-experience-image]')] : [];

  const showExperience = (button) => {
    const index = experienceButtons.indexOf(button);
    if (index < 0) return;
    experienceButtons.forEach((item, position) => {
      item.classList.toggle('is-active', position === index);
      item.setAttribute('aria-pressed', String(position === index));
    });
    experienceImages.forEach((image, position) => {
      image.hidden = position !== index;
    });
    const number = experiences.querySelector('[data-horizon-experience-number]');
    const description = experiences.querySelector('[data-horizon-experience-description]');
    if (number) number.textContent = button.dataset.number || '';
    if (description) description.textContent = button.dataset.description || '';
  };

  // Gallery: the background advances every 5s; the previous image fades out over the new one.
  const gallery = root.querySelector('[data-horizon-gallery]');
  const activeImage = gallery?.querySelector('[data-horizon-gallery-active]');
  const previousImage = gallery?.querySelector('[data-horizon-gallery-previous]');
  const slideTemplate = gallery?.querySelector('[data-horizon-gallery-slides]');
  const slides = slideTemplate instanceof HTMLTemplateElement ? [...slideTemplate.content.querySelectorAll('img')] : [];
  const thumbs = gallery ? [...gallery.querySelectorAll('[data-horizon-gallery-thumb]')] : [];
  let slideIndex = 0;
  let slideTimer;
  let galleryPaused = false;

  const applySlide = (image, slide) => {
    image.srcset = slide.getAttribute('srcset') || '';
    image.src = slide.getAttribute('src') || '';
  };

  const scheduleSlide = () => {
    window.clearInterval(slideTimer);
    if (galleryPaused || reducedMotion.matches || slides.length < 2) return;
    slideTimer = window.setInterval(() => showSlide(slideIndex + 1), 5000);
  };

  const showSlide = (index) => {
    const next = index % slides.length;
    if (next === slideIndex || !activeImage || !previousImage) return;
    applySlide(previousImage, slides[slideIndex]);
    previousImage.classList.remove('gallery__background-image--idle', 'gallery__background-image--previous');
    void previousImage.offsetWidth;
    previousImage.classList.add('gallery__background-image--previous');
    slideIndex = next;
    applySlide(activeImage, slides[slideIndex]);
    activeImage.alt = slides[slideIndex].getAttribute('alt') || '';
    thumbs.forEach((thumb) => {
      const active = Number(thumb.dataset.horizonGalleryThumb) === slideIndex;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-pressed', String(active));
    });
    scheduleSlide();
  };

  // Pause the slideshow while the pointer or keyboard focus is inside the gallery.
  const setGalleryPaused = (paused) => {
    galleryPaused = paused;
    scheduleSlide();
  };
  gallery?.addEventListener('pointerenter', () => setGalleryPaused(true));
  gallery?.addEventListener('pointerleave', () => setGalleryPaused(gallery.contains(document.activeElement)));
  gallery?.addEventListener('focusin', () => setGalleryPaused(true));
  gallery?.addEventListener('focusout', (event) => {
    if (!gallery.contains(/** @type {Node | null} */ (event.relatedTarget))) setGalleryPaused(gallery.matches(':hover'));
  });
  reducedMotion.addEventListener('change', scheduleSlide);
  scheduleSlide();

  root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('[data-horizon-menu-toggle]')) {
      setMenu(!menuOpen());
      return;
    }
    if (menu?.contains(target) && target.closest('a')) {
      setMenu(false);
      return;
    }

    const dishStep = target.closest('[data-horizon-dish-step]');
    if (dishStep instanceof HTMLElement) {
      showDish(dishIndex + Number(dishStep.dataset.horizonDishStep));
      return;
    }

    const experience = target.closest('[data-horizon-experience]');
    if (experience) {
      showExperience(experience);
      return;
    }

    const thumb = target.closest('[data-horizon-gallery-thumb]');
    if (thumb instanceof HTMLElement) showSlide(Number(thumb.dataset.horizonGalleryThumb));
  });

  // Close the dropdown menu on Escape or a click outside it, returning focus to the toggle on Escape.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menuOpen()) return;
    setMenu(false);
    menuToggle?.focus();
  });
  document.addEventListener('click', (event) => {
    if (!menuOpen() || !(event.target instanceof Node)) return;
    if (menu?.contains(event.target) || menuToggle?.contains(event.target)) return;
    setMenu(false);
  });
})();
