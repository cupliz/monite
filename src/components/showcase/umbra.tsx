import type { CSSProperties } from 'react';

export const title = 'Umbra – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/umbra" />
      <meta
        name="description"
        content="Umbra Furniture. Modern chairs, sofas and home accessories, with weekly hot deals and design stories from the Umbra studio."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/umbra" />
      <meta property="og:title" content="Umbra" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Umbra" />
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
          'https://fonts.googleapis.com/css2?family=Dosis:wght@300;400;500;600&family=Lato:ital,wght@0,400;0,700;1,400&display=swap'
        }
      />
      <link rel="stylesheet" href="/showcase-assets/umbra.css" />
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
      <script src="/showcase-assets/umbra.js" defer />
      <UmbraHeaderGroupHeader />
      <main id="MainContent" role="main">
        <UmbraHero />
        <UmbraTiles />
        <UmbraProducts />
        <UmbraDeals />
        <UmbraBrands />
        <UmbraBlog />
        <UmbraGallery />
        <UmbraSplit />
      </main>
      <UmbraFooterGroupFooter />
      <script
        type="application/json"
        id="umbra-strings"
        dangerouslySetInnerHTML={{
          __html: `{
    "wishlistLabel": "Wishlist, %count% items",
    "cartLabel": "Cart, %count% items",
    "addToWishlistLabel": "Add %title% to wishlist",
    "removeFromWishlistLabel": "Remove %title% from wishlist",
    "addToWishlist": "Add to wishlist",
    "inWishlist": "In wishlist",
    "category": "Category",
    "price": "Price",
    "remove": "Remove",
    "empty": "Nothing here yet.",
    "compareCountOne": "%count% product to compare",
    "compareCountOther": "%count% products to compare",
    "wishlistAdded": "%title% added to wishlist",
    "wishlistRemoved": "%title% removed from wishlist",
    "compareAdded": "%title% added to compare",
    "compareRemoved": "%title% removed from compare",
    "compareMax": "You can compare up to %max% products",
    "compareCleared": "Compare list cleared",
    "cartAdded": "%title% added to cart",
    "cartError": "Could not add this item to the cart. Please try again."
  }`,
        }}
      />
      <div
        className="umbra-compare-bar"
        aria-hidden="true"
        data-umbra-compare-bar=""
      >
        <span data-umbra-compare-label="">{'0 products to compare'}</span>
        <button
          className="umbra-pill"
          type="button"
          aria-haspopup="dialog"
          data-umbra-compare-open=""
        >
          {'Compare now'}
        </button>
        <button
          className="umbra-compare-bar__clear"
          type="button"
          data-umbra-compare-clear=""
        >
          {'Clear'}
        </button>
      </div>
      <dialog
        className="umbra-modal"
        id="umbra-quick-view"
        aria-labelledby="umbra-qv-title"
      >
        <button
          className="umbra-modal__close"
          type="button"
          aria-label="Close"
          data-umbra-close=""
        >
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path d="m1 1 12 12M13 1 1 13" />
          </svg>
        </button>
        <div className="umbra-qv">
          <div className="umbra-qv__media">
            <img alt="" width="472" height="400" data-qv-image="" />
          </div>
          <div className="umbra-qv__body">
            <h2
              className="umbra-qv__title"
              id="umbra-qv-title"
              data-qv-title=""
            />
            <p className="umbra-qv__cat" data-qv-category="" />
            <p className="umbra-qv__price">
              <span data-qv-price="" /> <s data-qv-compare="" />
            </p>
            <div className="umbra-qv__row">
              <button
                className="umbra-pill umbra-pill--dark"
                type="button"
                data-qv-cart=""
              >
                {'Add to cart'}
              </button>
              <button
                className="umbra-pill"
                type="button"
                aria-pressed="false"
                data-qv-wish=""
              >
                {'Add to wishlist'}
              </button>
              <a className="umbra-pill" href="#" data-qv-details="">
                {'View details'}
              </a>
            </div>
          </div>
        </div>
      </dialog>
      <dialog
        className="umbra-modal"
        id="umbra-compare"
        aria-labelledby="umbra-cmp-title"
      >
        <button
          className="umbra-modal__close"
          type="button"
          aria-label="Close"
          data-umbra-close=""
        >
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path d="m1 1 12 12M13 1 1 13" />
          </svg>
        </button>
        <div className="umbra-cmp">
          <h2 id="umbra-cmp-title">{'Compare products'}</h2>
          <div className="umbra-cmp__grid" data-umbra-compare-grid="" />
        </div>
      </dialog>
      <dialog
        className="umbra-modal"
        id="umbra-wishlist"
        aria-labelledby="umbra-wish-title"
      >
        <button
          className="umbra-modal__close"
          type="button"
          aria-label="Close"
          data-umbra-close=""
        >
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path d="m1 1 12 12M13 1 1 13" />
          </svg>
        </button>
        <div className="umbra-cmp">
          <h2 id="umbra-wish-title">{'Wishlist'}</h2>
          <div className="umbra-cmp__grid" data-umbra-wishlist-grid="" />
        </div>
      </dialog>
      <div
        className="umbra-toast"
        role="status"
        aria-live="polite"
        data-umbra-toast=""
      />
    </>
  );
}

function UmbraHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-umbra-header-group__header"
      className="shopify-section"
    >
      <header className="umbra-header">
        <a className="umbra-header__logo" href="/" aria-label="Umbra Furniture">
          <img
            className=""
            src="/showcase-assets/umbra-logo.png"
            alt="Umbra Furniture"
            width="104"
            height="40"
            loading="eager"
            decoding="async"
          />
        </a>
        <nav
          className="umbra-nav"
          id="umbra-nav-umbra-header-group__header"
          aria-label="Main"
          data-umbra-nav=""
        >
          <a href="/umbra" className="is-active" aria-current="page">
            {'Home'}
          </a>
          <a href="#products">{'Products'}</a>
          <a href="#">{'Accessories'}</a>
          <a href="#">{'Lookbook'}</a>
          <a href="#blog">{'Blog'}</a>
          <a href="#contact">{'Contact'}</a>
        </nav>
        <div className="umbra-tools">
          <a className="umbra-tools__button" href="/search" aria-label="Search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="14" cy="10" r="6.5" />
              <path d="M9.3 14.8 3.5 20.5" />
            </svg>
          </a>
          <button
            className="umbra-tools__button"
            type="button"
            aria-haspopup="dialog"
            aria-label="Wishlist, 0 items"
            data-umbra-wish-open=""
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
            </svg>
            <span className="umbra-badge" data-umbra-wish-count="" hidden>
              {'0'}
            </span>
          </button>
          <a
            className="umbra-tools__button"
            href="/cart"
            aria-label="Cart, 0 items"
            data-umbra-cart=""
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.5 7.5h13l-1 13h-11z" />
              <path d="M9 10.5V6a3 3 0 0 1 6 0v4.5" />
            </svg>
            <span className="umbra-badge" data-umbra-cart-count="" hidden>
              {'0'}
            </span>
          </a>
          <button
            className="umbra-tools__button umbra-tools__menu"
            type="button"
            aria-label="Menu"
            aria-expanded="false"
            aria-controls="umbra-nav-umbra-header-group__header"
            data-umbra-nav-toggle=""
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>
    </div>
  );
}

function UmbraHero() {
  return (
    <div id="shopify-section-umbra__hero" className="shopify-section">
      <section
        className="umbra-hero"
        aria-label="Featured"
        aria-roledescription="carousel"
        data-umbra-carousel="hero"
        data-interval="6000"
      >
        <div
          className="umbra-hero__slide umbra-hero__slide--plain is-active"
          role="group"
          aria-roledescription="slide"
          aria-label="1 of 3"
          data-thumb="/showcase-assets/umbra-hero.jpg"
        >
          <div className="umbra-hero__media">
            <img
              className=""
              src="/showcase-assets/umbra-hero.jpg"
              alt=""
              width="2000"
              height="834"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="umbra-hero__copy">
            <h1 className="umbra-hero__title">
              {'Umbra Design'}
              <br />
              {' Modern Furniture'}
            </h1>
            <p className="umbra-hero__sub">{'We Make Your Beautiful Home'}</p>
            <p className="umbra-hero__price">{'£125.00 - £750.00'}</p>
          </div>
        </div>
        <div
          className="umbra-hero__slide umbra-hero__slide--dark"
          role="group"
          aria-roledescription="slide"
          aria-label="2 of 3"
          data-thumb="/showcase-assets/umbra-hero-2.jpg"
        >
          <div className="umbra-hero__media">
            <img
              className=""
              src="/showcase-assets/umbra-hero-2.jpg"
              alt=""
              width="2000"
              height="834"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="umbra-hero__copy umbra-hero__copy--left">
            <h2 className="umbra-hero__title">
              {'Hot Deals'}
              <br />
              {' This Week'}
            </h2>
            <p className="umbra-hero__sub">{'Modular Grey Sofa'}</p>
            <p className="umbra-hero__price">
              {'£520.00 '}
              <s>{'£750.00'}</s>
            </p>
          </div>
        </div>
        <div
          className="umbra-hero__slide umbra-hero__slide--light"
          role="group"
          aria-roledescription="slide"
          aria-label="3 of 3"
          data-thumb="/showcase-assets/umbra-hero-3.jpg"
        >
          <div className="umbra-hero__media">
            <img
              className=""
              src="/showcase-assets/umbra-hero-3.jpg"
              alt=""
              width="2000"
              height="834"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="umbra-hero__copy umbra-hero__copy--left">
            <h2 className="umbra-hero__title">
              {'Tops Products'}
              <br />
              {' The Best of 2016'}
            </h2>
            <p className="umbra-hero__sub">{'Lounge chairs & armchairs'}</p>
            <p className="umbra-hero__price">{'£199.00 - £350.00'}</p>
          </div>
        </div>
        <button
          className="umbra-hero__arrow umbra-hero__arrow--prev"
          type="button"
          aria-label="Previous slide"
          data-umbra-prev=""
        >
          <svg viewBox="0 0 11 14" aria-hidden="true">
            <path d="M8 1 2 7l6 6" />
          </svg>
        </button>
        <button
          className="umbra-hero__arrow umbra-hero__arrow--next"
          type="button"
          aria-label="Next slide"
          data-umbra-next=""
        >
          <svg viewBox="0 0 11 14" aria-hidden="true">
            <path d="m3 1 6 6-6 6" />
          </svg>
        </button>
        <div className="umbra-hero__dots">
          <button
            type="button"
            aria-label="Go to slide 1"
            aria-current="true"
            data-umbra-dot=""
          />
          <button type="button" aria-label="Go to slide 2" data-umbra-dot="" />
          <button type="button" aria-label="Go to slide 3" data-umbra-dot="" />
        </div>
      </section>
    </div>
  );
}

function UmbraTiles() {
  return (
    <div id="shopify-section-umbra__tiles" className="shopify-section">
      <section className="umbra-tiles" aria-label="Collections">
        <a
          className="umbra-tile umbra-tile--text"
          href="#"
          style={{ background: '#e3e3e3', color: '#566f17' } as CSSProperties}
        >
          <div className="umbra-tile__copy">
            <h2 className="umbra-tile__title">
              {'Outdoor'}
              <br />
              {' Furniture'}
              <br />
              {' Sydney'}
            </h2>
            <span className="umbra-tile__more">
              {'View Detail '}
              <svg viewBox="0 0 10 8" aria-hidden="true">
                <path d="M0 4h9M6 1l3 3-3 3" />
              </svg>
            </span>
          </div>
        </a>
        <a className="umbra-tile umbra-tile--image" href="#">
          <img
            className="umbra-tile__fill"
            src="/showcase-assets/umbra-tile-stool.jpg"
            alt="Upholstered ottoman with wooden legs"
            width="700"
            height="584"
            loading="lazy"
            decoding="async"
          />
        </a>
        <a
          className="umbra-tile umbra-tile--split"
          href="#"
          style={
            {
              background: '#e8eef1',
              color: '#2a5b69',
              '--umbra-tile-side': '51%',
            } as CSSProperties
          }
        >
          <img
            className="umbra-tile__side"
            src="/showcase-assets/umbra-tile-sofa.jpg"
            alt="Light blue two-seat sofa"
            width="820"
            height="584"
            loading="lazy"
            decoding="async"
          />
          <div className="umbra-tile__copy">
            <h2 className="umbra-tile__title">
              {'Design by'}
              <br />
              {' Umbra'}
              <br />
              {' Modern 2015'}
            </h2>
            <span className="umbra-tile__more">
              {'View Detail '}
              <svg viewBox="0 0 10 8" aria-hidden="true">
                <path d="M0 4h9M6 1l3 3-3 3" />
              </svg>
            </span>
          </div>
        </a>
        <a className="umbra-tile umbra-tile--image" href="#">
          <img
            className="umbra-tile__fill"
            src="/showcase-assets/umbra-tile-chair.jpg"
            alt="White frame chair with red cushion and plant"
            width="700"
            height="584"
            loading="lazy"
            decoding="async"
          />
        </a>
        <a
          className="umbra-tile umbra-tile--split"
          href="#"
          style={
            {
              background: '#efefef',
              color: '#241d1d',
              '--umbra-tile-side': '58%',
            } as CSSProperties
          }
        >
          <img
            className="umbra-tile__side"
            src="/showcase-assets/umbra-tile-vases.jpg"
            alt="Speckled ceramic vases"
            width="820"
            height="584"
            loading="lazy"
            decoding="async"
          />
          <div className="umbra-tile__copy">
            <h2 className="umbra-tile__title">
              {'Ceramics'}
              <br />
              {' Josh'}
              <br />
              {' Herman'}
            </h2>
            <span className="umbra-tile__more">
              {'View Detail '}
              <svg viewBox="0 0 10 8" aria-hidden="true">
                <path d="M0 4h9M6 1l3 3-3 3" />
              </svg>
            </span>
          </div>
        </a>
        <a className="umbra-tile umbra-tile--image" href="#">
          <img
            className="umbra-tile__fill"
            src="/showcase-assets/umbra-tile-apples.jpg"
            alt="Wooden fruit tree stand with apples"
            width="700"
            height="584"
            loading="lazy"
            decoding="async"
          />
        </a>
      </section>
    </div>
  );
}

function UmbraProducts() {
  return (
    <div id="shopify-section-umbra__products" className="shopify-section">
      <section className="umbra-products" id="products">
        <span className="umbra-watermark" aria-hidden="true">
          {'Umbra Furniture'}
        </span>
        <h2 className="umbra-sec-title">{'Tops Products'}</h2>
        <p className="umbra-sec-sub">{'The Best of 2016'}</p>
        <div className="umbra-products__grid">
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p1"
            data-title="Oak Frame Lounge Chair"
            data-category="Lounge Chair"
            data-price="£350.00"
            data-compare=""
            data-image="/showcase-assets/umbra-prod-1.jpg"
            data-alt="Oak frame lounge chair with white cushions"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'Oak Frame Lounge Chair'}</h3>
            <p className="umbra-card__cat">{'Lounge Chair'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-1.jpg"
                alt="Oak frame lounge chair with white cushions"
                width="472"
                height="400"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare Oak Frame Lounge Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add Oak Frame Lounge Chair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view Oak Frame Lounge Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
              <i />
            </div>
            <p className="umbra-card__price">{'£350.00'}</p>
          </article>
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p2"
            data-title="Teal Velvet Chair"
            data-category="Dining Chair"
            data-price="£219.00"
            data-compare=""
            data-image="/showcase-assets/umbra-prod-2.jpg"
            data-alt="Teal velvet chair with scalloped back"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'Teal Velvet Chair'}</h3>
            <p className="umbra-card__cat">{'Dining Chair'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-2.jpg"
                alt="Teal velvet chair with scalloped back"
                width="472"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare Teal Velvet Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add Teal Velvet Chair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view Teal Velvet Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
              <i />
            </div>
            <p className="umbra-card__price">{'£219.00'}</p>
          </article>
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p3"
            data-title="Blush Tufted Armchair"
            data-category="Armchair"
            data-price="£270.00"
            data-compare="£320.00"
            data-image="/showcase-assets/umbra-prod-3.jpg"
            data-alt="Pink tufted armchair with dark wood legs"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'Blush Tufted Armchair'}</h3>
            <p className="umbra-card__cat">{'Armchair'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-3.jpg"
                alt="Pink tufted armchair with dark wood legs"
                width="472"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare Blush Tufted Armchair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add Blush Tufted Armchair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view Blush Tufted Armchair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
            </div>
            <p className="umbra-card__price">
              {'£270.00 '}
              <s>{'£320.00'}</s>
            </p>
          </article>
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p4"
            data-title="Charcoal Wood Arm Chair"
            data-category="Armchair"
            data-price="£199.00"
            data-compare=""
            data-image="/showcase-assets/umbra-prod-4.jpg"
            data-alt="Charcoal padded chair with pale wood arms"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'Charcoal Wood Arm Chair'}</h3>
            <p className="umbra-card__cat">{'Armchair'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-4.jpg"
                alt="Charcoal padded chair with pale wood arms"
                width="472"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare Charcoal Wood Arm Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add Charcoal Wood Arm Chair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view Charcoal Wood Arm Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
            </div>
            <p className="umbra-card__price">{'£199.00'}</p>
          </article>
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p5"
            data-title="White Shell Chair"
            data-category="Modern"
            data-price="£210.00"
            data-compare="£270.00"
            data-image="/showcase-assets/umbra-prod-5.jpg"
            data-alt="White shell chair with wooden dowel legs"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'White Shell Chair'}</h3>
            <p className="umbra-card__cat">{'Modern'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-5.jpg"
                alt="White shell chair with wooden dowel legs"
                width="472"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare White Shell Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add White Shell Chair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view White Shell Chair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
              <i />
            </div>
            <p className="umbra-card__price">
              {'£210.00 '}
              <s>{'£270.00'}</s>
            </p>
          </article>
          <article
            className="umbra-card"
            data-umbra-card=""
            data-id="p6"
            data-title="Coral Velvet Armchair"
            data-category="Armchair"
            data-price="£250.00"
            data-compare=""
            data-image="/showcase-assets/umbra-prod-6.jpg"
            data-alt="Coral velvet armchair beside a side table"
            data-url=""
            data-variant=""
          >
            <h3 className="umbra-card__title">{'Coral Velvet Armchair'}</h3>
            <p className="umbra-card__cat">{'Armchair'}</p>
            <div className="umbra-card__img">
              <img
                className=""
                src="/showcase-assets/umbra-prod-6.jpg"
                alt="Coral velvet armchair beside a side table"
                width="472"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="umbra-card__actions">
              <button
                type="button"
                data-action="compare"
                aria-pressed="false"
                aria-label="Compare Coral Velvet Armchair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4" />
                </svg>
              </button>
              <button
                type="button"
                data-action="wishlist"
                aria-pressed="false"
                aria-label="Add Coral Velvet Armchair to wishlist"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 20.5s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7.3a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.6-8 10.6z" />
                </svg>
              </button>
              <button
                type="button"
                data-action="quick"
                aria-haspopup="dialog"
                aria-label="Quick view Coral Velvet Armchair"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 5 5M9 11h4M11 9v4" />
                </svg>
              </button>
            </div>
            <div className="umbra-card__dots" aria-hidden="true">
              <i className="is-on" />
              <i />
              <i />
            </div>
            <p className="umbra-card__price">{'£250.00'}</p>
          </article>
        </div>
        <div className="umbra-products__more">
          <a className="umbra-pill" href="/collections/all">
            {'Show more '}
            <svg viewBox="0 0 5 8" aria-hidden="true">
              <path
                d="m1 1 3 3-3 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}

function UmbraDeals() {
  return (
    <div id="shopify-section-umbra__deals" className="shopify-section">
      <section className="umbra-deals" aria-label="Hot deals">
        <div
          className="umbra-deals__hot"
          style={
            {
              '--umbra-deal-bg': "url('/showcase-assets/umbra-deal-bg.jpg')",
            } as CSSProperties
          }
        >
          <h2>{'Hot Deals This Week'}</h2>
          <p>
            {
              'On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized'
            }
          </p>
          <div
            className="umbra-count"
            role="timer"
            aria-label="Time left"
            data-umbra-countdown=""
            data-end=""
          >
            <div>
              <b data-unit="days">{'06'}</b>
              <span>{'Days'}</span>
            </div>
            <div>
              <b data-unit="hours">{'15'}</b>
              <span>{'Hours'}</span>
            </div>
            <div>
              <b data-unit="minutes">{'29'}</b>
              <span>{'Mins'}</span>
            </div>
            <div>
              <b data-unit="seconds">{'58'}</b>
              <span>{'Secs'}</span>
            </div>
          </div>
          <a className="umbra-pill" href="/collections/all">
            {'Shop now '}
            <svg viewBox="0 0 5 8" aria-hidden="true">
              <path
                d="m1 1 3 3-3 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </a>
        </div>
        <div className="umbra-deals__sale" data-umbra-showcase="">
          <h2>{'Sale up 50%'}</h2>
          <div className="umbra-deals__stage">
            <img
              className="umbra-deals__view is-on"
              src="/showcase-assets/umbra-sofa-1.jpg"
              alt="Blue velvet sofa in a bright living room"
              width="800"
              height="360"
              loading="eager"
              decoding="async"
            />
            <img
              className="umbra-deals__view"
              src="/showcase-assets/umbra-sofa-2.jpg"
              alt="Tufted blue three-seat sofa by a window"
              width="800"
              height="360"
              loading="lazy"
              decoding="async"
            />
            <img
              className="umbra-deals__view"
              src="/showcase-assets/umbra-sofa-3.jpg"
              alt="Teal sofa in a wood-panelled living room"
              width="800"
              height="360"
              loading="lazy"
              decoding="async"
            />
            <img
              className="umbra-deals__view"
              src="/showcase-assets/umbra-sofa-4.jpg"
              alt="Grey linen sofa in a sunny plant-filled room"
              width="800"
              height="360"
              loading="lazy"
              decoding="async"
            />
          </div>
          <h3 className="umbra-deals__name" data-showcase-name="">
            {'Blue Velvet Sofa'}
          </h3>
          <p
            className="umbra-deals__cat"
            aria-live="polite"
            data-showcase-category=""
          >
            {'Sofa'}
          </p>
          <p className="umbra-deals__price">
            <span data-showcase-price="">{'£520.00'}</span>{' '}
            <s data-showcase-compare="">{'£750.00'}</s>
          </p>
          <div className="umbra-deals__thumbs">
            <button
              type="button"
              aria-label="Blue Velvet Sofa"
              aria-pressed="true"
              className="is-on"
              data-name="Blue Velvet Sofa"
              data-category="Sofa"
              data-price="£520.00"
              data-compare="£750.00"
            >
              <img
                className=""
                src="/showcase-assets/umbra-sofa-1.jpg"
                alt=""
                width="92"
                height="72"
                loading="lazy"
                decoding="async"
              />
            </button>
            <button
              type="button"
              aria-label="Tufted Blue Sofa"
              aria-pressed="false"
              data-name="Tufted Blue Sofa"
              data-category="Sofa"
              data-price="£520.00"
              data-compare="£750.00"
            >
              <img
                className=""
                src="/showcase-assets/umbra-sofa-2.jpg"
                alt=""
                width="92"
                height="72"
                loading="lazy"
                decoding="async"
              />
            </button>
            <button
              type="button"
              aria-label="Teal Lounge Sofa"
              aria-pressed="false"
              data-name="Teal Lounge Sofa"
              data-category="Sofa"
              data-price="£520.00"
              data-compare="£750.00"
            >
              <img
                className=""
                src="/showcase-assets/umbra-sofa-3.jpg"
                alt=""
                width="92"
                height="72"
                loading="lazy"
                decoding="async"
              />
            </button>
            <button
              type="button"
              aria-label="Grey Linen Sofa"
              aria-pressed="false"
              data-name="Grey Linen Sofa"
              data-category="Sofa"
              data-price="£520.00"
              data-compare="£750.00"
            >
              <img
                className=""
                src="/showcase-assets/umbra-sofa-4.jpg"
                alt=""
                width="92"
                height="72"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function UmbraBrands() {
  return (
    <div id="shopify-section-umbra__brands" className="shopify-section">
      <section
        className="umbra-brands"
        aria-label="Brands"
        style={
          {
            '--umbra-brands-bg': "url('/showcase-assets/umbra-bricks.jpg')",
          } as CSSProperties
        }
      >
        <div className="umbra-brands__track">
          <ul className="umbra-brands__set">
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-1.png"
                alt="Creative Graphic"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-2.png"
                alt="Go out and be somebody"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-3.png"
                alt="Unique Digital Graphics"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-4.png"
                alt="Premium Labels"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-5.png"
                alt="Get the essence of it"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-6.png"
                alt="Judge positively"
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
          </ul>
          <ul className="umbra-brands__set" aria-hidden="true">
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-1.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-2.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-3.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-4.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-5.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-6.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
          </ul>
          <ul className="umbra-brands__set" aria-hidden="true">
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-1.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-2.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-3.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-4.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-5.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
            <li>
              <img
                className=""
                src="/showcase-assets/umbra-brand-6.png"
                alt=""
                width="135"
                height="95"
                loading="lazy"
                decoding="async"
              />
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function UmbraBlog() {
  return (
    <div id="shopify-section-umbra__blog" className="shopify-section">
      <section className="umbra-blog" id="blog">
        <span className="umbra-watermark" aria-hidden="true">
          {'Umbra Furniture'}
        </span>
        <h2 className="umbra-sec-title">{'Furniture Blog'}</h2>
        <p className="umbra-sec-sub">{'Latest News of Week'}</p>
        <div className="umbra-blog__grid">
          <div className="umbra-blog__row">
            <a className="umbra-zoom" href="#" tabIndex={-1} aria-hidden="true">
              <img
                className=""
                src="/showcase-assets/umbra-blog-1.jpg"
                alt=""
                width="854"
                height="554"
                loading="lazy"
                decoding="async"
              />
            </a>
            <article className="umbra-post">
              <span className="umbra-post__tag">{'Life Style'}</span>
              <h3>{'Underground Apartment In Barcelona'}</h3>
              <p>
                {
                  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took ..."
                }
              </p>
              <a
                className="umbra-pill umbra-pill--sm"
                href="#"
                aria-label="Read more: Underground Apartment In Barcelona"
              >
                {'Read more '}
                <svg viewBox="0 0 5 8" aria-hidden="true">
                  <path
                    d="m1 1 3 3-3 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </a>
            </article>
          </div>
          <div className="umbra-blog__row umbra-blog__row--flip">
            <a className="umbra-zoom" href="#" tabIndex={-1} aria-hidden="true">
              <img
                className=""
                src="/showcase-assets/umbra-blog-2.jpg"
                alt=""
                width="854"
                height="554"
                loading="lazy"
                decoding="async"
              />
            </a>
            <article className="umbra-post">
              <span className="umbra-post__tag">{'Life Style'}</span>
              <h3>{'Underground Apartment In Barcelona'}</h3>
              <p>
                {
                  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took ..."
                }
              </p>
              <a
                className="umbra-pill umbra-pill--sm"
                href="#"
                aria-label="Read more: Underground Apartment In Barcelona"
              >
                {'Read more '}
                <svg viewBox="0 0 5 8" aria-hidden="true">
                  <path
                    d="m1 1 3 3-3 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </a>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function UmbraGallery() {
  return (
    <div id="shopify-section-umbra__gallery" className="shopify-section">
      <section className="umbra-insta" aria-label="Instagram">
        <div className="umbra-insta__row">
          <a className="umbra-zoom" href="#">
            <img
              className=""
              src="/showcase-assets/umbra-ig-1.jpg"
              alt="Trailing plant on a wooden stool"
              width="520"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a className="umbra-zoom" href="#">
            <img
              className=""
              src="/showcase-assets/umbra-ig-2.jpg"
              alt="White chair and plant in an empty room"
              width="520"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a className="umbra-zoom" href="#">
            <img
              className=""
              src="/showcase-assets/umbra-ig-3.jpg"
              alt="Leather sofa under a gallery wall"
              width="520"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a className="umbra-zoom" href="#">
            <img
              className=""
              src="/showcase-assets/umbra-ig-4.jpg"
              alt="Cream armchair by a sunny window"
              width="520"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </a>
          <a className="umbra-zoom" href="#">
            <img
              className=""
              src="/showcase-assets/umbra-ig-5.jpg"
              alt="Single chair in a bright minimal room"
              width="520"
              height="520"
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>
      </section>
    </div>
  );
}

function UmbraSplit() {
  return (
    <div id="shopify-section-umbra__split" className="shopify-section">
      <section className="umbra-split" aria-label="Newsletter and testimonials">
        <div
          className="umbra-subscribe"
          style={
            {
              '--umbra-subscribe-bg':
                "url('/showcase-assets/umbra-subscribe.jpg')",
            } as CSSProperties
          }
        >
          <div className="umbra-subscribe__copy">
            <h2>{'Subscribe Email'}</h2>
            <p>{'Get latest news & update from Umbra'}</p>
            <form
              method="post"
              action="#umbra-newsletter"
              data-preview-form="customer"
              className="umbra-subscribe__form"
              id="umbra-newsletter"
            >
              <input
                type="hidden"
                name="contact[tags]"
                defaultValue="newsletter"
              />
              <label
                className="umbra-visually-hidden"
                htmlFor="umbra-email-umbra__split"
              >
                {'Email address'}
              </label>
              <input
                id="umbra-email-umbra__split"
                type="email"
                name="contact[email]"
                placeholder="Enter Your Email Address"
                autoComplete="email"
                required
              />
              <button type="submit" aria-label="Subscribe">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 5h20v2.2l-10 6.3L2 7.2zM2 9.6l10 6.3 10-6.3V19H2z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div
          className="umbra-testi"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          data-umbra-carousel="testimonials"
          data-interval="7000"
        >
          <button
            className="umbra-testi__nav umbra-testi__nav--prev"
            type="button"
            aria-label="Previous"
            data-umbra-prev=""
          >
            <svg viewBox="0 0 22 14" aria-hidden="true">
              <path d="M21 7H2M7 1 1 7l6 6" />
            </svg>
          </button>
          <div className="umbra-testi__track" aria-live="off">
            <div
              className="umbra-testi__slide is-active"
              role="group"
              aria-roledescription="slide"
              aria-label="1 of 3"
            >
              <div className="umbra-testi__avatar">
                <img
                  className=""
                  src="/showcase-assets/umbra-avatar.jpg"
                  alt="Diana Rosie"
                  width="112"
                  height="112"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="umbra-testi__name">
                <b>{'Diana Rosie'}</b>
                {' - Creative Designer'}
              </p>
              <p className="umbra-testi__quote">
                {
                  "“ Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text… ”"
                }
              </p>
            </div>
            <div
              className="umbra-testi__slide"
              role="group"
              aria-roledescription="slide"
              aria-label="2 of 3"
            >
              <div className="umbra-testi__avatar">
                <span className="umbra-testi__initials" aria-hidden="true">
                  {'ML'}
                </span>
              </div>
              <p className="umbra-testi__name">
                <b>{'Mark Lewis'}</b>
                {' - Interior Stylist'}
              </p>
              <p className="umbra-testi__quote">
                {
                  '“ Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five centuries, but also the leap into electronic typesetting… ”'
                }
              </p>
            </div>
            <div
              className="umbra-testi__slide"
              role="group"
              aria-roledescription="slide"
              aria-label="3 of 3"
            >
              <div className="umbra-testi__avatar">
                <span className="umbra-testi__initials" aria-hidden="true">
                  {'ST'}
                </span>
              </div>
              <p className="umbra-testi__name">
                <b>{'Sophie Tan'}</b>
                {' - Home Owner'}
              </p>
              <p className="umbra-testi__quote">
                {
                  '“ Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC… ”'
                }
              </p>
            </div>
          </div>
          <img
            className="umbra-testi__lamp"
            src="/showcase-assets/umbra-lamp.jpg"
            alt=""
            width="160"
            height="241"
            loading="lazy"
            decoding="async"
          />
          <button
            className="umbra-testi__nav umbra-testi__nav--next"
            type="button"
            aria-label="Next"
            data-umbra-next=""
          >
            <svg viewBox="0 0 22 14" aria-hidden="true">
              <path d="M1 7h19M15 1l6 6-6 6" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}

function UmbraFooterGroupFooter() {
  return (
    <div
      id="shopify-section-umbra-footer-group__footer"
      className="shopify-section"
    >
      <footer className="umbra-footer" id="contact">
        <div className="umbra-footer__cols">
          <div className="umbra-about">
            <h4>{'Umbra Furniture'}</h4>
            <p>
              {
                'We are a global housewares product design company. We bring thought and creativity to everyday items through original design.'
              }
            </p>
            <ul className="umbra-contact">
              <li>
                <b aria-hidden="true">{'A'}</b>{' '}
                <span className="umbra-visually-hidden">{'Address'}</span>
                {'1001 Milacian Crest Street, Paris France'}
              </li>
              <li>
                <b aria-hidden="true">{'T'}</b>{' '}
                <span className="umbra-visually-hidden">{'Phone'}</span>
                <a href="tel:+(084)888-6789">{'+(084) 888 - 6789'}</a>
              </li>
              <li>
                <b aria-hidden="true">{'M'}</b>{' '}
                <span className="umbra-visually-hidden">{'Email'}</span>
                <a href="mailto:Contact@Umbra.com">{'Contact@Umbra.com'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{'Opening Time'}</h4>
            <ul className="umbra-hours">
              <li>{'Mon - Fri: 8AM - 10PM'}</li>
              <li>{'Sat: 9AM-8PM'}</li>
              <li>{'Sun: Closed'}</li>
              <li>{'We Work All The Holidays'}</li>
            </ul>
          </div>
          <div>
            <h4>{'About'}</h4>
            <ul className="umbra-links">
              <li>
                <a href="#">{'About Us'}</a>
              </li>
              <li>
                <a href="#">{'Shopping Guide'}</a>
              </li>
              <li>
                <a href="#">{'Delivery Information'}</a>
              </li>
              <li>
                <a href="#">{'Privacy Policy'}</a>
              </li>
              <li>
                <a href="#">{'Our Store'}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{'Account'}</h4>
            <ul className="umbra-links">
              <li>
                <a href="/account">{'My Account'}</a>
              </li>
              <li>
                <a href="#">{'Wishlist'}</a>
              </li>
              <li>
                <a href="#">{'Order Tracking'}</a>
              </li>
              <li>
                <a href="#">{'Shipping Info'}</a>
              </li>
              <li>
                <a href="#">{'Return Policy'}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="umbra-pay">
          <img
            className=""
            src="/showcase-assets/umbra-pay.png"
            alt="PayPal, American Express, Amazon, Visa"
            width="230"
            height="28"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="umbra-copy">
          {'Copyright © 2015 Umbra - Design by NooTheme - All rights reserved.'}
        </p>
      </footer>
    </div>
  );
}
