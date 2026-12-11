import type { CSSProperties } from 'react';

export const title = 'Forma – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/forma" />
      <meta
        name="description"
        content="Forma is an online furniture store. Shop chairs, sofas and lighting, catch the daily deals, and get 25% off your first order."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/forma" />
      <meta property="og:title" content="Forma" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Forma" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href={
          'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
        }
      />
      <link rel="stylesheet" href="/showcase-assets/forma.css" />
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
      <script src="/showcase-assets/forma.js" defer />
      <FormaHeaderGroupTopbar />
      <FormaHeaderGroupHeader />
      <main id="MainContent" role="main">
        <FormaHero />
        <FormaFeatures />
        <FormaCategories />
        <FormaProducts />
        <FormaFlash />
        <FormaDeals />
        <FormaPromos />
        <FormaTestimonials />
        <FormaBlog />
        <FormaInstagram />
        <FormaFaq />
        <FormaNewsletter />
      </main>
      <FormaFooterGroupFooter />
    </>
  );
}

function FormaHeaderGroupTopbar() {
  return (
    <div
      id="shopify-section-forma-header-group__topbar"
      className="shopify-section"
    >
      <div className="fm-topbar" id="top">
        <div className="fm-wrap">
          <span>{'Call Us : (907) 555-0101'}</span>
          <span className="fm-topbar-mid">
            {'Sign Up and GET 25% OFF for your first order. '}
            <a href="#newsletter">{'Sign up Now'}</a>
          </span>
          <div className="fm-topbar-social">
            <a href="#instagram" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Twitter">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 6.1a8 8 0 0 1-2.3.6 4 4 0 0 0 1.8-2.2 8.1 8.1 0 0 1-2.6 1 4 4 0 0 0-6.9 3.7A11.5 11.5 0 0 1 3 4.9a4 4 0 0 0 1.3 5.4 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.8 2.8A8.1 8.1 0 0 1 2 17.5 11.4 11.4 0 0 0 8.1 19c7.5 0 11.6-6.2 11.6-11.6v-.5A8.2 8.2 0 0 0 22 6.1z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2.1 0-3l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8-3.1 0-5 2.3-5 4.8 0 .9.3 1.8.7 2.4.1.1.1.2.1.3l-.3 1.1c0 .2-.2.3-.4.2-1.4-.6-2-2.3-2-4.2 0-3.1 2.6-6.8 7.8-6.8 4.2 0 6.9 3 6.9 6.2 0 4.2-2.4 7.4-5.9 7.4-1.2 0-2.3-.6-2.6-1.4l-.7 2.7c-.3 1-1 2.2-1.5 3A10 10 0 1 0 12 2z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9z" />
              </svg>
            </a>
            <a href="#instagram" aria-label="Youtube">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 0 0-2.1 2.1C1 9 1 12.2 1 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6zM9.8 15.5V8.9l6.4 3.3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormaHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-forma-header-group__header"
      className="shopify-section fm-sticky"
    >
      <header className="fm-header">
        <div className="fm-wrap">
          <a className="fm-brand" href="#top">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path
                fill="#e85c28"
                d="M8.5 16.5c0-5.4 5.2-9.2 11.5-9.2S31.5 11.1 31.5 16.5V18h2.2v9.2h-4.2v-3.2H10.5v3.2H6.3V18h2.2v-1.5zm3.4 1.5h16.2V16.6c0-3.6-3.4-6.2-8.1-6.2s-8.1 2.6-8.1 6.2V18z"
              />
            </svg>
            {' FORMA '}
          </a>
          <nav
            className="fm-nav"
            id="fm-nav-forma-header-group__header"
            aria-label="Primary"
          >
            <a href="#top">{'Home'}</a>
            <a href="#products">{'Shop'}</a>
            <a href="#categories">{'Categories'}</a>
            <a href="#about">{'About Us'}</a>
            <a href="#contact">{'Contact Us'}</a>
            <a href="#blog">{'Blog'}</a>
          </nav>
          <div className="fm-header-tools">
            <a href="/search" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </a>
            <a href="/cart" aria-label="Cart">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="9" cy="20" r="1.3" />
                <circle cx="18" cy="20" r="1.3" />
                <path d="M3 4h2l2.2 11h11.3L21 8H7" />
              </svg>
              <span className="fm-badge-count">{'0'}</span>
            </a>
            <a href="/account" aria-label="Account">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="3.2" />
                <path d="M5 19c.8-3.2 3.6-5 7-5s6.2 1.8 7 5" />
              </svg>
            </a>
            <button
              className="fm-menu-toggle"
              type="button"
              data-fm-menu=""
              aria-expanded="false"
              aria-controls="fm-nav-forma-header-group__header"
              aria-label="Menu"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

function FormaHero() {
  return (
    <div id="shopify-section-forma__hero" className="shopify-section">
      <section className="fm-hero" aria-labelledby="fm-hero-title-forma__hero">
        <img
          src="/showcase-assets/forma-hero.jpg"
          alt=""
          width="1280"
          height="720"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="fm-hero__bg"
        />
        <div className="fm-wrap">
          <div className="fm-hero-copy">
            <span className="fm-pill">
              <b aria-hidden="true">{'⌂'}</b>
              {' The Best Online Furniture Store'}
            </span>
            <h1 id="fm-hero-title-forma__hero">
              {'Explore Our Modern Furniture Collection'}
            </h1>
            <p>
              {
                'Quam congue senectus consectetur at massa. Platea commodo mattis nullam vulputate consectetur magna elementum et ullamcorper.'
              }
            </p>
            <div className="fm-hero-actions">
              <a className="fm-btn" href="#products">
                {'Shop Now '}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="fm-btn fm-btn-dark" href="#products">
                {'View All Products'}
              </a>
            </div>
            <div className="fm-hero-social">
              <div className="fm-avatars" aria-hidden="true">
                <img
                  src="/showcase-assets/forma-avatar-cameron.jpg"
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/showcase-assets/forma-avatar-jane.jpg"
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/showcase-assets/forma-avatar-cameron.jpg"
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src="/showcase-assets/forma-avatar-jane.jpg"
                  alt=""
                  width="64"
                  height="64"
                  loading="lazy"
                  decoding="async"
                />
                <span className="fm-more">{'+'}</span>
              </div>
              <div>
                <strong>{'4.9 Ratings+'}</strong>
                <small>{'Trusted by 50k+ Customers'}</small>
              </div>
            </div>
          </div>
          <div className="fm-hero-cards">
            <article className="fm-room-card">
              <div className="fm-photo">
                <img
                  src="/showcase-assets/forma-living.jpg"
                  alt="Camel sectional sofa in a bright living room"
                  width="864"
                  height="1152"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
                <span className="fm-hotspot fm-a">{'$800'}</span>
                <span className="fm-hotspot fm-b">{'$1,450'}</span>
              </div>
              <div className="fm-room-meta">
                <div>
                  <h3>{'Living Room'}</h3>
                  <p>{'2,400+ Items'}</p>
                </div>
                <a
                  className="fm-go"
                  href="#categories"
                  aria-label="Browse Living Room"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="fm-room-card">
              <div className="fm-photo">
                <img
                  src="/showcase-assets/forma-bedroom.jpg"
                  alt="Made bed in a calm bedroom"
                  width="864"
                  height="1152"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
                <span className="fm-hotspot fm-a">{'$1,700'}</span>
              </div>
              <div className="fm-room-meta">
                <div>
                  <h3>{'Bed Room'}</h3>
                  <p>{'1,400+ Items'}</p>
                </div>
                <a
                  className="fm-go"
                  href="#categories"
                  aria-label="Browse Bed Room"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaFeatures() {
  return (
    <div id="shopify-section-forma__features" className="shopify-section">
      <section className="fm-features" id="about">
        <div className="fm-wrap">
          <div className="fm-feature">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7h13l5 5v7H3z" />
              <path d="M16 7v5h5" />
              <circle cx="7.5" cy="19" r="1.5" />
              <circle cx="17.5" cy="19" r="1.5" />
            </svg>
            <div>
              <h3>{'Free Shipping'}</h3>
              <p>{'Free Shipping for order above $50'}</p>
            </div>
          </div>
          <div className="fm-feature">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <div>
              <h3>{'Flexible Payment'}</h3>
              <p>{'Multiple secure payment options'}</p>
            </div>
          </div>
          <div className="fm-feature">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 14v3a4 4 0 0 0 4 4h8" />
              <path d="M12 3a7 7 0 0 0-7 7v2h4V10a3 3 0 1 1 6 0v2h4v-2a7 7 0 0 0-7-7z" />
            </svg>
            <div>
              <h3>{'24x7 Support'}</h3>
              <p>{'We support online all days'}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaCategories() {
  return (
    <div id="shopify-section-forma__categories" className="shopify-section">
      <section className="fm-cats" id="categories">
        <div className="fm-wrap fm-cat-grid">
          <a className="fm-cat fm-chairs" href="#products">
            <img
              src="/showcase-assets/forma-cat-chair.jpg"
              alt="Black molded dining chair"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: '50% center' } as CSSProperties}
            />
            <div className="fm-cat-copy">
              <div className="fm-count">{'1500+ Items'}</div>
              <h2>{'Chairs'}</h2>
              <p>{'Auge duis mi magna massa cras metus.'}</p>
              <ul>
                <li>{'Gaming Chair'}</li>
                <li>{'Lounge Chair'}</li>
                <li>{'Folding Chair'}</li>
                <li>{'Dining Chair'}</li>
                <li>{'Office Chair'}</li>
                <li>{'Arm Chair'}</li>
                <li>{'Bar Stool'}</li>
                <li>{'Club Chair'}</li>
              </ul>
            </div>
          </a>
          <a className="fm-cat fm-sofa" href="#products">
            <img
              src="/showcase-assets/forma-cat-sofa.jpg"
              alt="Light gray sofa"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: '78% center' } as CSSProperties}
            />
            <div className="fm-cat-copy">
              <div className="fm-count">{'750+ Items'}</div>
              <h2>{'Sofa'}</h2>
              <ul>
                <li>{'Reception Sofa'}</li>
                <li>{'Sectional Sofa'}</li>
                <li>{'Armless Sofa'}</li>
                <li>{'Curve Sofa'}</li>
              </ul>
            </div>
          </a>
          <a className="fm-cat fm-lamp" href="#products">
            <img
              src="/showcase-assets/forma-cat-lamp.jpg"
              alt="Charcoal desk lamp"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: '8% center' } as CSSProperties}
            />
            <div className="fm-cat-copy">
              <div className="fm-count">{'450+ Items'}</div>
              <h2>{'Lighting'}</h2>
              <ul>
                <li>{'Table Lights'}</li>
                <li>{'Floor Lights'}</li>
                <li>{'Ceiling Lights'}</li>
                <li>{'Wall Lights'}</li>
              </ul>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}

function FormaProducts() {
  return (
    <div id="shopify-section-forma__products" className="shopify-section">
      <section className="fm-products" id="products" data-fm-products="">
        <div className="fm-wrap">
          <div className="fm-center">
            <p className="fm-eyebrow">
              <i />
              {' Our Products'}
            </p>
            <h2>{'Our Products Collections'}</h2>
          </div>
          <div className="fm-tabs" role="group" aria-label="Filter products">
            <button type="button" data-fm-tab="all" aria-pressed="false">
              {'All Products'}
            </button>
            <button
              type="button"
              data-fm-tab="latest"
              aria-pressed="true"
              className="is-on"
            >
              {'Latest Products'}
            </button>
            <button type="button" data-fm-tab="best" aria-pressed="false">
              {'Best Seller'}
            </button>
            <button type="button" data-fm-tab="featured" aria-pressed="false">
              {'Featured Products'}
            </button>
          </div>
          <div className="fm-product-row">
            <article className="fm-pcard" data-fm-groups="latest, all, best">
              <div className="fm-media">
                <span className="fm-off">{'50% off'}</span>
                <div className="fm-actions">
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Save Wooden Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Compare Wooden Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10M7 12h10M7 17h6" />
                      <path d="m17 15 3 3-3 3M7 9 4 6l3-3" />
                    </svg>
                  </button>
                  <a
                    className="fm-act"
                    href="#products"
                    aria-label="View Wooden Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="20" r="1.3" />
                      <circle cx="18" cy="20" r="1.3" />
                      <path d="M3 4h2l2.2 11h11.3L21 8H7" />
                    </svg>
                  </a>
                </div>
                <a href="#products" tabIndex={-1} aria-hidden="true">
                  <img
                    src="/showcase-assets/forma-p-sofa-chair.jpg"
                    alt=""
                    width="1024"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div
                  className="fm-timer is-on"
                  data-fm-countdown=""
                  data-end="2026-12-31T23:59:59"
                >
                  <div>
                    <b data-unit="d">{'0'}</b>
                    <span>{'day'}</span>
                  </div>
                  <div>
                    <b data-unit="h">{'0'}</b>
                    <span>{'Hour'}</span>
                  </div>
                  <div>
                    <b data-unit="m">{'0'}</b>
                    <span>{'min'}</span>
                  </div>
                  <div>
                    <b data-unit="s">{'0'}</b>
                    <span>{'sec'}</span>
                  </div>
                </div>
              </div>
              <div className="fm-body">
                <div className="fm-kicker">
                  <span>{'Chair'}</span>
                  <span className="fm-rate">
                    <em aria-hidden="true">{'★'}</em>
                    {' 4.9'}
                  </span>
                </div>
                <h3>
                  <a href="#products">{'Wooden Sofa Chair'}</a>
                </h3>
                <div className="fm-price">
                  {' $80.00 '}
                  <s>{'$160.00'}</s>
                </div>
              </div>
            </article>
            <article
              className="fm-pcard"
              data-fm-groups="latest, all, featured"
            >
              <div className="fm-media">
                <span className="fm-off">{'10% off'}</span>
                <div className="fm-actions">
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Save Wooden Nightstand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Compare Wooden Nightstand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10M7 12h10M7 17h6" />
                      <path d="m17 15 3 3-3 3M7 9 4 6l3-3" />
                    </svg>
                  </button>
                  <a
                    className="fm-act"
                    href="#products"
                    aria-label="View Wooden Nightstand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="20" r="1.3" />
                      <circle cx="18" cy="20" r="1.3" />
                      <path d="M3 4h2l2.2 11h11.3L21 8H7" />
                    </svg>
                  </a>
                </div>
                <a href="#products" tabIndex={-1} aria-hidden="true">
                  <img
                    src="/showcase-assets/forma-p-nightstand.jpg"
                    alt=""
                    width="1024"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </div>
              <div className="fm-body">
                <div className="fm-kicker">
                  <span>{'Chair'}</span>
                  <span className="fm-rate">
                    <em aria-hidden="true">{'★'}</em>
                    {' 4.9'}
                  </span>
                </div>
                <h3>
                  <a href="#products">{'Wooden Nightstand'}</a>
                </h3>
                <div className="fm-price">
                  {' $50.00 '}
                  <s>{'$60.00'}</s>
                </div>
              </div>
            </article>
            <article className="fm-pcard" data-fm-groups="latest, all, best">
              <div className="fm-media">
                <span className="fm-off">{'50% off'}</span>
                <div className="fm-actions">
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Save Gaming Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Compare Gaming Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10M7 12h10M7 17h6" />
                      <path d="m17 15 3 3-3 3M7 9 4 6l3-3" />
                    </svg>
                  </button>
                  <a
                    className="fm-act"
                    href="#products"
                    aria-label="View Gaming Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="20" r="1.3" />
                      <circle cx="18" cy="20" r="1.3" />
                      <path d="M3 4h2l2.2 11h11.3L21 8H7" />
                    </svg>
                  </a>
                </div>
                <a href="#products" tabIndex={-1} aria-hidden="true">
                  <img
                    src="/showcase-assets/forma-p-gaming.jpg"
                    alt=""
                    width="1024"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </div>
              <div className="fm-body">
                <div className="fm-kicker">
                  <span>{'Chair'}</span>
                  <span className="fm-rate">
                    <em aria-hidden="true">{'★'}</em>
                    {' 4.9'}
                  </span>
                </div>
                <h3>
                  <a href="#products">{'Gaming Chair'}</a>
                </h3>
                <div className="fm-price">
                  {' $195.00 '}
                  <s>{'$390.00'}</s>
                </div>
              </div>
            </article>
            <article
              className="fm-pcard"
              data-fm-groups="latest, all, featured"
            >
              <div className="fm-media">
                <span className="fm-off">{'50% off'}</span>
                <div className="fm-actions">
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Save Circular Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-fm-toggle=""
                    aria-pressed="false"
                    aria-label="Compare Circular Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M7 7h10M7 12h10M7 17h6" />
                      <path d="m17 15 3 3-3 3M7 9 4 6l3-3" />
                    </svg>
                  </button>
                  <a
                    className="fm-act"
                    href="#products"
                    aria-label="View Circular Sofa Chair"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="20" r="1.3" />
                      <circle cx="18" cy="20" r="1.3" />
                      <path d="M3 4h2l2.2 11h11.3L21 8H7" />
                    </svg>
                  </a>
                </div>
                <a href="#products" tabIndex={-1} aria-hidden="true">
                  <img
                    src="/showcase-assets/forma-p-round.jpg"
                    alt=""
                    width="1024"
                    height="1024"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </div>
              <div className="fm-body">
                <div className="fm-kicker">
                  <span>{'Chair'}</span>
                  <span className="fm-rate">
                    <em aria-hidden="true">{'★'}</em>
                    {' 4.9'}
                  </span>
                </div>
                <h3>
                  <a href="#products">{'Circular Sofa Chair'}</a>
                </h3>
                <div className="fm-price">
                  {' $40.00 '}
                  <s>{'$80.00'}</s>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaFlash() {
  return (
    <div id="shopify-section-forma__flash" className="shopify-section">
      <section className="fm-flash" id="sale">
        <div className="fm-wrap fm-flash-grid">
          <div className="fm-flash-copy">
            <div>
              <h2>{'Flash Sale!'}</h2>
              <p>{'Get 25% - Limited Time Offer'}</p>
              <div
                className="fm-count-row"
                data-fm-countdown=""
                data-end="2026-12-31T23:59:59"
              >
                <div>
                  <b data-unit="d">{'0'}</b>
                  <span>{'days'}</span>
                </div>
                <i aria-hidden="true">{':'}</i>
                <div>
                  <b data-unit="h">{'0'}</b>
                  <span>{'Hours'}</span>
                </div>
                <i aria-hidden="true">{':'}</i>
                <div>
                  <b data-unit="m">{'0'}</b>
                  <span>{'Minutes'}</span>
                </div>
                <i aria-hidden="true">{':'}</i>
                <div>
                  <b data-unit="s">{'0'}</b>
                  <span>{'Seconds'}</span>
                </div>
              </div>
              <a className="fm-btn fm-btn-dark" href="#products">
                {'Shop Now '}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="fm-flash-photos">
            <a href="#products">
              <img
                src="/showcase-assets/forma-flash-1.jpg"
                alt="Terracotta curved sofa against olive curtains"
                width="864"
                height="1152"
                loading="lazy"
                decoding="async"
              />
            </a>
            <a href="#products">
              <img
                src="/showcase-assets/forma-flash-2.jpg"
                alt="Brass pendant lights over a lounge chair"
                width="864"
                height="1152"
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaDeals() {
  return (
    <div id="shopify-section-forma__deals" className="shopify-section">
      <section className="fm-deals" id="deals">
        <div className="fm-wrap">
          <div className="fm-deals-head">
            <div>
              <p className="fm-eyebrow">
                <i />
                {' Today Deals'}
              </p>
              <h2 className="fm-section-title">{'Deals of the Day'}</h2>
            </div>
            <p>
              {
                'Amet etiam sit elementum nec. Laoreet non pellentesque dolor vestibulum id consequat ipsum eget magna. Maecenas neque ac vulputate quam risus non cras quis.'
              }
            </p>
          </div>
          <div className="fm-deal-row">
            <article className="fm-dcard">
              <div className="fm-media">
                <span className="fm-off">{'30% off'}</span>
                <img
                  src="/showcase-assets/forma-deal-wood.jpg"
                  alt="Walnut rocking chair with camel leather cushions"
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="fm-info">
                <div className="fm-top">
                  <p className="fm-k">{'Chair'}</p>
                  <div className="fm-actions">
                    <button
                      type="button"
                      data-fm-toggle=""
                      aria-pressed="false"
                      aria-label="Save Wood Rocking Chair"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <h3>{'Wood Rocking Chair'}</h3>
                <div className="fm-price">
                  {' $80.00 '}
                  <s>{'$100.00'}</s>
                </div>
                <div className="fm-rate">
                  <em aria-hidden="true">{'★'}</em>
                  {' 4.9'}
                </div>
                <p className="fm-desc">
                  {
                    'Tortor ultrices in rhoncus morbi arcu ut pellentesque. Turpis tempor cras amet tempus sed mus accumsan duis a. Vestibulum duis at convallis platea justo mi nunc adipiscing dui.'
                  }
                </p>
                <a className="fm-btn fm-btn-ghost fm-shop" href="#products">
                  {'Shop Now '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
            <article className="fm-dcard">
              <div className="fm-media">
                <span className="fm-off">{'20% off'}</span>
                <img
                  src="/showcase-assets/forma-deal-steel.jpg"
                  alt="Black metal rocking chair with gray cushions"
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="fm-info">
                <div className="fm-top">
                  <p className="fm-k">{'Chair'}</p>
                  <div className="fm-actions">
                    <button
                      type="button"
                      data-fm-toggle=""
                      aria-pressed="false"
                      aria-label="Save Steel Rocking Chair"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M12 20s-7-4.4-9.2-8.2C1 9.2 2.4 6 5.6 6c1.9 0 3.2 1.1 4 2.2C10.4 7.1 11.7 6 13.6 6c3.2 0 4.6 3.2 2.8 5.8C19 15.6 12 20 12 20z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <h3>{'Steel Rocking Chair'}</h3>
                <div className="fm-price">
                  {' $80.00 '}
                  <s>{'$100.00'}</s>
                </div>
                <div className="fm-rate">
                  <em aria-hidden="true">{'★'}</em>
                  {' 4.9'}
                </div>
                <p className="fm-desc">
                  {
                    'Tortor ultrices in rhoncus morbi arcu ut pellentesque. Turpis tempor cras amet tempus sed mus accumsan duis a. Vestibulum duis at convallis platea justo mi nunc adipiscing dui.'
                  }
                </p>
                <a className="fm-btn fm-btn-ghost fm-shop" href="#products">
                  {'Shop Now '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaPromos() {
  return (
    <div id="shopify-section-forma__promos" className="shopify-section">
      <section className="fm-wrap fm-promos">
        <article className="fm-promo fm-light">
          <div>
            <div className="fm-tag">{'Flat 20% Discount'}</div>
            <h3>{'Latest Gaming Chairs'}</h3>
            <p>
              {
                'Nec scelerisque netus ultricies eget congue vulputate odio viverra.'
              }
            </p>
            <a className="fm-btn fm-btn-dark" href="#products">
              {'Shop Now '}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <img
            src="/showcase-assets/forma-promo-gaming.jpg"
            alt="Black and red gaming chair"
            width="864"
            height="1152"
            loading="lazy"
            decoding="async"
          />
        </article>
        <article className="fm-promo fm-orange">
          <div>
            <div className="fm-tag">{'Flat 15% Discount'}</div>
            <h3>{'Wood Chair Collection'}</h3>
            <p>
              {'Massa fringilla id tempus nec leo amet velit lacinia varius.'}
            </p>
            <a className="fm-btn fm-btn-dark" href="#products">
              {'Shop Now '}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <img
            src="/showcase-assets/forma-promo-wood.jpg"
            alt="Gray velvet wood-leg chair"
            width="864"
            height="1152"
            loading="lazy"
            decoding="async"
          />
        </article>
      </section>
    </div>
  );
}

function FormaTestimonials() {
  return (
    <div id="shopify-section-forma__testimonials" className="shopify-section">
      <section className="fm-testimonials">
        <div className="fm-wrap">
          <div className="fm-center">
            <p className="fm-eyebrow">
              <i />
              {' Testimonial'}
            </p>
            <h2 className="fm-section-title">{'What Our Client Say'}</h2>
          </div>
          <div className="fm-t-grid">
            <article className="fm-tcard">
              <div className="fm-who">
                <div className="fm-ava">
                  <img
                    src="/showcase-assets/forma-avatar-cameron.jpg"
                    alt=""
                    width="116"
                    height="116"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3>{'Cameron Williamson'}</h3>
                  <p>{'Architecture'}</p>
                  <div className="fm-stars">
                    <span role="img" aria-label="Rated 5 out of 5">
                      {'★★★★★'}
                    </span>
                    <b>{'5'}</b>
                  </div>
                </div>
                <span className="fm-quote" aria-hidden="true">
                  {'”'}
                </span>
              </div>
              <p>
                {
                  'Sagittis urna faucibus placerat faucibus bibendum. Arcu vestibulum gravida id dolor porta ut elementum eu. Condimentum cursus eu viverra praesent. In quis eu pellentesque purus aliquam magnis tincidunt diam. Vitae viverra ultrices dui et pellentesque enim.'
                }
              </p>
            </article>
            <article className="fm-tcard">
              <div className="fm-who">
                <div className="fm-ava">
                  <img
                    src="/showcase-assets/forma-avatar-jane.jpg"
                    alt=""
                    width="116"
                    height="116"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3>{'Jane Cooper'}</h3>
                  <p>{'Interior Designer'}</p>
                  <div className="fm-stars">
                    <span role="img" aria-label="Rated 5 out of 5">
                      {'★★★★★'}
                    </span>
                    <b>{'5'}</b>
                  </div>
                </div>
                <span className="fm-quote" aria-hidden="true">
                  {'”'}
                </span>
              </div>
              <p>
                {
                  'Sit dignissim diam eu pulvinar imperdiet libero eget cursus hendrerit. Quis sed elementum tristique eu sed tempus consequat mi scelerisque. Nulla pharetra facilisi praesent odio venenatis egestas at vulputate elementum. Eu sit gravida risus duis.'
                }
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaBlog() {
  return (
    <div id="shopify-section-forma__blog" className="shopify-section">
      <section className="fm-blog" id="blog">
        <div className="fm-wrap">
          <div className="fm-blog-head">
            <div>
              <p className="fm-eyebrow">
                <i />
                {' News & Blogs'}
              </p>
              <h2 className="fm-section-title">
                {'Our Latest '}
                <span>{'News & Blogs'}</span>
              </h2>
            </div>
            <a className="fm-btn fm-btn-dark" href="#blog">
              {'View All Blogs'}
            </a>
          </div>
          <div className="fm-blog-grid">
            <article className="fm-bcard">
              <div className="fm-pic">
                <img
                  src="/showcase-assets/forma-blog-1.jpg"
                  alt="Dining room with brown curtains and pendant lights"
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
                <span className="fm-date">{'18 December 2025'}</span>
              </div>
              <h3>{"Furniture Trends 2025: What's Hot and What's Not"}</h3>
              <p>
                {
                  'Facilisis ut amet lacus convallis ut magnis ultricies faucibus. Leo mauris sapien et eu massa.'
                }
              </p>
              <a className="fm-more-link" href="#blog">
                {'Read More'}
              </a>
            </article>
            <article className="fm-bcard">
              <div className="fm-pic">
                <img
                  src="/showcase-assets/forma-blog-2.jpg"
                  alt="Light gray sofa in a bright living room"
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
                <span className="fm-date">{'18 December 2025'}</span>
              </div>
              <h3>{'The Ultimate Guide to Choosing the Perfect Sofa'}</h3>
              <p>
                {
                  'Cursus posuere at blandit a purus in. A quam amet quis lorem metus.'
                }
              </p>
              <a className="fm-more-link" href="#blog">
                {'Read More'}
              </a>
            </article>
            <article className="fm-bcard">
              <div className="fm-pic">
                <img
                  src="/showcase-assets/forma-blog-3.jpg"
                  alt="Wooden dining table with six chairs"
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                />
                <span className="fm-date">{'18 December 2025'}</span>
              </div>
              <h3>{'Choosing the Right Dining Table for Your Lifestyle'}</h3>
              <p>
                {
                  'Nibh vestibulum eget integer enim purus sed morbi. Nunc odio tristique placerat tempor et tincidunt faucibus sem consequat.'
                }
              </p>
              <a className="fm-more-link" href="#blog">
                {'Read More'}
              </a>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaInstagram() {
  return (
    <div id="shopify-section-forma__instagram" className="shopify-section">
      <section className="fm-ig" id="instagram">
        <div className="fm-wrap fm-center">
          <p className="fm-eyebrow">
            <i />
            {' Follow Us'}
          </p>
          <h2 className="fm-section-title">{'Follow Us On Instagram'}</h2>
        </div>
        <div className="fm-ig-row">
          <a href="#instagram">
            <img
              src="/showcase-assets/forma-ig-1.jpg"
              alt="Living room with sheer curtains"
              width="462"
              height="435"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a href="#instagram">
            <img
              src="/showcase-assets/forma-ig-2.jpg"
              alt="Lounge with a black rug"
              width="462"
              height="435"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a href="#instagram">
            <img
              src="/showcase-assets/forma-ig-3.jpg"
              alt="Bedroom with built-in shelves"
              width="462"
              height="435"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a href="#instagram">
            <img
              src="/showcase-assets/forma-ig-4.jpg"
              alt="Kitchen with wood millwork"
              width="462"
              height="435"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a href="#instagram">
            <img
              src="/showcase-assets/forma-ig-5.jpg"
              alt="Dining space with paper lanterns"
              width="462"
              height="435"
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>
      </section>
    </div>
  );
}

function FormaFaq() {
  return (
    <div id="shopify-section-forma__faq" className="shopify-section">
      <section className="fm-faq" id="faq">
        <div className="fm-wrap fm-center">
          <p className="fm-eyebrow">
            <i />
            {' Faqs'}
          </p>
          <h2 className="fm-section-title">{'Question? Look here.'}</h2>
          <div className="fm-faq-list">
            <details className="fm-faq-item" name="fm-faq-forma__faq">
              <summary>
                {'What types of furniture do you offer? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
            <details className="fm-faq-item" name="fm-faq-forma__faq" open>
              <summary>
                {'What payment method do you accept? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
            <details className="fm-faq-item" name="fm-faq-forma__faq">
              <summary>
                {'Can I track my furniture delivery? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
            <details className="fm-faq-item" name="fm-faq-forma__faq">
              <summary>
                {'What is your return policy? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
            <details className="fm-faq-item" name="fm-faq-forma__faq">
              <summary>
                {'What materials are used in your furniture? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
            <details className="fm-faq-item" name="fm-faq-forma__faq">
              <summary>
                {'Are there any discounts or promotions available? '}
                <span className="fm-mark" aria-hidden="true" />
              </summary>
              <p>
                {
                  'Egestas donec euismod lacus convallis nunc pellentesque egestas facilisis. Leo nam dictumst penatibus eu scelerisque iaculis. Quis habitasse morbi suscipit ultricies. In mattis eget tortor condimentum purus dictum.'
                }
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}

function FormaNewsletter() {
  return (
    <div id="shopify-section-forma__newsletter" className="shopify-section">
      <section className="fm-news" id="newsletter">
        <div className="fm-wrap">
          <p className="fm-eyebrow">
            <i />
            {' Our Newsletter'}
          </p>
          <h2 className="fm-section-title">
            {'Subscribe to Our Newsletter to Get'}
            <br />
            <span>{'Updates to Our Latest Collection'}</span>
          </h2>
          <p className="fm-sub">
            {
              'Get 20% off on your first order just by subscribing to our newsletter'
            }
          </p>
          <form
            method="post"
            action="#fm-news-form"
            data-preview-form="customer"
            id="fm-news-form"
            className="fm-news-form"
          >
            <input
              type="hidden"
              name="contact[tags]"
              defaultValue="newsletter"
            />
            <label className="fm-field">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span className="fm-sr">{'Email address'}</span>
              <input
                type="email"
                name="contact[email]"
                autoComplete="email"
                placeholder="Enter Email Address"
                required
              />
            </label>
            <button className="fm-btn" type="submit">
              {'Subscribe'}
            </button>
            <p className="fm-news-note" role="status" />
          </form>
        </div>
      </section>
    </div>
  );
}

function FormaFooterGroupFooter() {
  return (
    <div
      id="shopify-section-forma-footer-group__footer"
      className="shopify-section"
    >
      <footer className="fm-footer" id="contact">
        <div className="fm-wrap fm-footer-grid">
          <div>
            <a className="fm-brand" href="#top">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path
                  fill="#e85c28"
                  d="M8.5 16.5c0-5.4 5.2-9.2 11.5-9.2S31.5 11.1 31.5 16.5V18h2.2v9.2h-4.2v-3.2H10.5v3.2H6.3V18h2.2v-1.5zm3.4 1.5h16.2V16.6c0-3.6-3.4-6.2-8.1-6.2s-8.1 2.6-8.1 6.2V18z"
                />
              </svg>
              {' FORMA '}
            </a>
            <p>
              {
                'Tincidunt tellus in nullam a integer tellus consequat augue. Quam donec nec molestie viverra nisi.'
              }
            </p>
            <div className="fm-soc">
              <a href="#instagram" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Twitter">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 6.1a8 8 0 0 1-2.3.6 4 4 0 0 0 1.8-2.2 8.1 8.1 0 0 1-2.6 1 4 4 0 0 0-6.9 3.7A11.5 11.5 0 0 1 3 4.9a4 4 0 0 0 1.3 5.4 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.8 2.8A8.1 8.1 0 0 1 2 17.5 11.4 11.4 0 0 0 8.1 19c7.5 0 11.6-6.2 11.6-11.6v-.5A8.2 8.2 0 0 0 22 6.1z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Pinterest">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2.1 0-3l1.3-5.4s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8-3.1 0-5 2.3-5 4.8 0 .9.3 1.8.7 2.4.1.1.1.2.1.3l-.3 1.1c0 .2-.2.3-.4.2-1.4-.6-2-2.3-2-4.2 0-3.1 2.6-6.8 7.8-6.8 4.2 0 6.9 3 6.9 6.2 0 4.2-2.4 7.4-5.9 7.4-1.2 0-2.3-.6-2.6-1.4l-.7 2.7c-.3 1-1 2.2-1.5 3A10 10 0 1 0 12 2z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a.9.9 0 1 1-.9.9.9.9 0 0 1 .9-.9z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Youtube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 12.2s0-3.2-.4-4.6a3 3 0 0 0-2.1-2.1C18.9 5 12 5 12 5s-6.9 0-8.5.5a3 3 0 0 0-2.1 2.1C1 9 1 12.2 1 12.2s0 3.2.4 4.6a3 3 0 0 0 2.1 2.1C5.1 19.4 12 19.4 12 19.4s6.9 0 8.5-.5a3 3 0 0 0 2.1-2.1c.4-1.4.4-4.6.4-4.6zM9.8 15.5V8.9l6.4 3.3z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4>{'Company'}</h4>
            <ul>
              <li>
                <a href="#about">{'About Us'}</a>
              </li>
              <li>
                <a href="#blog">{'Blog'}</a>
              </li>
              <li>
                <a href="#contact">{'Contact Us'}</a>
              </li>
              <li>
                <a href="#about">{'Career'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{'Customer Services'}</h4>
            <ul>
              <li>
                <a href="/account">{'My Account'}</a>
              </li>
              <li>
                <a href="#contact">{'Track Your Order'}</a>
              </li>
              <li>
                <a href="#faq">{'Return'}</a>
              </li>
              <li>
                <a href="#faq">{'FAQ'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{'Our Information'}</h4>
            <ul>
              <li>
                <a href="#faq">{'Privacy'}</a>
              </li>
              <li>
                <a href="#faq">{'User Terms & Condition'}</a>
              </li>
              <li>
                <a href="#faq">{'Return Policy'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{'Contact Info'}</h4>
            <ul>
              <li>{'(907) 555-0101'}</li>
              <li>
                <a href="mailto:forma@gmail.com">{'forma@gmail.com'}</a>
              </li>
              <li>{'845 W Sunset Blvd Los Angeles, CA 90026 United States'}</li>
            </ul>
          </div>
        </div>
        <div className="fm-wrap fm-legal">
          <span>{'© 2026 Forma. All rights reserved.'}</span>
        </div>
      </footer>
    </div>
  );
}
