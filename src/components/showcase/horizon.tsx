export const title = 'Horizon Bay Resort – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/horizon" />
      <meta
        name="description"
        content="Discover Horizon Bay Resort, a serene coastal retreat with breathtaking views and unforgettable experiences."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/horizon" />
      <meta property="og:title" content="Horizon Bay Resort" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Horizon Bay Resort" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        media="(max-width: 767px)"
        imageSrcSet="/showcase-assets/horizon-hero-mobile-800.avif 800w, /showcase-assets/horizon-hero-mobile-1400.avif 1400w, /showcase-assets/horizon-hero-mobile-1600.avif 1600w, /showcase-assets/horizon-hero-mobile-2300.avif 2300w"
        imageSizes="767px"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        media="(min-width: 768px)"
        imageSrcSet="/showcase-assets/horizon-hero-1000.avif 1000w, /showcase-assets/horizon-hero-1600.avif 1600w, /showcase-assets/horizon-hero-2400.avif 2400w"
        imageSizes="max(100vw, 1659px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/horizon-inter.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/horizon.css" />
      <style
        dangerouslySetInnerHTML={{
          __html: `*,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      body {
        margin: 0;
      }`,
        }}
      />
    </>
  );
}

export default function Page() {
  return (
    <>
      <script src="/showcase-assets/horizon.js" defer />
      <main id="MainContent" role="main">
        <HorizonMain />
      </main>
    </>
  );
}

function HorizonMain() {
  return (
    <div id="shopify-section-horizon__main" className="shopify-section horizon">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="navbar__inner">
          <div className="navbar__brand-slot">
            <a
              className="logo"
              href="#top"
              aria-label="Horizon Bay Resort home"
            >
              <img
                className="logo__mark"
                src="/showcase-assets/horizon-logo-mark.svg"
                alt=""
                width="20"
                height="20"
              />
              <span className="logo__name">{'Horizon'}</span>
              <span className="logo__subname">{'Bay Resort'}</span>
            </a>
          </div>
          <div
            className="navbar__links"
            id="horizon-menu-horizon__main"
            data-horizon-menu=""
          >
            <a href="#about">
              {'About'}
              <img
                src="/showcase-assets/horizon-nav-link.svg"
                alt=""
                width="12"
                height="12"
              />
            </a>
            <a href="#gallery">
              {'Gallery'}
              <img
                src="/showcase-assets/horizon-nav-link.svg"
                alt=""
                width="12"
                height="12"
              />
            </a>
            <a href="#restaurant">
              {'Restaurant'}
              <img
                src="/showcase-assets/horizon-nav-link.svg"
                alt=""
                width="12"
                height="12"
              />
            </a>
            <a href="#experiences">
              {'Pool & Lounge'}
              <img
                src="/showcase-assets/horizon-nav-link.svg"
                alt=""
                width="12"
                height="12"
              />
            </a>
          </div>
          <div className="navbar__actions">
            <time dateTime="2025-03-13">{'March 13, 2025'}</time>
            <a
              className="navbar__calendar"
              href="#footer"
              aria-label="Book a stay"
            >
              <span className="calendar-icon" aria-hidden="true">
                <img
                  className="calendar-icon__frame"
                  src="/showcase-assets/horizon-calendar-frame.svg"
                  alt=""
                  width="18"
                  height="16"
                />
                <img
                  className="calendar-icon__plus"
                  src="/showcase-assets/horizon-calendar-plus.svg"
                  alt=""
                  width="5"
                  height="5"
                />
                <img
                  className="calendar-icon__tab calendar-icon__tab--left"
                  src="/showcase-assets/horizon-calendar-tab.svg"
                  alt=""
                  width="1"
                  height="3"
                />
                <img
                  className="calendar-icon__tab calendar-icon__tab--right"
                  src="/showcase-assets/horizon-calendar-tab.svg"
                  alt=""
                  width="1"
                  height="3"
                />
                <img
                  className="calendar-icon__rule"
                  src="/showcase-assets/horizon-calendar-rule.svg"
                  alt=""
                  width="17"
                  height="1"
                />
              </span>
            </a>
            <button
              className="navbar__menu"
              type="button"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="horizon-menu-horizon__main"
              data-horizon-menu-toggle=""
              data-label-open="Open menu"
              data-label-close="Close menu"
            >
              <img
                src="/showcase-assets/horizon-menu.svg"
                alt=""
                width="20"
                height="14"
              />
            </button>
          </div>
        </div>
      </nav>
      <header className="hero" id="top">
        <picture>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet="/showcase-assets/horizon-hero-mobile-800.avif 800w, /showcase-assets/horizon-hero-mobile-1400.avif 1400w, /showcase-assets/horizon-hero-mobile-1600.avif 1600w, /showcase-assets/horizon-hero-mobile-2300.avif 2300w"
            sizes="767px"
          />
          <source
            media="(max-width: 767px)"
            srcSet="/showcase-assets/horizon-hero-mobile-800.webp 800w, /showcase-assets/horizon-hero-mobile-1400.webp 1400w, /showcase-assets/horizon-hero-mobile-1600.webp 1600w, /showcase-assets/horizon-hero-mobile-2300.webp 2300w"
            sizes="767px"
          />
          <source
            type="image/avif"
            srcSet="/showcase-assets/horizon-hero-1000.avif 1000w, /showcase-assets/horizon-hero-1600.avif 1600w, /showcase-assets/horizon-hero-2400.avif 2400w"
            sizes="max(100vw, 1659px)"
          />
          <img
            className="hero__image"
            src="/showcase-assets/horizon-hero-1600.webp"
            srcSet="/showcase-assets/horizon-hero-1000.webp 1000w, /showcase-assets/horizon-hero-1600.webp 1600w, /showcase-assets/horizon-hero-2400.webp 2400w"
            sizes="max(100vw, 1659px)"
            alt="Horizon Bay's modern oceanfront resort"
            width="1452"
            height="814"
            fetchPriority="high"
          />
        </picture>
        <div className="hero__fade" aria-hidden="true" />
        <div className="hero__copy" data-reveal="">
          <h1>{'Where Serenity Meets Luxury'}</h1>
          <p>
            {
              ' Discover a serene coastal retreat with breathtaking views, world-class service, and unforgettable experiences. '
            }
          </p>
        </div>
        <a className="hero__explore" href="#about" data-reveal="">
          <span>{'Explore more'}</span>
          <span className="hero__explore-icon">
            <img
              src="/showcase-assets/horizon-arrow-hero.svg"
              alt=""
              width="24"
              height="24"
            />
          </span>
        </a>
      </header>
      <section
        className="about section"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="container about__layout">
          <div data-reveal="">
            <span className="pill-label pill-label--dark">
              {'Horizon Bay Resort'}
            </span>
          </div>
          <div className="about__body">
            <div data-reveal="">
              <h2 className="about__statement" id="about-title">
                {' Nestled in a breathtaking coastal bay, Horizon Bay Resort'}
                <span className="about__inline-image">
                  <img
                    src="/showcase-assets/horizon-about-272.webp"
                    alt="Horizon Bay cliffside architecture at dusk"
                    width="136"
                    height="78"
                    loading="lazy"
                  />
                </span>
                {'is the ultimate escape for those '}
                <span>{'seeking peace and luxury.'}</span>
              </h2>
            </div>
            <div className="about__details">
              <div className="amenities">
                <div className="amenity" data-reveal="">
                  <span className="amenity__icon">
                    <img
                      src="/showcase-assets/horizon-icon-beach.svg"
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                  </span>
                  <span>{'Private Beach'}</span>
                </div>
                <div className="amenity" data-reveal="">
                  <span className="amenity__icon">
                    <img
                      src="/showcase-assets/horizon-icon-sunset.svg"
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                  </span>
                  <span>{'Ocean Views'}</span>
                </div>
                <div className="amenity" data-reveal="">
                  <span className="amenity__icon">
                    <img
                      src="/showcase-assets/horizon-icon-dining.svg"
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                  </span>
                  <span>{'Seaside Dining'}</span>
                </div>
                <div className="amenity" data-reveal="">
                  <span className="amenity__icon">
                    <img
                      src="/showcase-assets/horizon-icon-spa.svg"
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                  </span>
                  <span>{'Exclusive Spa'}</span>
                </div>
              </div>
              <div data-reveal="">
                <p className="about__note">
                  {
                    ' Finding both solace and stimulus in the heart of the city,'
                  }
                  <br />
                  {'forging a path to enduring vitality. '}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="accommodation section section--ruled"
        id="accommodation"
        aria-labelledby="accommodation-title"
      >
        <div className="container">
          <div className="section-heading section-heading--wide" data-reveal="">
            <h2 id="accommodation-title">{'Stay in Paradise'}</h2>
            <p>
              {
                'Choose your dream accommodation, from elegant suites to private villas with infinity pools.'
              }
            </p>
          </div>
          <div className="section-body">
            <div className="section-action" data-reveal="">
              <span>{'View all'}</span>
              <strong>{'Rooms'}</strong>
              <a
                className="arrow-button arrow-button--right"
                aria-label="View all Rooms"
                href="#accommodation"
              >
                <img
                  src="/showcase-assets/horizon-arrow.svg"
                  alt=""
                  width="15"
                  height="18"
                  loading="lazy"
                />
              </a>
            </div>
            <div className="card-grid room-grid">
              <article className="room-card" data-reveal="">
                <div className="room-card__meta">
                  <span>{'01'}</span>
                  <div className="room-card__tags">
                    <span>{'Sunrise'}</span>
                    <span>{'Balcony'}</span>
                  </div>
                </div>
                <div className="room-card__image">
                  <img
                    src="/showcase-assets/horizon-room-oceanview.webp"
                    alt="Oceanview suite opening to a sunlit private balcony"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__copy">
                  <h3>{'Oceanview Suite'}</h3>
                  <p>
                    {
                      'Wake up to breathtaking sunrise views from your private balcony.'
                    }
                  </p>
                </div>
              </article>
              <article className="room-card" data-reveal="">
                <div className="room-card__meta">
                  <span>{'02'}</span>
                  <div className="room-card__tags">
                    <span>{'Infinity pool'}</span>
                    <span>{'Sky'}</span>
                  </div>
                </div>
                <div className="room-card__image">
                  <img
                    src="/showcase-assets/horizon-room-villa.webp"
                    alt="Modern private villa reflected in its infinity pool"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__copy">
                  <h3>{'Private Pool Villa'}</h3>
                  <p>
                    {
                      'Ultimate luxury with a private infinity pool and 24-hour butler service.'
                    }
                  </p>
                </div>
              </article>
              <article className="room-card" data-reveal="">
                <div className="room-card__meta">
                  <span>{'03'}</span>
                  <div className="room-card__tags">
                    <span>{'Tropical'}</span>
                    <span>{'Gardens'}</span>
                  </div>
                </div>
                <div className="room-card__image">
                  <img
                    src="/showcase-assets/horizon-room-garden.webp"
                    alt="Tropical garden retreat beside a turquoise resort pool"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__copy">
                  <h3>{'Garden Retreat Room'}</h3>
                  <p>
                    {
                      'Enjoy a tranquil stay surrounded by lush tropical gardens.'
                    }
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section
        className="image-separator"
        aria-label="Resort view"
        data-reveal=""
      >
        <img
          src="/showcase-assets/horizon-separator-1600.webp"
          srcSet="/showcase-assets/horizon-separator-900.webp 900w, /showcase-assets/horizon-separator-1600.webp 1600w, /showcase-assets/horizon-separator-2000.webp 2000w"
          sizes="(max-width: 767px) max(100vw, 125vh, 999px), max(100vw, 1657px)"
          alt="Infinity pool and modern cliffside villa at Horizon Bay"
          width="1657"
          height="929"
          loading="lazy"
        />
        <div className="image-separator__fade" aria-hidden="true" />
      </section>
      <section
        className="restaurant section"
        id="restaurant"
        aria-labelledby="restaurant-title"
        data-horizon-restaurant=""
      >
        <div className="container restaurant__inner">
          <div className="restaurant__heading" data-reveal="">
            <span className="pill-label pill-label--dark">
              {'Dining & Culinary'}
            </span>
            <h2 id="restaurant-title">{'A Taste of the Ocean'}</h2>
            <p>
              {
                'Indulge in exquisite coastal flavors made from the freshest ingredients.'
              }
            </p>
          </div>
          <div className="restaurant__images" data-reveal="">
            <div
              className="restaurant__image restaurant__image--2 restaurant__image--active"
              data-horizon-dish=""
            >
              <img
                src="/showcase-assets/horizon-restaurant-seafood.webp"
                alt="Chef-prepared seafood plate"
                width="300"
                height="440"
                loading="lazy"
              />
            </div>
            <div
              className="restaurant__image restaurant__image--3"
              data-horizon-dish=""
            >
              <img
                src="/showcase-assets/horizon-restaurant-grill.webp"
                alt="Grilled coastal dish at Horizon Bay Restaurant"
                width="300"
                height="440"
                loading="lazy"
              />
            </div>
            <div
              className="restaurant__image restaurant__image--1"
              data-horizon-dish=""
            >
              <img
                src="/showcase-assets/horizon-restaurant-cocktail.webp"
                alt="Coastal cocktail with fresh garnish"
                width="300"
                height="440"
                loading="lazy"
              />
            </div>
            <div className="restaurant__badge">
              <img
                src="/showcase-assets/horizon-badge-seafood.svg"
                alt=""
                width="42"
                height="42"
                loading="lazy"
              />
              <span>{'Seafood'}</span>
            </div>
          </div>
          <div className="restaurant__footer" data-reveal="">
            <div className="restaurant__identity">
              <span>
                <span data-horizon-dish-count="">{'01'}</span> <em>{'/ 03'}</em>
              </span>
              <strong>
                {'Horizon Bay'}
                <br />
                {'Restaurant'}
              </strong>
            </div>
            <div className="restaurant__reserve">
              <span>{'Reserve a Table'}</span>
              <a href="#footer" aria-label="Reserve a table">
                <span className="restaurant-calendar-icon" aria-hidden="true">
                  <img
                    className="restaurant-calendar-icon__frame"
                    src="/showcase-assets/horizon-reserve-frame.svg"
                    alt=""
                    width="17"
                    height="15"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__tab restaurant-calendar-icon__tab--left"
                    src="/showcase-assets/horizon-reserve-tab.svg"
                    alt=""
                    width="1"
                    height="3"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__tab restaurant-calendar-icon__tab--right"
                    src="/showcase-assets/horizon-reserve-tab.svg"
                    alt=""
                    width="1"
                    height="3"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__rule"
                    src="/showcase-assets/horizon-reserve-rule.svg"
                    alt=""
                    width="16"
                    height="1"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__dots restaurant-calendar-icon__dots--left"
                    src="/showcase-assets/horizon-reserve-dots.svg"
                    alt=""
                    width="2"
                    height="5"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__dots restaurant-calendar-icon__dots--center"
                    src="/showcase-assets/horizon-reserve-dots.svg"
                    alt=""
                    width="2"
                    height="5"
                    loading="lazy"
                  />
                  <img
                    className="restaurant-calendar-icon__dots restaurant-calendar-icon__dots--right"
                    src="/showcase-assets/horizon-reserve-dots.svg"
                    alt=""
                    width="2"
                    height="5"
                    loading="lazy"
                  />
                </span>
              </a>
            </div>
            <div className="restaurant__description">
              <p>
                {
                  'Enjoy fresh seafood while gazing at the stunning ocean views.'
                }
              </p>
              <div
                className="carousel-buttons"
                role="group"
                aria-label="Restaurant gallery controls"
              >
                <button
                  className="arrow-button arrow-button--left"
                  type="button"
                  aria-label="Previous restaurant image"
                  data-horizon-dish-step="-1"
                >
                  <img
                    src="/showcase-assets/horizon-arrow-muted.svg"
                    alt=""
                    width="12"
                    height="12"
                    loading="lazy"
                  />
                </button>
                <button
                  className="arrow-button arrow-button--right"
                  type="button"
                  aria-label="Next restaurant image"
                  data-horizon-dish-step="1"
                >
                  <img
                    src="/showcase-assets/horizon-arrow-small.svg"
                    alt=""
                    width="12"
                    height="12"
                    loading="lazy"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="experiences section"
        id="experiences"
        aria-labelledby="experiences-title"
        data-horizon-experiences=""
      >
        <div className="container">
          <div className="experiences__heading" data-reveal="">
            <h2 id="experiences-title">
              {' Adventure Awaits You. From relaxation to adventure, choose '}
              <span>{'the experience that suits you best.'}</span>
            </h2>
          </div>
          <div className="section-body">
            <div className="section-action" data-reveal="">
              <span>{'Explore'}</span>
              <strong>{'Experiences'}</strong>
              <a
                className="arrow-button arrow-button--right"
                aria-label="Explore Experiences"
                href="#experiences"
              >
                <img
                  src="/showcase-assets/horizon-arrow.svg"
                  alt=""
                  width="15"
                  height="18"
                  loading="lazy"
                />
              </a>
            </div>
            <div className="experiences__content">
              <div className="experiences__meta" data-reveal="">
                <span className="pill-label pill-label--dark">
                  {'Activities & Experiences'}
                </span>
                <div>
                  <p>
                    <strong data-horizon-experience-number="">{'02'}</strong>
                    {' / 04'}
                  </p>
                  <span data-horizon-experience-description="">
                    {'Romantic sunset cruise, private yacht trip.'}
                  </span>
                </div>
              </div>
              <div className="experiences__categories">
                <div data-reveal="">
                  <button
                    type="button"
                    aria-pressed="false"
                    data-horizon-experience="0"
                    data-number="01"
                    data-description="Guided snorkeling, paddleboarding, and reef discovery."
                  >
                    {'Water Activities'}
                  </button>
                </div>
                <div data-reveal="">
                  <button
                    className="is-active"
                    type="button"
                    aria-pressed="true"
                    data-horizon-experience="1"
                    data-number="02"
                    data-description="Romantic sunset cruise, private yacht trip."
                  >
                    {'Sunset & Cruise'}
                  </button>
                </div>
                <div data-reveal="">
                  <button
                    type="button"
                    aria-pressed="false"
                    data-horizon-experience="2"
                    data-number="03"
                    data-description="Oceanfront yoga, spa rituals, and restorative treatments."
                  >
                    {'Wellness & Relaxation'}
                  </button>
                </div>
                <div data-reveal="">
                  <button
                    type="button"
                    aria-pressed="false"
                    data-horizon-experience="3"
                    data-number="04"
                    data-description="Private celebrations, curated dinners, and waterfront ceremonies."
                  >
                    {'Special Events'}
                  </button>
                </div>
              </div>
              <div className="experiences__image" data-reveal="">
                <img
                  src="/showcase-assets/horizon-separator-900.webp"
                  srcSet="/showcase-assets/horizon-separator-900.webp 900w, /showcase-assets/horizon-separator-1600.webp 1600w, /showcase-assets/horizon-separator-2000.webp 2000w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                  alt="Guests exploring the water around Horizon Bay"
                  width="440"
                  height="300"
                  loading="lazy"
                  data-horizon-experience-image=""
                  hidden
                />
                <img
                  src="/showcase-assets/horizon-cruise-900.webp"
                  srcSet="/showcase-assets/horizon-cruise-900.webp 900w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                  alt="Couple enjoying a sunset cruise at Horizon Bay"
                  width="440"
                  height="300"
                  loading="lazy"
                  data-horizon-experience-image=""
                />
                <img
                  src="/showcase-assets/horizon-lounge-900.webp"
                  srcSet="/showcase-assets/horizon-lounge-900.webp 900w, /showcase-assets/horizon-lounge-1140.webp 1140w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                  alt="Oceanfront relaxation lounge among palm trees"
                  width="440"
                  height="300"
                  loading="lazy"
                  data-horizon-experience-image=""
                  hidden
                />
                <img
                  src="/showcase-assets/horizon-dining-900.webp"
                  srcSet="/showcase-assets/horizon-dining-900.webp 900w, /showcase-assets/horizon-dining-1600.webp 1600w"
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 38vw, 440px"
                  alt="Private outdoor celebration at Horizon Bay"
                  width="440"
                  height="300"
                  loading="lazy"
                  data-horizon-experience-image=""
                  hidden
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="gallery"
        id="gallery"
        aria-labelledby="gallery-title"
        data-horizon-gallery=""
      >
        <img
          className="gallery__background-image gallery__background-image--idle"
          src="/showcase-assets/horizon-gallery-villa-1600.webp"
          srcSet="/showcase-assets/horizon-gallery-villa-900.webp 900w, /showcase-assets/horizon-gallery-villa-1600.webp 1600w, /showcase-assets/horizon-gallery-villa-2000.webp 2000w"
          sizes="(max-width: 767px) max(100vw, 1391px), max(100vw, 1657px)"
          alt=""
          aria-hidden="true"
          width="1440"
          height="929"
          loading="lazy"
          data-horizon-gallery-previous=""
        />
        <img
          className="gallery__background gallery__background-image gallery__background-image--active"
          src="/showcase-assets/horizon-gallery-villa-1600.webp"
          srcSet="/showcase-assets/horizon-gallery-villa-900.webp 900w, /showcase-assets/horizon-gallery-villa-1600.webp 1600w, /showcase-assets/horizon-gallery-villa-2000.webp 2000w"
          sizes="(max-width: 767px) max(100vw, 1391px), max(100vw, 1657px)"
          alt="Horizon Bay villa and infinity pool at twilight"
          width="1440"
          height="929"
          loading="lazy"
          data-horizon-gallery-active=""
        />
        <img
          className="gallery__mask"
          src="/showcase-assets/horizon-gallery-mask.svg"
          alt=""
          aria-hidden="true"
          width="1440"
          height="929"
          loading="lazy"
        />
        <template data-horizon-gallery-slides="" />
        <div className="gallery__content container">
          <div className="gallery__heading" data-reveal="">
            <h2 id="gallery-title" aria-label="See the Beauty of Horizon Bay">
              {'See the Beauty of'}
              <br />
              {'Horizon Bay'}
            </h2>
            <p>
              {'Let the pictures speak—take a glimpse of'}
              <br />
              {'the paradise waiting for you.'}
            </p>
          </div>
          <div className="gallery__rail">
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Traditional island performer in ceremonial dress"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="1"
            >
              <img
                src="/showcase-assets/horizon-thumb-performer.webp"
                alt="Traditional island performer in ceremonial dress"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Couple relaxing on a yacht at sunset"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="2"
            >
              <img
                src="/showcase-assets/horizon-thumb-yacht.webp"
                alt="Couple relaxing on a yacht at sunset"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Guests enjoying a private outdoor dining experience"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="3"
            >
              <img
                src="/showcase-assets/horizon-thumb-dining.webp"
                alt="Guests enjoying a private outdoor dining experience"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Guest riding a horse beside the resort"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="4"
            >
              <img
                src="/showcase-assets/horizon-thumb-horse.webp"
                alt="Guest riding a horse beside the resort"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Ocean-facing lounge among palm trees"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="5"
            >
              <img
                src="/showcase-assets/horizon-thumb-lounge.webp"
                alt="Ocean-facing lounge among palm trees"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <button
              className="gallery__thumb"
              type="button"
              aria-label="View Sculptural outdoor fireplace at Horizon Bay"
              aria-pressed="false"
              data-reveal=""
              data-horizon-gallery-thumb="6"
            >
              <img
                src="/showcase-assets/horizon-thumb-fireplace.webp"
                alt="Sculptural outdoor fireplace at Horizon Bay"
                width="140"
                height="200"
                loading="lazy"
              />
            </button>
            <a className="gallery__cta" href="#blog" data-reveal="">
              <span>
                {'Explore'}
                <br />
                {'Our Gallery'}
              </span>
              <span className="gallery__cta-button">
                <img
                  src="/showcase-assets/horizon-arrow.svg"
                  alt=""
                  width="16"
                  height="16"
                  loading="lazy"
                />
              </span>
            </a>
          </div>
        </div>
      </section>
      <section
        className="blog section section--ruled"
        id="blog"
        aria-labelledby="blog-title"
      >
        <div className="container">
          <div className="section-heading section-heading--blog" data-reveal="">
            <h2 id="blog-title" aria-label={'Explore & Get Inspired'}>
              {'Explore & Get'}
              <br />
              {'Inspired'}
            </h2>
            <p>
              {'Discover travel tips, destination guides, and guest stories.'}
            </p>
          </div>
          <div className="section-body">
            <div className="section-action" data-reveal="">
              <span>{'Read more'}</span>
              <strong>{'Articles'}</strong>
              <a
                className="arrow-button arrow-button--right"
                aria-label="Read more Articles"
                href="#blog"
              >
                <img
                  src="/showcase-assets/horizon-arrow.svg"
                  alt=""
                  width="15"
                  height="18"
                  loading="lazy"
                />
              </a>
            </div>
            <div className="card-grid article-grid">
              <article className="article-card" data-reveal="">
                <div className="article-card__image">
                  <img
                    src="/showcase-assets/horizon-blog-activities.webp"
                    alt="Guests swimming in clear blue water at Horizon Bay"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="article-card__copy">
                  <time>{'Mar 12, 2025'}</time>
                  <h3>{'5 Must-Do Activities at Horizon Bay'}</h3>
                </div>
              </article>
              <article className="article-card" data-reveal="">
                <div className="article-card__image">
                  <img
                    src="/showcase-assets/horizon-blog-honeymoon.webp"
                    alt="Newlyweds celebrating together on the beach"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="article-card__copy">
                  <time>{'Mar 8, 2025'}</time>
                  <h3>{'A Honeymoon Guide by the Beach'}</h3>
                </div>
              </article>
              <article className="article-card" data-reveal="">
                <div className="article-card__image">
                  <img
                    src="/showcase-assets/horizon-blog-room.webp"
                    alt="Ocean view from a Horizon Bay guest room"
                    width="215"
                    height="300"
                    loading="lazy"
                  />
                </div>
                <div className="article-card__copy">
                  <time>{'Feb 7, 2025'}</time>
                  <h3>{'How to Choose the Perfect Room for Your Stay'}</h3>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer" id="footer">
        <img
          className="footer__background"
          src="/showcase-assets/horizon-footer-1600.webp"
          srcSet="/showcase-assets/horizon-footer-1000.webp 1000w, /showcase-assets/horizon-footer-1600.webp 1600w, /showcase-assets/horizon-footer-2000.webp 2000w"
          sizes="max(100vw, 146vh)"
          alt="Remote Horizon Bay retreat between the mountains and sea"
          width="1507"
          height="1030"
          loading="lazy"
        />
        <div className="footer__overlay" aria-hidden="true" />
        <div className="footer__content container">
          <div className="footer__contacts" data-reveal="">
            <div>
              <span>{'E-mail'}</span>
              <a href="mailto:Hello@horizonbay.com">{'Hello@horizonbay.com'}</a>
            </div>
            <div>
              <span>{'Phone'}</span>
              <a href="tel:+17045550127">{'(704) 555-0127'}</a>
            </div>
          </div>
          <div className="footer__cta" data-reveal="">
            <h2>
              {'Let’s Plan Your'}
              <br />
              {'Dream Getaway'}
            </h2>
            <p>
              {'Our team is ready to help you create the perfect vacation!'}
            </p>
            <a href="mailto:Hello@horizonbay.com">
              <span>{'Contact us'}</span>
              <img
                src="/showcase-assets/horizon-arrow.svg"
                alt=""
                width="20"
                height="20"
                loading="lazy"
              />
            </a>
          </div>
          <div className="footer__details" data-reveal="">
            <div>
              <span>{'Connect with us'}</span>
              <div className="footer__socials">
                <a href="#footer" aria-label="Facebook">
                  <img
                    src="/showcase-assets/horizon-social-facebook.svg"
                    alt=""
                    width="19"
                    height="19"
                    loading="lazy"
                  />
                </a>
                <a href="#footer" aria-label="LinkedIn">
                  <img
                    src="/showcase-assets/horizon-social-linkedin.svg"
                    alt=""
                    width="19"
                    height="19"
                    loading="lazy"
                  />
                </a>
                <a href="#footer" aria-label="Instagram">
                  <img
                    src="/showcase-assets/horizon-social-instagram.svg"
                    alt=""
                    width="19"
                    height="19"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
            <address>
              <span>{'Address'}</span>
              {' 1901 Thornridge Cir. Shiloh, Hawaii'}
              <br />
              {'81063 '}
            </address>
          </div>
          <div className="footer__legal" data-reveal="">
            <small>{'© 2025 HORIZON co.,ltd. All Rights Reserved.'}</small>
            <div>
              <a href="#footer">{'Privacy Policy'}</a>
              <a href="#footer">{'Terms & Conditions'}</a>
              <a href="#footer">{'Cookie Policy'}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
