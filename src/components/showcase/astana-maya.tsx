import type { CSSProperties } from 'react';

export const title = 'Astana Maya – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/astana-maya" />
      <meta
        name="description"
        content="Astana Maya is a property discovery platform with curated houses, apartments, and villas across Indonesia, from Canggu to Ubud."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/astana-maya" />
      <meta property="og:title" content="Astana Maya" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Astana Maya" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <link
        rel="preload"
        as="image"
        type="image/webp"
        media="(max-width: 760px)"
        href="/showcase-assets/astana-maya-hero-mobile.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        type="image/webp"
        media="(min-width: 761px)"
        href="/showcase-assets/astana-maya-hero.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/astana-maya-inter.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/astana-maya.css" />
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
      <script src="/showcase-assets/astana-maya.js" defer />
      <main id="MainContent" role="main">
        <AstanaMayaMain />
      </main>
    </>
  );
}

function AstanaMayaMain() {
  return (
    <div
      id="shopify-section-astana-maya__main"
      className="shopify-section astana-maya"
    >
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' } as CSSProperties}
        aria-hidden="true"
      >
        <defs>
          <symbol id="am-logo" viewBox="0 0 32 32">
            <g fill="currentColor">
              <path
                id="am-blade"
                d="M16 16V8.4c0-2.7 1.8-4.6 4.2-4.6 2.5 0 3.7 2.1 2.9 4.2-.5 1.4-1.4 2.5-2.9 3.7L16 16Z"
              />
              <use href="#am-blade" transform="rotate(90 16 16)" />
              <use href="#am-blade" transform="rotate(180 16 16)" />
              <use href="#am-blade" transform="rotate(270 16 16)" />
            </g>
          </symbol>
          <symbol id="am-arrow-left" viewBox="0 0 24 24">
            <path d="M20 12H5M11 6l-6 6 6 6" />
          </symbol>
          <symbol id="am-arrow-right" viewBox="0 0 24 24">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </symbol>
          <symbol id="am-home" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M12 3.2 2.8 11h2.5v8.6h5v-5.4h3.4v5.4h5V11h2.5z"
            />
          </symbol>
          <symbol id="am-expand" viewBox="0 0 12 12">
            <path d="M7.2 1.4h3.4v3.4M10.6 1.4 6.9 5.1M4.8 10.6H1.4V7.2M1.4 10.6l3.7-3.7" />
          </symbol>
          <symbol id="am-arrow-up-right" viewBox="0 0 24 24">
            <path d="M6 18 18 6M8 6h10v10" />
          </symbol>
          <symbol id="am-chevron" viewBox="0 0 16 16">
            <path d="m3.5 6 4.5 4.5L12.5 6" />
          </symbol>
          <symbol id="am-mail" viewBox="0 0 24 24">
            <rect x="4" y="6" width="16" height="12" rx="2.5" />
            <path d="m5 8 7 5 7-5" />
          </symbol>
          <symbol id="am-phone" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M8.4 4.2c.4-.4 1-.4 1.4 0l1.7 2.2c.3.4.3.9 0 1.3L10.7 8.8c.9 1.8 2.5 3.4 4.4 4.4l1.1-.8c.4-.3.9-.3 1.3 0l2.2 1.7c.4.3.5 1 .1 1.4l-1.2 1.4c-.6.7-1.5 1-2.4.8C10.8 16.7 7.2 13.2 6.1 8.2c-.2-.9.1-1.8.8-2.4z"
            />
          </symbol>
          <symbol id="am-play" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M8.5 5.6v12.8c0 .6.7 1 1.2.6l9.4-6.4c.5-.3.5-1 0-1.3L9.7 5c-.5-.4-1.2 0-1.2.6z"
            />
          </symbol>
          <symbol id="am-menu" viewBox="0 0 24 24">
            <path d="M4 8h16M4 16h16" />
          </symbol>
        </defs>
      </svg>
      <section className="hero" aria-labelledby="am-hero-title" id="top">
        <picture className="hero__media">
          <source
            media="(max-width: 760px)"
            srcSet="/showcase-assets/astana-maya-hero-mobile.webp"
            width="780"
            height="1271"
          />
          <img
            src="/showcase-assets/astana-maya-hero.webp"
            width="1440"
            height="1021"
            alt="A modern villa with glowing glass doors above a still pool at dusk"
            fetchPriority="high"
          />
        </picture>
        <header className="header">
          <a className="header__logo" href="#top" aria-label="Astana Maya home">
            <svg aria-hidden="true">
              <use href="#am-logo" />
            </svg>
          </a>
          <nav className="header__nav" aria-label="Primary navigation">
            <a href="#featured">{'Buy'}</a>
            <a href="#featured">{'Rent'}</a>
            <a href="#types">{'Property Type'}</a>
            <a href="#featured">{'Location'}</a>
          </nav>
          <div className="header__tools">
            <div className="chip">
              <a className="chip__phone" href="tel:+12345678900">
                {'+123 456 789 00'}
              </a>
              <div className="chip__icons">
                <a
                  className="chip__mail"
                  href="#"
                  aria-label="Email Astana Maya"
                >
                  <svg aria-hidden="true">
                    <use href="#am-mail" />
                  </svg>
                </a>
                <a
                  className="chip__call"
                  href="tel:+12345678900"
                  aria-label="Call Astana Maya"
                >
                  <svg aria-hidden="true">
                    <use href="#am-phone" />
                  </svg>
                </a>
              </div>
            </div>
            <button
              className="header__burger"
              type="button"
              aria-expanded="false"
              aria-controls="am-menu"
              aria-label="Open menu"
              data-am-menu-open=""
            >
              <svg aria-hidden="true">
                <use href="#am-menu" />
              </svg>
            </button>
          </div>
        </header>
        <dialog
          className="menu"
          id="am-menu"
          aria-label="Mobile navigation"
          data-am-menu=""
        >
          <nav>
            <a href="#featured">{'Buy'}</a>
            <a href="#featured">{'Rent'}</a>
            <a href="#types">{'Property Type'}</a>
            <a href="#featured">{'Location'}</a>
            <a href="tel:+12345678900">{'+123 456 789 00'}</a>
          </nav>
        </dialog>
        <p className="hero__meta">
          <span className="hero__tag">{'// 01 Place'}</span>{' '}
          <span className="hero__tagline">
            {'Best Properties Search Platform'}
          </span>{' '}
          <span className="hero__year">{'2025'}</span>
        </p>
        <p className="hero__lead">
          <span>{'Astana Maya helps you discover'}</span>{' '}
          <span>{'properties, including houses'}</span>{' '}
          <span>{'and apartments in Indonesia'}</span>
        </p>
        <h1 className="hero__title" id="am-hero-title">
          <span className="hero__word hero__word--1">{'Astana'}</span>{' '}
          <span className="hero__word hero__word--2">{'Maya'}</span>
        </h1>
        <article className="glass">
          <img
            className="glass__thumb"
            src="/showcase-assets/astana-maya-thumb-1.webp"
            width="156"
            height="152"
            alt=""
            fetchPriority="low"
          />
          <img
            className="glass__thumb"
            src="/showcase-assets/astana-maya-thumb-2.webp"
            width="156"
            height="152"
            alt=""
            fetchPriority="low"
          />
          <div className="glass__copy">
            <h2 className="glass__title">{'Andromeda Varde Private Villa'}</h2>
            <p className="glass__place">{'Ubud, Bali'}</p>
          </div>
          <a
            className="glass__expand"
            href="#"
            aria-label="View property: Andromeda Varde Private Villa"
          >
            <svg aria-hidden="true">
              <use href="#am-expand" />
            </svg>
          </a>
        </article>
      </section>
      <div className="wrap">
        <div className="finder" data-reveal="">
          <form className="search" role="search" action="/search" method="get">
            <div className="search__field">
              <label className="search__label" htmlFor="am-type-hero">
                {'Property type'}
              </label>
              <select className="search__select" id="am-type-hero" name="q">
                <option value="">{'Houses / apartments / villa'}</option>
                <option value="house">{'Houses'}</option>
                <option value="apartment">{'Apartment'}</option>
                <option value="villa">{'Villa'}</option>
              </select>
              <svg className="search__chevron" aria-hidden="true">
                <use href="#am-chevron" />
              </svg>
            </div>
            <div className="search__field">
              <label className="search__label" htmlFor="am-location-hero">
                {'Location'}
              </label>
              <select
                className="search__select"
                id="am-location-hero"
                name="location"
              >
                <option value="">{'Search city or area'}</option>
                <option>{'Canggu'}</option>
                <option>{'Ubud'}</option>
                <option>{'Pasuruan'}</option>
              </select>
              <svg className="search__chevron" aria-hidden="true">
                <use href="#am-chevron" />
              </svg>
            </div>
            <div className="search__field">
              <label className="search__label" htmlFor="am-price-hero">
                {'Price'}
              </label>
              <select
                className="search__select"
                id="am-price-hero"
                name="price"
              >
                <option value="">{'Select range budget'}</option>
                <option>{'Up to $66.5 Million'}</option>
                <option>{'Up to $460 Million'}</option>
              </select>
              <svg className="search__chevron" aria-hidden="true">
                <use href="#am-chevron" />
              </svg>
            </div>
            <button className="search__submit" type="submit">
              {'Discover'}
            </button>
          </form>
        </div>
        <section className="intro" aria-labelledby="am-intro-title">
          <h2 className="display" id="am-intro-title" data-reveal="">
            {'Astana Maya'}
          </h2>
          <p className="lede" data-reveal="">
            <strong>
              {
                'Astana Maya is a property discovery platform focused on thoughtfully'
              }
            </strong>
            {' curated houses, apartments, and villas across Indonesia.'}
          </p>
        </section>
        <div className="stepper" data-reveal="">
          <button
            className="stepper__btn"
            type="button"
            aria-label="Previous property type"
            data-am-step="-1"
          >
            <svg aria-hidden="true">
              <use href="#am-arrow-left" />
            </svg>
          </button>
          <a className="stepper__home" href="#top" aria-label="Back to top">
            <svg aria-hidden="true">
              <use href="#am-home" />
            </svg>
          </a>
          <button
            className="stepper__btn"
            type="button"
            aria-label="Next property type"
            data-am-step="1"
          >
            <svg aria-hidden="true">
              <use href="#am-arrow-right" />
            </svg>
          </button>
        </div>
        <section className="types" id="types" aria-label="Property types">
          <ul className="types__rail" data-am-rail="">
            <li className="type" data-reveal="">
              <div className="type__head">
                <h3>{'Houses'}</h3>
                <span>{'2345+'}</span>
              </div>
              <a
                className="type__media"
                href="#featured"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/showcase-assets/astana-maya-type-houses.webp"
                  width="394"
                  height="370"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
              </a>
              <div className="type__row">
                <h4>{'Arkana Intimate Cluster'}</h4>
                <a
                  className="plus"
                  href="#featured"
                  aria-label="View property: Arkana Intimate Cluster"
                >
                  <svg aria-hidden="true">
                    <use href="#am-expand" />
                  </svg>
                </a>
              </div>
              <p className="type__text">
                {
                  'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisements - all from...'
                }
              </p>
            </li>
            <li className="type" data-reveal="">
              <div className="type__head">
                <h3>{'Apartment'}</h3>
                <span>{'678+'}</span>
              </div>
              <a
                className="type__media"
                href="#featured"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/showcase-assets/astana-maya-type-apartment.webp"
                  width="394"
                  height="370"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
              </a>
              <div className="type__row">
                <h4>{'The Gunawarman Apartment'}</h4>
                <a
                  className="plus"
                  href="#featured"
                  aria-label="View property: The Gunawarman Apartment"
                >
                  <svg aria-hidden="true">
                    <use href="#am-expand" />
                  </svg>
                </a>
              </div>
              <p className="type__text">
                {
                  'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisements - all from...'
                }
              </p>
            </li>
            <li className="type" data-reveal="">
              <div className="type__head">
                <h3>{'Villa'}</h3>
                <span>{'543+'}</span>
              </div>
              <a
                className="type__media"
                href="#featured"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src="/showcase-assets/astana-maya-type-villa.webp"
                  width="396"
                  height="370"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
              </a>
              <div className="type__row">
                <h4>{'Seattle Santuy Villa'}</h4>
                <a
                  className="plus"
                  href="#featured"
                  aria-label="View property: Seattle Santuy Villa"
                >
                  <svg aria-hidden="true">
                    <use href="#am-expand" />
                  </svg>
                </a>
              </div>
              <p className="type__text">
                {
                  'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisements - all from...'
                }
              </p>
            </li>
          </ul>
        </section>
        <section
          className="estate"
          id="estate"
          aria-labelledby="am-estate-title"
        >
          <div className="estate__top">
            <h2
              className="display display--price"
              id="am-estate-title"
              data-reveal=""
            >
              <span>{'Bhirawa Varde'}</span> <span>{'$460 Million'}</span>
            </h2>
            <p className="kicker" data-reveal="">
              <span className="kicker__tag">{'// Best deals'}</span>{' '}
              <span className="kicker__text">
                {'Featured properties spotlight type a cluster'}
              </span>
            </p>
          </div>
          <div className="estate__name" data-reveal="">
            <h3>{'Bhirawara Verde Estate'}</h3>
            <p>{'Canggu, North Kuta, Bali Island'}</p>
          </div>
          <div className="estate__grid">
            <div className="estate__main" data-reveal="">
              <img
                src="/showcase-assets/astana-maya-bhirawa-main.webp"
                width="516"
                height="442"
                alt="A modern two-storey house with stone cladding, tall glass doors and a lily pond"
                loading="lazy"
                fetchPriority="low"
              />
            </div>
            <div className="estate__side" data-reveal="">
              <img
                className="estate__thumb"
                src="/showcase-assets/astana-maya-bhirawa-side.webp"
                width="292"
                height="218"
                alt="Timber-clad corner of the Bhirawa Varde house against a blue sky"
                loading="lazy"
                fetchPriority="low"
              />
              <div className="estate__info">
                <div className="row">
                  <h4>{'Start from $66.5 Million'}</h4>
                  <a
                    className="plus"
                    href="#"
                    aria-label="View property: Bhirawa Varde"
                  >
                    <svg aria-hidden="true">
                      <use href="#am-expand" />
                    </svg>
                  </a>
                </div>
                <p>
                  {
                    'Explore Bhirawa Residence, the perfect tool for effortlessly managing your property inv...'
                  }
                </p>
                <ul className="tags">
                  <li>{'5 Bedrooms'}</li>
                  <li>{'4 Bathrooms'}</li>
                  <li>{'2 Kitchen'}</li>
                </ul>
              </div>
            </div>
            <div className="estate__desc" data-reveal="">
              <h4>{'Description'}</h4>
              <p>
                {
                  'Discover the exclusive Bhirawa cluster, where you can seamlessly oversee your property investments, minimize empty units.'
                }
              </p>
              <img
                src="/showcase-assets/astana-maya-bhirawa-room.webp"
                width="284"
                height="216"
                alt="A calm living room with a green modular sofa and an arc floor lamp"
                loading="lazy"
                fetchPriority="low"
              />
            </div>
          </div>
        </section>
        <section className="area" aria-labelledby="am-area-title">
          <div className="area__top">
            <h2
              className="display display--area"
              id="am-area-title"
              data-reveal=""
            >
              <span>{'Land Area'}</span> <span>{'266 sqm'}</span>
            </h2>
            <p className="lede lede--dark" data-reveal="">
              <strong>
                {
                  'Discover the exclusive Bhirawa Varde cluster, where you can seamlessly'
                }
              </strong>
              {' oversee your property investments, minimize empty units.'}
            </p>
          </div>
          <div className="plan" data-reveal="">
            <img
              className="plan__img"
              src="/showcase-assets/astana-maya-floor.webp"
              width="1298"
              height="542"
              alt="Isometric cutaway of the second floor with two bedrooms, a walking closet and a balcony"
              loading="lazy"
              fetchPriority="low"
            />
            <div
              className="plan__tabs"
              role="group"
              aria-label="Floors"
              data-am-tabs=""
            >
              <button type="button" aria-pressed="false">
                {'1st Floor'}
              </button>
              <button type="button" aria-pressed="true">
                {'2nd floor'}
              </button>
              <button type="button" aria-pressed="false">
                {'3rd Floor'}
              </button>
            </div>
            <div className="plan__tip plan__tip--bed">
              <p>
                <strong>{'Bedroom area'}</strong>
                <span>{'266 sqm'}</span>
              </p>
              <p>{'featuring a cozy bedroom area...'}</p>
            </div>
            <div className="plan__tip plan__tip--closet">
              <p>
                <strong>{'Walking closet'}</strong>
                <span>{'24 sqm'}</span>
              </p>
              <p>{'Imagine a spacious walking clo...'}</p>
            </div>
            <button
              className="plan__play"
              type="button"
              aria-label="Play floor plan video"
            >
              <svg aria-hidden="true">
                <use href="#am-play" />
              </svg>
            </button>
          </div>
        </section>
        <section
          className="featured"
          id="featured"
          aria-labelledby="am-featured-title"
        >
          <div className="featured__top">
            <h2
              className="display display--featured"
              id="am-featured-title"
              data-reveal=""
            >
              <span>{'Featured'}</span> <span>{'Properties'}</span>
            </h2>
            <p className="lede lede--dark" data-reveal="">
              {
                'Astana Maya is a property discovery platform focused on thoughtfully curated houses, apartments, and villas across Indonesia.'
              }
            </p>
          </div>
          <div className="finder finder--plain" data-reveal="">
            <form
              className="search"
              role="search"
              action="/search"
              method="get"
            >
              <div className="search__field">
                <label className="search__label" htmlFor="am-type-featured">
                  {'Property type'}
                </label>
                <select
                  className="search__select"
                  id="am-type-featured"
                  name="q"
                >
                  <option value="">{'Houses / apartments / villa'}</option>
                  <option value="house">{'Houses'}</option>
                  <option value="apartment">{'Apartment'}</option>
                  <option value="villa">{'Villa'}</option>
                </select>
                <svg className="search__chevron" aria-hidden="true">
                  <use href="#am-chevron" />
                </svg>
              </div>
              <div className="search__field">
                <label className="search__label" htmlFor="am-location-featured">
                  {'Location'}
                </label>
                <select
                  className="search__select"
                  id="am-location-featured"
                  name="location"
                >
                  <option value="">{'Search city or area'}</option>
                  <option>{'Canggu'}</option>
                  <option>{'Ubud'}</option>
                  <option>{'Pasuruan'}</option>
                </select>
                <svg className="search__chevron" aria-hidden="true">
                  <use href="#am-chevron" />
                </svg>
              </div>
              <div className="search__field">
                <label className="search__label" htmlFor="am-price-featured">
                  {'Price'}
                </label>
                <select
                  className="search__select"
                  id="am-price-featured"
                  name="price"
                >
                  <option value="">{'Select range budget'}</option>
                  <option>{'Up to $66.5 Million'}</option>
                  <option>{'Up to $460 Million'}</option>
                </select>
                <svg className="search__chevron" aria-hidden="true">
                  <use href="#am-chevron" />
                </svg>
              </div>
              <button className="search__submit" type="submit">
                {'Discover'}
              </button>
            </form>
          </div>
          <div className="featured__grid">
            <div className="featured__col">
              <article className="prop" data-reveal="">
                <div className="prop__head">
                  <h3>{'Taman Dayu, Pasuruan'}</h3>
                  <span>{'60 sqm'}</span>
                </div>
                <div className="prop__body">
                  <img
                    className="prop__img"
                    src="/showcase-assets/astana-maya-prop-1.webp"
                    width="244"
                    height="222"
                    alt="An infinity pool looking out over a tropical garden and villa roofs"
                    loading="lazy"
                    fetchPriority="low"
                  />
                  <div className="prop__info">
                    <div className="row">
                      <h4>
                        {'Taman Araya Residence '}
                        <span>{'$ 66.5 Million'}</span>
                      </h4>
                      <a
                        className="plus plus--lg"
                        href="#"
                        aria-label="View property: Taman Araya Residence"
                      >
                        <svg aria-hidden="true">
                          <use href="#am-expand" />
                        </svg>
                      </a>
                    </div>
                    <p>
                      {
                        'Explore Bhirawa Residence, the perfect tool for effortlessly managing your property investments. Mo...'
                      }
                    </p>
                    <ul className="tags">
                      <li>{'5 Bedrooms'}</li>
                      <li>{'4 Bathrooms'}</li>
                      <li>{'2 Kitchen'}</li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="prop" data-reveal="">
                <div className="prop__head">
                  <h3>{'Slamet Riyadi, Oslo'}</h3>
                  <span>{'60 sqm'}</span>
                </div>
                <div className="prop__body">
                  <img
                    className="prop__img"
                    src="/showcase-assets/astana-maya-prop-2.webp"
                    width="244"
                    height="224"
                    alt="A timber slat facade in warm evening light"
                    loading="lazy"
                    fetchPriority="low"
                  />
                  <div className="prop__info">
                    <div className="row">
                      <h4>
                        {'The Gunawarman '}
                        <span>{'$ 66.5 Million'}</span>
                      </h4>
                      <a
                        className="plus plus--lg"
                        href="#"
                        aria-label="View property: The Gunawarman"
                      >
                        <svg aria-hidden="true">
                          <use href="#am-expand" />
                        </svg>
                      </a>
                    </div>
                    <p>
                      {
                        'Explore Bhirawa Residence, the perfect tool for effortlessly managing your property investments. Mo...'
                      }
                    </p>
                    <ul className="tags">
                      <li>{'5 Bedrooms'}</li>
                      <li>{'4 Bathrooms'}</li>
                      <li>{'2 Kitchen'}</li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
            <article className="prop prop--tall" data-reveal="">
              <div className="prop__head">
                <h3>{'Ubud, Gianyar Regency'}</h3>
                <span>{'60 sqm'}</span>
              </div>
              <img
                className="prop__img"
                src="/showcase-assets/astana-maya-prop-3.webp"
                width="516"
                height="368"
                alt="A villa roof among palm trees and dense jungle"
                loading="lazy"
                fetchPriority="low"
              />
              <div className="prop__info">
                <div className="row">
                  <h4>
                    {'Azzure Ubud Villa '}
                    <span>{'$ 66.5 Million'}</span>
                  </h4>
                  <a
                    className="plus plus--lg"
                    href="#"
                    aria-label="View property: Azzure Ubud Villa"
                  >
                    <svg aria-hidden="true">
                      <use href="#am-expand" />
                    </svg>
                  </a>
                </div>
                <p>
                  {
                    'Discover the Gunawarman Apartment, where you can easily oversee your property investments, minimize empty units, and craft smart, AI-enhanced a...'
                  }
                </p>
                <ul className="tags">
                  <li>{'5 Bedrooms'}</li>
                  <li>{'4 Bathrooms'}</li>
                  <li>{'2 Kitchen'}</li>
                  <li>{'2 Garden'}</li>
                </ul>
              </div>
            </article>
          </div>
        </section>
        <section
          className="banner"
          aria-label="Property types overview"
          data-reveal=""
        >
          <img
            className="banner__img"
            src="/showcase-assets/astana-maya-banner.webp"
            width="1298"
            height="524"
            alt="A hillside house in silhouette against an amber sunset over the sea"
            loading="lazy"
            fetchPriority="low"
          />
          <div className="banner__notch">
            <ul className="banner__cards">
              <li className="card">
                <div className="row">
                  <h3>{'Residence'}</h3>
                  <a
                    className="plus plus--sm"
                    href="#"
                    aria-label="View property: Residence"
                  >
                    <svg aria-hidden="true">
                      <use href="#am-expand" />
                    </svg>
                  </a>
                </div>
                <p>
                  {
                    'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisem...'
                  }
                </p>
              </li>
              <li className="card">
                <div className="row">
                  <h3>{'Apartment'}</h3>
                  <a
                    className="plus plus--sm"
                    href="#"
                    aria-label="View property: Apartment"
                  >
                    <svg aria-hidden="true">
                      <use href="#am-expand" />
                    </svg>
                  </a>
                </div>
                <p>
                  {
                    'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisem...'
                  }
                </p>
              </li>
              <li className="card">
                <div className="row">
                  <h3>{'Villa'}</h3>
                  <a
                    className="plus plus--sm"
                    href="#"
                    aria-label="View property: Villa"
                  >
                    <svg aria-hidden="true">
                      <use href="#am-expand" />
                    </svg>
                  </a>
                </div>
                <p>
                  {
                    'Effortlessly manage your real estate portfolio, reduce vacancies, and create AI-driven advertisem...'
                  }
                </p>
              </li>
            </ul>
            <img
              className="banner__thumb"
              src="/showcase-assets/astana-maya-banner-thumb.webp"
              width="336"
              height="112"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
          </div>
        </section>
      </div>
      <footer className="footer">
        <div className="footer__left" data-reveal="">
          <p className="lede lede--sm">
            <strong>
              {
                'Astana Maya is a property discovery platform focused on thoughtfully'
              }
            </strong>
            {' curated houses, apartments, and villas across Indonesia.'}
          </p>
          <div className="pill">
            <a href="#featured">{'Explore'}</a>
            <a className="pill__go" href="#">
              {'Subscribe'}
            </a>
          </div>
        </div>
        <div className="footer__right" data-reveal="">
          <p className="footer__sale">{'Special New Year Sale 15% Off'}</p>
          <nav className="footer__cols" aria-label="Footer navigation">
            <div className="col">
              <p className="col__title">
                {'Pages '}
                <svg aria-hidden="true">
                  <use href="#am-arrow-up-right" />
                </svg>
              </p>
              <ul>
                <li>
                  <a href="#top">{'Back to top'}</a>
                </li>
                <li>
                  <a href="#featured">{'Properties listing'}</a>
                </li>
                <li>
                  <a href="#estate">{'Properties detail'}</a>
                </li>
                <li>
                  <a href="#">{'Testimonials'}</a>
                </li>
              </ul>
            </div>
            <div className="col">
              <p className="col__title">
                {'Property type '}
                <svg aria-hidden="true">
                  <use href="#am-arrow-up-right" />
                </svg>
              </p>
              <ul>
                <li>
                  <a href="#types">{'Residence'}</a>
                </li>
                <li>
                  <a href="#types">{'Apartment'}</a>
                </li>
                <li>
                  <a href="#types">{'Villa'}</a>
                </li>
                <li>
                  <a href="#types">{'Houses'}</a>
                </li>
              </ul>
            </div>
            <div className="col">
              <p className="col__title">
                {'Company '}
                <svg aria-hidden="true">
                  <use href="#am-arrow-up-right" />
                </svg>
              </p>
              <ul>
                <li>
                  <a href="#">{'About'}</a>
                </li>
                <li>
                  <a href="#">{'Careers'}</a>
                </li>
                <li>
                  <a href="#">{'Contact'}</a>
                </li>
                <li>
                  <a href="#">{'Press'}</a>
                </li>
              </ul>
            </div>
            <div className="col">
              <p className="col__title">
                {'Legal '}
                <svg aria-hidden="true">
                  <use href="#am-arrow-up-right" />
                </svg>
              </p>
              <ul>
                <li>
                  <a href="#">{'Privacy Policy'}</a>
                </li>
                <li>
                  <a href="#">{'Terms & Services'}</a>
                </li>
                <li>
                  <a href="#">{'DPA / GDPR'}</a>
                </li>
                <li>
                  <a href="#">{'Cookies'}</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </footer>
    </div>
  );
}
