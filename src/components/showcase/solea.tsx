import type { CSSProperties } from 'react';

export const title = 'Solea Hotel – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/solea" />
      <meta
        name="description"
        content="Solea Hotel — timeless island luxury, exceptional stays, and curated experiences."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/solea" />
      <meta property="og:title" content="Solea Hotel" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Solea Hotel" />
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
        imageSrcSet="/showcase-assets/solea-hero-1000.avif 1000w, /showcase-assets/solea-hero-1600.avif 1600w, /showcase-assets/solea-hero-2000.avif 2000w"
        imageSizes="(max-width: 768px) 216vw, 128vw"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/solea-cormorant-300-italic.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/solea.css" />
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
      <script src="/showcase-assets/solea.js" defer />
      <main id="MainContent" role="main">
        <SoleaMain />
      </main>
    </>
  );
}

function SoleaMain() {
  return (
    <div id="shopify-section-solea__main" className="shopify-section solea">
      <section
        className="hero"
        id="home"
        aria-labelledby="hero-title"
        data-menu-open="false"
      >
        <picture>
          <source
            type="image/avif"
            srcSet="/showcase-assets/solea-hero-1000.avif 1000w, /showcase-assets/solea-hero-1600.avif 1600w, /showcase-assets/solea-hero-2000.avif 2000w"
            sizes="(max-width: 768px) 216vw, 128vw"
          />
          <img
            className="hero__image"
            src="/showcase-assets/solea-hero-2000.webp"
            srcSet="/showcase-assets/solea-hero-1000.webp 1000w, /showcase-assets/solea-hero-1600.webp 1600w, /showcase-assets/solea-hero-2000.webp 2000w"
            sizes="(max-width: 768px) 216vw, 128vw"
            alt="Aerial view of Solea Hotel beside turquoise island waters"
            width="2000"
            height="2669"
            fetchPriority="high"
          />
        </picture>
        <header className="site-header">
          <nav className="site-nav" aria-label="Primary navigation">
            <button
              className="menu-button"
              type="button"
              aria-label="Open navigation"
              aria-expanded="false"
              aria-controls="solea-menu-solea__main"
              data-solea-menu-open=""
            >
              <span />
              <span />
            </button>
            <div className="site-nav__links">
              <div className="site-nav__group site-nav__group--left">
                <a href="#home">{'Home'}</a>
                <a href="#stays">{'Rooms & Suites'}</a>
                <a href="#gallery">{'Dining'}</a>
              </div>
              <div className="site-nav__group site-nav__group--right">
                <a href="#facilities">{'Experiences'}</a>
                <a href="#gallery">{'Gallery'}</a>
                <a href="#contact">{'Contact'}</a>
              </div>
            </div>
            <a className="wordmark" href="#home" aria-label="Solea Hotel home">
              <img
                src="/showcase-assets/solea-logo-mark.svg"
                alt=""
                width="34"
                height="28"
              />
              <span>{'Solea Hotel'}</span>
            </a>
          </nav>
        </header>
        <dialog
          className="site-menu"
          id="solea-menu-solea__main"
          aria-label="Mobile navigation"
          data-open="false"
          data-solea-menu=""
        >
          <div className="site-nav site-menu__bar">
            <button
              className="menu-button"
              type="button"
              aria-label="Close navigation"
              data-solea-menu-close=""
            >
              <span />
              <span />
            </button>
            <a
              className="wordmark"
              href="#home"
              aria-label="Solea Hotel home"
              data-solea-menu-close=""
            >
              <img
                src="/showcase-assets/solea-logo-mark.svg"
                alt=""
                width="34"
                height="28"
              />
              <span>{'Solea Hotel'}</span>
            </a>
          </div>
          <div className="site-nav__links">
            <div className="site-nav__group site-nav__group--left">
              <a href="#home" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-hero-1000.webp"
                    alt=""
                    width="1000"
                    height="1335"
                    loading="lazy"
                  />
                </span>
                <span>{'Home'}</span>
              </a>
              <a href="#stays" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-stay-oceanfront.webp"
                    alt=""
                    width="1600"
                    height="1066"
                    loading="lazy"
                  />
                </span>
                <span>{'Rooms & Suites'}</span>
              </a>
              <a href="#gallery" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-gallery-dining.webp"
                    alt=""
                    width="1400"
                    height="1750"
                    loading="lazy"
                  />
                </span>
                <span>{'Dining'}</span>
              </a>
            </div>
            <div className="site-nav__group site-nav__group--right">
              <a href="#facilities" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-gallery-thalassotherapy.webp"
                    alt=""
                    width="1400"
                    height="2100"
                    loading="lazy"
                  />
                </span>
                <span>{'Experiences'}</span>
              </a>
              <a href="#gallery" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-gallery-pool.webp"
                    alt=""
                    width="1600"
                    height="1142"
                    loading="lazy"
                  />
                </span>
                <span>{'Gallery'}</span>
              </a>
              <a href="#contact" data-solea-menu-close="">
                <span className="site-nav__thumb" aria-hidden="true">
                  <img
                    src="/showcase-assets/solea-gallery-massage.webp"
                    alt=""
                    width="1400"
                    height="2100"
                    loading="lazy"
                  />
                </span>
                <span>{'Contact'}</span>
              </a>
            </div>
          </div>
        </dialog>
        <div className="reveal hero__award" data-reveal="">
          <img
            src="/showcase-assets/solea-award.svg"
            alt=""
            aria-hidden="true"
            width="20"
            height="20"
          />
          <p>{'Winner of Best Island Retreat 2024'}</p>
        </div>
        <div
          className="reveal hero__title-wrap"
          data-reveal=""
          style={{ '--reveal-delay': '80ms' } as CSSProperties}
        >
          <h1 id="hero-title">{'Escape into a World of Sophistication'}</h1>
        </div>
        <div
          className="reveal hero__intro"
          data-reveal=""
          style={{ '--reveal-delay': '160ms' } as CSSProperties}
        >
          <p>
            {
              ' Escape the ordinary and indulge in the art of fine living at Solea — a sanctuary of timeless luxury nestled on a secluded island paradise. '
            }
          </p>
        </div>
      </section>
      <section className="statement" aria-labelledby="statement-title">
        <img
          className="section-divider"
          src="/showcase-assets/solea-divider.svg"
          alt=""
          aria-hidden="true"
          width="1360"
          height="20"
          loading="lazy"
        />
        <img
          className="statement__watermark"
          src="/showcase-assets/solea-watermark.svg"
          alt=""
          width="670"
          height="434"
          loading="lazy"
        />
        <div className="reveal statement__copy" data-reveal="">
          <h2 id="statement-title">
            {'Where '}
            <em>{'Luxury'}</em>
            {' feels effortless and '}
            <em>{'Nature'}</em>
            {' is always near.'}
          </h2>
        </div>
      </section>
      <section
        className="story"
        aria-labelledby="story-title"
        data-solea-story=""
      >
        <span className="story__signature" aria-hidden="true">
          {'Solea'}
        </span>
        <div className="story__content">
          <h2 className="sr-only" id="story-title">
            {'The Solea story'}
          </h2>
          <div className="story__scroll-text">
            <p>
              <span className="story__word">{'Nestled'}</span>{' '}
              <span className="story__word">{'on'}</span>{' '}
              <span className="story__word">{'the'}</span>{' '}
              <span className="story__word">{'pristine'}</span>{' '}
              <span className="story__word">{'shores'}</span>{' '}
              <span className="story__word">{'of'}</span>{' '}
              <span className="story__word">{'a'}</span>{' '}
              <span className="story__word">{'private'}</span>{' '}
              <span className="story__word">{'island,'}</span>{' '}
              <span className="story__word">{'Solea'}</span>{' '}
              <span className="story__word">{'Hotel'}</span>{' '}
              <span className="story__word">{'is'}</span>{' '}
              <span className="story__word">{'more'}</span>{' '}
              <span className="story__word">{'than'}</span>{' '}
              <span className="story__word">{'a'}</span>{' '}
              <span className="story__word">{'destination'}</span>{' '}
              <span className="story__word">{'—'}</span>{' '}
              <span className="story__word">{"it's"}</span>{' '}
              <span className="story__word">{'a'}</span>{' '}
              <span className="story__word">{'celebration'}</span>{' '}
              <span className="story__word">{'of'}</span>{' '}
              <span className="story__word">{'serenity,'}</span>{' '}
              <span className="story__word">{'sophistication,'}</span>{' '}
              <span className="story__word">{'and'}</span>{' '}
              <span className="story__word">{'world-class'}</span>{' '}
              <span className="story__word">{'hospitality.'}</span>
            </p>
            <p>
              <span className="story__word">{'Designed'}</span>{' '}
              <span className="story__word">{'with'}</span>{' '}
              <span className="story__word">{'elegance'}</span>{' '}
              <span className="story__word">{'and'}</span>{' '}
              <span className="story__word">{'inspired'}</span>{' '}
              <span className="story__word">{'by'}</span>{' '}
              <span className="story__word">{'the'}</span>{' '}
              <span className="story__word">{'natural'}</span>{' '}
              <span className="story__word">{'beauty'}</span>{' '}
              <span className="story__word">{'that'}</span>{' '}
              <span className="story__word">{'surrounds'}</span>{' '}
              <span className="story__word">{'it,'}</span>{' '}
              <span className="story__word">{'Solea'}</span>{' '}
              <span className="story__word">{'blends'}</span>{' '}
              <span className="story__word">{'modern'}</span>{' '}
              <span className="story__word">{'architecture'}</span>{' '}
              <span className="story__word">{'with'}</span>{' '}
              <span className="story__word">{'timeless'}</span>{' '}
              <span className="story__word">{'charm.'}</span>{' '}
              <span className="story__word">{'Whether'}</span>{' '}
              <span className="story__word">{'you’re'}</span>{' '}
              <span className="story__word">{'seeking'}</span>{' '}
              <span className="story__word">{'peaceful'}</span>{' '}
              <span className="story__word">{'solitude,'}</span>{' '}
              <span className="story__word">{'a'}</span>{' '}
              <span className="story__word">{'romantic'}</span>{' '}
              <span className="story__word">{'escape,'}</span>{' '}
              <span className="story__word">{'or'}</span>{' '}
              <span className="story__word">{'curated'}</span>{' '}
              <span className="story__word">{'island'}</span>{' '}
              <span className="story__word">{'adventures,'}</span>{' '}
              <span className="story__word">{'Solea'}</span>{' '}
              <span className="story__word">{'promises'}</span>{' '}
              <span className="story__word">{'an'}</span>{' '}
              <span className="story__word">{'unforgettable'}</span>{' '}
              <span className="story__word">{'experience'}</span>{' '}
              <span className="story__word">{'tailored'}</span>{' '}
              <span className="story__word">{'to'}</span>{' '}
              <span className="story__word">{'your'}</span>{' '}
              <span className="story__word">{'every'}</span>{' '}
              <span className="story__word">{'desire.'}</span>
            </p>
          </div>
          <a className="pill-button pill-button--blue" href="#stays">
            {'Discover Our Suites'}
          </a>
        </div>
      </section>
      <section
        className="facilities"
        id="facilities"
        aria-labelledby="facilities-title"
      >
        <img
          className="facilities__background"
          src="/showcase-assets/solea-facilities.webp"
          alt=""
          width="1200"
          height="800"
          loading="lazy"
        />
        <span className="facilities__blur" aria-hidden="true" />
        <div className="reveal facilities__heading" data-reveal="">
          <h2 id="facilities-title">
            {'Exceptional Facilities & World-Class Services'}
          </h2>
        </div>
        <div className="facilities__grid">
          <div
            className="reveal facility-card facility-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'01'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-pool.svg"
                alt="Infinity pool"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'Infinity Pool with Ocean View'}</h3>
                <p>
                  {
                    'Swim in serenity with panoramic views of the turquoise sea and sky blending as one.'
                  }
                </p>
              </div>
            </article>
          </div>
          <div
            className="reveal facility-card facility-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'02'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-dining.svg"
                alt="Fine dining"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'Fine Dining & Rooftop Lounge'}</h3>
                <p>
                  {
                    'Savor gourmet dishes curated by award-winning chefs — with candlelit beachfront dinners or panoramic rooftop cocktails.'
                  }
                </p>
              </div>
            </article>
          </div>
          <div
            className="reveal facility-card facility-card--three facility-card--blue"
            data-reveal=""
            style={{ '--reveal-delay': '180ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'03'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-spa.svg"
                alt="Spa treatment"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'Solea Signature Spa'}</h3>
                <p>
                  {
                    'Tailored treatments, open-air massage rooms, and natural island essences for deep renewal.'
                  }
                </p>
              </div>
            </article>
          </div>
          <div
            className="reveal facility-card facility-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'04'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-events.svg"
                alt="Celebration space"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'Event & Celebration Spaces'}</h3>
                <p>
                  {
                    'Intimate weddings, exclusive retreats, or business gatherings — in timeless style.'
                  }
                </p>
              </div>
            </article>
          </div>
          <div
            className="reveal facility-card facility-card--five"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'05'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-concierge.svg"
                alt="Personal concierge"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'24/7 Personal Concierge'}</h3>
                <p>
                  {
                    'From private yacht bookings to custom dining requests — everything, taken care of.'
                  }
                </p>
              </div>
            </article>
          </div>
          <div
            className="reveal facility-card facility-card--six"
            data-reveal=""
            style={{ '--reveal-delay': '180ms' } as CSSProperties}
          >
            <article>
              <span className="facility-card__number" aria-hidden="true">
                {'06'}
              </span>
              <img
                className="facility-card__icon"
                src="/showcase-assets/solea-facility-activities.svg"
                alt="Island excursions"
                width="88"
                height="88"
                loading="lazy"
              />
              <div className="facility-card__copy">
                <h3>{'Island Activities & Excursions'}</h3>
                <p>
                  {
                    'Snorkeling, cultural tours, sunset cruises, or romantic beach picnics curated just for you.'
                  }
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="stays" id="stays" aria-labelledby="stays-title">
        <div className="reveal section-heading stays__heading" data-reveal="">
          <h2 id="stays-title">{'Our Signature Stays'}</h2>
          <p>
            {
              'Solea’s rooms are more than places to rest — they are where your story unfolds.'
            }
          </p>
        </div>
        <div className="stays__grid">
          <div
            className="reveal stay-card"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <article>
              <h3>{'Oceanfront Suite'}</h3>
              <div className="stay-card__image-window">
                <img
                  className="stay-card__image stay-card__image--ocean"
                  src="/showcase-assets/solea-stay-oceanfront.webp"
                  alt="Oceanfront suite overlooking clear turquoise water"
                  width="1600"
                  height="1066"
                  loading="lazy"
                />
              </div>
              <p>
                {
                  'Bask in uninterrupted ocean views from your private balcony, complete with modern interiors and handcrafted wood finishes.'
                }
              </p>
            </article>
          </div>
          <div
            className="reveal stay-card"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <article>
              <h3>{'Garden Villa'}</h3>
              <div className="stay-card__image-window">
                <img
                  className="stay-card__image stay-card__image--garden"
                  src="/showcase-assets/solea-stay-garden.webp"
                  alt="Garden villa surrounded by tropical greenery"
                  width="1200"
                  height="1800"
                  loading="lazy"
                />
              </div>
              <p>
                {
                  'A secluded haven surrounded by lush tropical gardens — designed for those seeking privacy, peace, and a deep connection to nature.'
                }
              </p>
            </article>
          </div>
          <div
            className="reveal stay-card"
            data-reveal=""
            style={{ '--reveal-delay': '180ms' } as CSSProperties}
          >
            <article>
              <h3>{'Presidential Suite'}</h3>
              <div className="stay-card__image-window">
                <img
                  className="stay-card__image stay-card__image--presidential"
                  src="/showcase-assets/solea-stay-presidential.webp"
                  alt="Presidential suite with a private infinity pool"
                  width="1800"
                  height="1350"
                  loading="lazy"
                />
              </div>
              <p>
                {
                  'The ultimate indulgence — a multi-room sanctuary featuring a private pool, personal concierge, and elevated island views.'
                }
              </p>
            </article>
          </div>
        </div>
        <div className="reveal stays__cta" data-reveal="">
          <a className="pill-button pill-button--blue" href="#gallery">
            {'View More'}
          </a>
        </div>
      </section>
      <section className="gallery" id="gallery" aria-labelledby="gallery-title">
        <div className="reveal section-heading gallery__heading" data-reveal="">
          <h2 id="gallery-title">
            {'A '}
            <em>{'Glimpse'}</em>
            {' of Your Escape'}
          </h2>
          <p>
            {
              'Every corner tells a story — of elegance, nature, and unforgettable moments.'
            }
          </p>
        </div>
        <div
          className="gallery__tabs"
          role="tablist"
          aria-label="Gallery filters"
          data-solea-tabs=""
        >
          <button
            type="button"
            role="tab"
            id="solea-gallery-solea__main-tab-all"
            aria-controls="solea-gallery-solea__main-all"
            aria-selected="true"
          >
            <img
              src="/showcase-assets/solea-tab-all.svg"
              alt=""
              width="20"
              height="20"
            />
            <span>{'All'}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="solea-gallery-solea__main-tab-suites"
            aria-controls="solea-gallery-solea__main-suites"
            aria-selected="false"
            tabIndex={-1}
          >
            <span>{'Suites'}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="solea-gallery-solea__main-tab-dining"
            aria-controls="solea-gallery-solea__main-dining"
            aria-selected="false"
            tabIndex={-1}
          >
            <span>{'Dining'}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="solea-gallery-solea__main-tab-nature"
            aria-controls="solea-gallery-solea__main-nature"
            aria-selected="false"
            tabIndex={-1}
          >
            <span>{'Nature'}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="solea-gallery-solea__main-tab-activities"
            aria-controls="solea-gallery-solea__main-activities"
            aria-selected="false"
            tabIndex={-1}
          >
            <span>{'Activities'}</span>
          </button>
        </div>
        <div
          className="gallery__layout"
          role="tabpanel"
          id="solea-gallery-solea__main-all"
          aria-labelledby="solea-gallery-solea__main-tab-all"
        >
          <div
            className="reveal gallery-card gallery-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image gallery-card__image--one"
                  src="/showcase-assets/solea-gallery-thalassotherapy.webp"
                  alt="A colorful breakfast spread beside the water"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Heal and revitalize both body and mind through the serene touch of seawater.'
                  }
                </strong>
                <span>{'Thalassotherapy pool'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image gallery-card__image--two"
                  src="/showcase-assets/solea-gallery-dining.webp"
                  alt="An elegant seafood dish served at Solea"
                  width="1400"
                  height="1750"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Savor exquisite cuisine as the sea breeze gently surrounds you.'
                  }
                </strong>
                <span>{'Oohlala Steak and Seafood'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--three"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image gallery-card__image--three"
                  src="/showcase-assets/solea-gallery-pool.webp"
                  alt="Solea pool and deck framed by island greenery"
                  width="1600"
                  height="1142"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>{'Glimmering waters shaped by graceful curves'}</strong>
                <span>{'Segara Pool'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image gallery-card__image--four"
                  src="/showcase-assets/solea-gallery-massage.webp"
                  alt="A relaxing Balinese massage treatment"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {'Tranquility awaits as the world slows around you.'}
                </strong>
                <span>{'Balinesse Massage'}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div
          className="gallery__layout"
          role="tabpanel"
          id="solea-gallery-solea__main-suites"
          aria-labelledby="solea-gallery-solea__main-tab-suites"
          hidden
        >
          <div
            className="reveal gallery-card gallery-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-oceanfront.webp"
                  alt="Oceanfront suite overlooking clear turquoise water"
                  width="1600"
                  height="1066"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Wake to a private balcony, soft linen, and uninterrupted ocean light.'
                  }
                </strong>
                <span>{'Oceanfront Suite'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-garden.webp"
                  alt="Garden villa surrounded by tropical greenery"
                  width="1200"
                  height="1800"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'A garden-wrapped hideaway made for slow mornings and quiet evenings.'
                  }
                </strong>
                <span>{'Garden Villa'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--three"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-presidential.webp"
                  alt="Presidential suite with a private infinity pool"
                  width="1800"
                  height="1350"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Room to gather, retreat, and watch the island shift with the sun.'
                  }
                </strong>
                <span>{'Presidential Suite'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-oceanfront.webp"
                  alt="Solea suite interior with ocean-facing balcony"
                  width="1600"
                  height="1066"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Details in warm wood and airy neutrals keep every stay gently refined.'
                  }
                </strong>
                <span>{'Handcrafted Interiors'}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div
          className="gallery__layout"
          role="tabpanel"
          id="solea-gallery-solea__main-dining"
          aria-labelledby="solea-gallery-solea__main-tab-dining"
          hidden
        >
          <div
            className="reveal gallery-card gallery-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-dining.webp"
                  alt="An elegant seafood dish served at Solea"
                  width="1400"
                  height="1750"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Fresh seafood, candlelight, and a table set close to the tide.'
                  }
                </strong>
                <span>{'Beachfront Dinner'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-dining.webp"
                  alt="A refined resort dining table with coastal details"
                  width="1400"
                  height="1750"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Rooftop cocktails arrive with a slow breeze and a glass-blue horizon.'
                  }
                </strong>
                <span>{'Rooftop Lounge'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--three"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-thalassotherapy.webp"
                  alt="Citrus and spa waters arranged in a serene setting"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Breakfast begins bright, seasonal, and close enough to hear the water.'
                  }
                </strong>
                <span>{'Morning Table'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-dining.webp"
                  alt="A plated seafood course at Solea"
                  width="1400"
                  height="1750"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {'Chef-led island flavors are served with quiet ceremony.'}
                </strong>
                <span>{'Tasting Menu'}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div
          className="gallery__layout"
          role="tabpanel"
          id="solea-gallery-solea__main-nature"
          aria-labelledby="solea-gallery-solea__main-tab-nature"
          hidden
        >
          <div
            className="reveal gallery-card gallery-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-pool.webp"
                  alt="Solea pool and deck framed by island greenery"
                  width="1600"
                  height="1142"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Wake to palms, salt air, and a horizon that belongs entirely to you.'
                  }
                </strong>
                <span>{'Private Island Shore'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-pool.webp"
                  alt="Clear resort water with island greenery nearby"
                  width="1600"
                  height="1142"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Turquoise water folds around the resort in soft, glassy layers.'
                  }
                </strong>
                <span>{'Lagoon Edge'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--three"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-garden.webp"
                  alt="Lush tropical greenery around a garden villa"
                  width="1200"
                  height="1800"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Green garden paths create a quieter rhythm between each retreat.'
                  }
                </strong>
                <span>{'Tropical Gardens'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-stay-oceanfront.webp"
                  alt="Oceanfront resort view in warm coastal light"
                  width="1600"
                  height="1066"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Sunset settles slowly over the island, turning every walk unhurried.'
                  }
                </strong>
                <span>{'Golden Hour Walk'}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div
          className="gallery__layout"
          role="tabpanel"
          id="solea-gallery-solea__main-activities"
          aria-labelledby="solea-gallery-solea__main-tab-activities"
          hidden
        >
          <div
            className="reveal gallery-card gallery-card--one"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-thalassotherapy.webp"
                  alt="Citrus floating in a serene thalassotherapy bath"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Begin with a seawater ritual designed to restore both body and mind.'
                  }
                </strong>
                <span>{'Thalassotherapy Session'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--two"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-massage.webp"
                  alt="A relaxing Balinese massage treatment"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Private spa rituals unfold in open air with natural island essences.'
                  }
                </strong>
                <span>{'Signature Spa'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--three"
            data-reveal=""
            style={{ '--reveal-delay': '0ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-pool.webp"
                  alt="Resort pool and ocean view suggesting island excursions"
                  width="1600"
                  height="1142"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Sunset cruises, snorkeling, and beach picnics are shaped around you.'
                  }
                </strong>
                <span>{'Island Excursions'}</span>
              </figcaption>
            </figure>
          </div>
          <div
            className="reveal gallery-card gallery-card--four"
            data-reveal=""
            style={{ '--reveal-delay': '90ms' } as CSSProperties}
          >
            <figure>
              <div className="gallery-card__image-window">
                <img
                  className="gallery-card__image"
                  src="/showcase-assets/solea-gallery-massage.webp"
                  alt="Spa treatment room prepared for massage"
                  width="1400"
                  height="2100"
                  loading="lazy"
                />
                <span className="gallery-card__overlay" aria-hidden="true" />
              </div>
              <figcaption>
                <strong>
                  {
                    'Slow massage, warm stone, and sea air close the day in stillness.'
                  }
                </strong>
                <span>{'Balinese Massage'}</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <img
          className="section-divider"
          src="/showcase-assets/solea-divider.svg"
          alt=""
          aria-hidden="true"
          width="1360"
          height="20"
          loading="lazy"
        />
      </section>
      <footer className="footer" id="contact">
        <div className="footer__ornament" aria-hidden="true">
          <span>{'Solea'}</span>
          <img
            src="/showcase-assets/solea-ornament.svg"
            alt=""
            width="670"
            height="434"
          />
        </div>
        <div className="reveal footer__newsletter" data-reveal="">
          <h2>
            {
              'Get exclusive offers, travel inspiration, and updates right to your inbox'
            }
          </h2>
          <form
            method="post"
            action="#solea-newsletter-form"
            data-preview-form="customer"
            id="solea-newsletter-form"
          >
            <input
              type="hidden"
              name="contact[tags]"
              defaultValue="newsletter,solea-newsletter"
            />
            <label className="sr-only" htmlFor="solea-newsletter-email">
              {'Your email'}
            </label>
            <input
              id="solea-newsletter-email"
              type="email"
              name="contact[email]"
              placeholder="Your email*"
              autoComplete="email"
              required
            />
            <button type="submit">{'Submit'}</button>
          </form>
        </div>
        <nav
          className="reveal footer__nav"
          aria-label="Footer navigation"
          data-reveal=""
        >
          <div>
            <h3>{'Explore'}</h3>
            <a href="#home">{'Rooms & Suites'}</a>
            <a href="#home">{'Facilities & Spa'}</a>
            <a href="#home">{'Dining'}</a>
            <a href="#home">{'Gallery'}</a>
            <a href="#home">{'Booking'}</a>
          </div>
          <div>
            <h3>{'Information'}</h3>
            <a href="#home">{'About Solea'}</a>
            <a href="#home">{'Press & Awards'}</a>
            <a href="#home">{'Events & Weddings'}</a>
            <a href="#home">{'FAQs'}</a>
          </div>
          <div>
            <h3>{'Contact Us'}</h3>
            <a href="tel:+1234567890">{'+123 456 7890'}</a>
            <a href="mailto:reservations@soleahotel.com">
              {'reservations@soleahotel.com'}
            </a>
            <a href="#instagram">{'Instagram'}</a>
            <a href="#facebook">{'Facebook'}</a>
            <a href="#x">{'X'}</a>
          </div>
        </nav>
        <div
          className="reveal footer__legal"
          data-reveal=""
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
        >
          <p>{'Copyright © 2025 Solea Hotel. All rights reserved.'}</p>
          <div>
            <a href="#privacy">{'Privacy Policy'}</a>
            <span aria-hidden="true" />
            <a href="#terms">{'Terms & Conditions'}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
