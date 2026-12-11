export const title = 'Janji Jiwa – monite.id';
export const htmlClass = 'js';
export const bodyClass = 'jj-layout';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/janji-jiwa" />
      <link
        rel="preconnect"
        href="https://fonts.shopifycdn.com"
        crossOrigin=""
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/janji-jiwa" />
      <meta property="og:title" content="Janji Jiwa" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Janji Jiwa" />
      <meta name="twitter:description" content="Website design showcase" />
      <style
        dangerouslySetInnerHTML={{
          __html: `*,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      html {
        box-sizing: border-box;
        height: 100%;
      }

      body {
        min-height: 100%;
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
      <JanjiJiwaHeaderGroupHeader />
      <main
        id="MainContent"
        className="content-for-layout"
        role="main"
        data-template="page"
      >
        <JanjiJiwaMain />
      </main>
      <JanjiJiwaFooterGroupFooter />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.shopUrl = '';
      window.routes = {
        cart_add_url: '/cart/add',
        cart_change_url: '/cart/change',
        cart_update_url: '/cart/update',
        cart_url: '/cart',
        predictive_search_url: '/search/suggest',
      };`,
        }}
      />
    </>
  );
}

function JanjiJiwaHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-janji-jiwa-header-group__header"
      className="shopify-section jj-site-header"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.jj-site-header {
    position: absolute;
    z-index: 6;
    left: 0;
    top: 0;
    width: 100%;
    font-family: "Satoshi", "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif;
    line-height: 1.4;
    -webkit-font-smoothing: antialiased;
  }

  /* The header sits outside the page's .jj wrapper, so it needs its own copy of those resets. */
  .jj-site-header *,
  .jj-site-header *::before,
  .jj-site-header *::after { box-sizing: border-box; }
  .jj-site-header img { display: block; max-width: 100%; }
  .jj-site-header a { color: inherit; text-decoration: none; }`,
        }}
      />
      <nav className="jj-nav">
        <div className="jj-nav__inner">
          <div className="jj-nav__left">
            <img
              className="jj-nav__logo"
              src="/showcase-assets/janji-jiwa-logo.png"
              alt="Janji Jiwa"
              width="450"
              height="450"
              loading="eager"
              decoding="async"
            />
            <div className="jj-nav__links">
              <a href="#">{'product'}</a>
              <a href="#">{'brand'}</a>
              <a href="#">{'partnership'}</a>
            </div>
          </div>
          <div className="jj-nav__right">
            <div className="jj-nav__search">
              <span>{'Search'}</span>
              <svg className="jj-icon" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3-3" />
              </svg>
            </div>
            <div className="jj-nav__end">
              <div className="jj-nav__lang">
                <span className="jj-nav__lang-en">{'EN'}</span>
                <span className="jj-nav__lang-sep" />
                <span className="jj-nav__lang-idn">{'IDN'}</span>
              </div>
              <a href="/cart" className="jj-nav__cart" aria-label="Cart">
                <svg className="jj-icon" viewBox="0 0 24 24">
                  <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                  <circle cx="9" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

function JanjiJiwaMain() {
  return (
    <div id="shopify-section-janji-jiwa__main" className="shopify-section">
      <div className="jj">
        <header className="jj-hero jj-section">
          <div className="jj-hero__bg">
            <img
              src="/showcase-assets/janji-jiwa-hero-bg.png"
              alt=""
              width="2944"
              height="1664"
            />
          </div>
          <div className="jj-hero__wordmark">
            <img
              src="/showcase-assets/janji-jiwa-hero-title.svg"
              alt="Janji Jiwa"
              width="1523"
              height="399"
            />
          </div>
          <div className="jj-hero__stage">
            <span className="jj-hero__guide jj-hero__guide--v1" />
            <span className="jj-hero__guide jj-hero__guide--v2" />
            <span className="jj-hero__guide jj-hero__guide--h1" />
            <p className="jj-hero__lead">
              {
                'Janji Jiwa melayani segmen pasar yang lebih luas dengan menghadirkan sajian makanan minuman berkualitas'
              }
            </p>
            <a className="jj-hero__cta" href="#" aria-label="Explore">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
            <div className="jj-hero__card">
              <span className="jj-hero__card-badge">{'🔥'}</span>
              <img
                className="jj-hero__card-photo"
                src="/showcase-assets/janji-jiwa-hero-americano.png"
                alt="Americano"
                width="626"
                height="789"
              />
              <div className="jj-hero__card-info">
                <b>{'Americano'}</b>
                <span className="jj-hero__card-cart">
                  <svg className="jj-icon" viewBox="0 0 24 24">
                    <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                    <circle cx="9" cy="20" r="1" />
                    <circle cx="18" cy="20" r="1" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </header>
        <section className="jj-rec jj-section">
          <div className="jj-wrap">
            <div className="jj-rec__head">
              <h2>{'Recommended Food And Beverage For Every Mood'}</h2>
              <p>{'Rhoncus malesuada faucibus volutpat lobortis egestas.'}</p>
              <div className="jj-tabs" role="tablist">
                <button
                  className="jj-tab jj-tab--active"
                  type="button"
                  role="tab"
                  aria-selected="true"
                  data-jj-tab="food"
                >
                  {'Food'}
                </button>
                <button
                  className="jj-tab"
                  type="button"
                  role="tab"
                  aria-selected="false"
                  data-jj-tab="beverage"
                >
                  {'Beverage'}
                </button>
              </div>
            </div>
            <div className="jj-rec__viewport">
              <div className="jj-rec__track">
                <div className="jj-prod-card" data-jj-cat="food">
                  <span className="jj-badge jj-badge--hot">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M13 2c.5 3-1.5 4.5-3 6S7 11.5 7 14a5 5 0 0 0 10 0c0-2-1-3.5-2-5 .3 1.2-.2 2.3-1 2.8.6-2.4-1-4.8-1-9.8Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/janji-jiwa-thumb-1.png"
                    alt="Teriyaki Fry Sandwich"
                    width="272"
                    height="393"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Teriyaki Fry Sandwich'}</h3>
                      <div className="jj-price">{'Rp 23.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="food">
                  <img
                    src="/showcase-assets/janji-jiwa-thumb-2.png"
                    alt="Matcha Cube Sandwich"
                    width="272"
                    height="393"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Matcha Cube Sandwich'}</h3>
                      <div className="jj-price">{'Rp 21.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="food">
                  <span className="jj-badge jj-badge--like">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M7 22H4a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h3v12Zm4-12 3.2-7a2.2 2.2 0 0 1 3 2.7L20 10h.5a2 2 0 0 1 2 2.3l-1.2 7a2 2 0 0 1-2 1.7H9V10Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/janji-jiwa-thumb-3.png"
                    alt="Cheesy Corn Sandwich"
                    width="273"
                    height="394"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Cheesy Corn Sandwich'}</h3>
                      <div className="jj-price">{'Rp 20.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="food">
                  <img
                    src="/showcase-assets/janji-jiwa-thumb-4.png"
                    alt="Vanilla Cream Sandwich"
                    width="263"
                    height="394"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Vanilla Cream Sandwich'}</h3>
                      <div className="jj-price">{'Rp 19.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <span className="jj-badge jj-badge--like">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M7 22H4a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h3v12Zm4-12 3.2-7a2.2 2.2 0 0 1 3 2.7L20 10h.5a2 2 0 0 1 2 2.3l-1.2 7a2 2 0 0 1-2 1.7H9V10Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/jj-kopi-susu-senja.jpg"
                    alt="Kopi Susu Senja"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Susu Senja'}</h3>
                      <div className="jj-price">{'Rp 25.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-matcha-hazelnut-latte.jpg"
                    alt="Matcha Hazelnut Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Matcha Hazelnut Latte'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <span className="jj-badge jj-badge--hot">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M13 2c.5 3-1.5 4.5-3 6S7 11.5 7 14a5 5 0 0 0 10 0c0-2-1-3.5-2-5 .3 1.2-.2 2.3-1 2.8.6-2.4-1-4.8-1-9.8Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/jj-brown-sugar-coffee-jelly.jpg"
                    alt="Brown Sugar Milk Tea With Coffee Jelly"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Milk Tea With Coffee Jelly'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-americano.jpg"
                    alt="Americano"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Americano'}</h3>
                      <div className="jj-price">{'Rp 17.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-caramel-macchiato.jpg"
                    alt="Caramel Macchiato"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Caramel Macchiato'}</h3>
                      <div className="jj-price">{'Rp 27.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <span className="jj-badge jj-badge--hot">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M13 2c.5 3-1.5 4.5-3 6S7 11.5 7 14a5 5 0 0 0 10 0c0-2-1-3.5-2-5 .3 1.2-.2 2.3-1 2.8.6-2.4-1-4.8-1-9.8Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/jj-pandan-latte.jpg"
                    alt="Pandan Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Pandan Latte'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-kopi-tarik.jpg"
                    alt="Kopi Tarik"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Tarik'}</h3>
                      <div className="jj-price">{'Rp 24.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <span className="jj-badge jj-badge--like">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M7 22H4a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1h3v12Zm4-12 3.2-7a2.2 2.2 0 0 1 3 2.7L20 10h.5a2 2 0 0 1 2 2.3l-1.2 7a2 2 0 0 1-2 1.7H9V10Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/jj-matcha-latte.jpg"
                    alt="Matcha Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Matcha Latte'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-purple-summer.jpg"
                    alt="Purple Summer"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Purple Summer'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <img
                    src="/showcase-assets/jj-hazelnut-choco.jpg"
                    alt="Hazelnut Choco"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Hazelnut Choco'}</h3>
                      <div className="jj-price">{'Rp 25.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="jj-prod-card" data-jj-cat="beverage" hidden>
                  <span className="jj-badge jj-badge--hot">
                    <svg viewBox="0 0 24 24" fill="#fff" stroke="none">
                      <path d="M13 2c.5 3-1.5 4.5-3 6S7 11.5 7 14a5 5 0 0 0 10 0c0-2-1-3.5-2-5 .3 1.2-.2 2.3-1 2.8.6-2.4-1-4.8-1-9.8Z" />
                    </svg>
                  </span>
                  <img
                    src="/showcase-assets/jj-blossom-berry.jpg"
                    alt="Blossom Berry"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Blossom Berry'}</h3>
                      <div className="jj-price">{'Rp 26.000'}</div>
                    </div>
                    <button className="jj-cart-btn">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="jj-carousel-nav">
              <button
                className="jj-btn-circle jj-btn-blur"
                type="button"
                data-jj-prev=""
                aria-label="Previous"
              >
                <svg className="jj-icon" viewBox="0 0 24 24">
                  <path d="M19 12H5M12 5l-7 7 7 7" />
                </svg>
              </button>
              <div className="jj-progress" data-jj-progress="" />
              <button
                className="jj-btn-circle jj-btn-blur"
                type="button"
                data-jj-next=""
                aria-label="Next"
              >
                <svg className="jj-icon" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </section>
        <section className="jj-creativity jj-section">
          <div className="jj-creativity__bg">
            <img
              src="/showcase-assets/janji-jiwa-creativity-bg.png"
              alt=""
              width="4096"
              height="2314"
            />
          </div>
          <div className="jj-wrap">
            <div className="jj-thumbs" data-jj-thumbs="">
              <button
                type="button"
                className="jj-thumb jj-thumb--solid"
                data-jj-thumb=""
                data-jj-img="/showcase-assets/janji-jiwa-thumb-1.png"
                data-jj-name="Teriyaki Fry Sandwich"
                data-jj-price="$2,73"
                data-jj-desc="Fried sandwich with a unique combination of fried noodles and tamago/egg salad"
                aria-pressed="true"
                aria-label="Teriyaki Fry Sandwich"
              >
                <img
                  src="/showcase-assets/janji-jiwa-thumb-1.png"
                  alt="Teriyaki Fry Sandwich"
                  width="272"
                  height="393"
                />
              </button>
              <button
                type="button"
                className="jj-thumb"
                data-jj-thumb=""
                data-jj-img="/showcase-assets/janji-jiwa-thumb-2.png"
                data-jj-name="Matcha Cube Sandwich"
                data-jj-price="$2,90"
                data-jj-desc="Toasted sandwich layered with airy matcha cream and rich chocolate cubes"
                aria-pressed="false"
                aria-label="Matcha Cube Sandwich"
              >
                <img
                  src="/showcase-assets/janji-jiwa-thumb-2.png"
                  alt="Matcha Cube Sandwich"
                  width="272"
                  height="393"
                />
              </button>
              <button
                type="button"
                className="jj-thumb"
                data-jj-thumb=""
                data-jj-img="/showcase-assets/janji-jiwa-thumb-3.png"
                data-jj-name="Cheesy Corn Sandwich"
                data-jj-price="$2,50"
                data-jj-desc="Golden toast topped with sweet corn, melted cheese and fresh herbs"
                aria-pressed="false"
                aria-label="Cheesy Corn Sandwich"
              >
                <img
                  src="/showcase-assets/janji-jiwa-thumb-3.png"
                  alt="Cheesy Corn Sandwich"
                  width="273"
                  height="394"
                />
              </button>
              <button
                type="button"
                className="jj-thumb"
                data-jj-thumb=""
                data-jj-img="/showcase-assets/janji-jiwa-thumb-4.png"
                data-jj-name="Vanilla Cream Sandwich"
                data-jj-price="$2,40"
                data-jj-desc="Crisp toast filled with a smooth, sweet vanilla cream spread"
                aria-pressed="false"
                aria-label="Vanilla Cream Sandwich"
              >
                <img
                  src="/showcase-assets/janji-jiwa-thumb-4.png"
                  alt="Vanilla Cream Sandwich"
                  width="263"
                  height="394"
                />
              </button>
            </div>
            <div className="jj-creativity__center">
              <div className="jj-prod-card">
                <span className="jj-badge jj-badge--hot">{'🔥'}</span>
                <img
                  className="jj-creativity__prod-img"
                  src="/showcase-assets/janji-jiwa-thumb-1.png"
                  alt="Teriyaki Fry Sandwich"
                  data-jj-center-img=""
                  width="355"
                  height="544"
                />
                <div className="jj-prod-info">
                  <div>
                    <h3 data-jj-center-name="">{'Teriyaki Fry Sandwich'}</h3>
                    <div className="jj-price" data-jj-center-price="">
                      {'$2,73'}
                    </div>
                  </div>
                  <button className="jj-cart-btn">
                    <svg className="jj-icon" viewBox="0 0 24 24">
                      <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                      <circle cx="9" cy="20" r="1" />
                      <circle cx="18" cy="20" r="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="jj-creativity__text">
              <h2>{'Where Creativity Meets Flavor'}</h2>
              <p data-jj-center-desc="">
                {
                  'Fried sandwich with a unique combination of fried noodles and tamago/egg salad'
                }
              </p>
            </div>
          </div>
        </section>
        <section className="jj-partner jj-section">
          <div className="jj-wrap">
            <div className="jj-partner__head">
              <h2>
                {'Your partner'}
                <br />
                {'on flavour'}
              </h2>
              <p>
                {
                  'There is always a new story that we want to tell our customers through innovative products'
                }
              </p>
            </div>
            <div className="jj-partner__body">
              <div className="jj-partner__grid">
                <div className="jj-feature">
                  <img
                    src="/showcase-assets/janji-jiwa-feature-1.png"
                    alt=""
                    width="1080"
                    height="1080"
                  />
                  <span className="jj-feature__tag">
                    {'📷 Aesthetic Place'}
                  </span>
                </div>
                <div className="jj-feature">
                  <img
                    src="/showcase-assets/janji-jiwa-feature-2.png"
                    alt=""
                    width="2000"
                    height="2000"
                  />
                  <span className="jj-feature__tag">{'🙂 Good Staff'}</span>
                </div>
                <div className="jj-feature">
                  <img
                    src="/showcase-assets/janji-jiwa-feature-3.png"
                    alt=""
                    width="1080"
                    height="1350"
                  />
                  <span className="jj-feature__tag">{'☕ Modern Device'}</span>
                </div>
              </div>
              <div className="jj-partner__footer">
                <div className="jj-nav-pair">
                  <button
                    className="jj-btn-circle jj-btn-circle--flip"
                    aria-label="Previous"
                  >
                    <svg className="jj-icon" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <button className="jj-btn-circle" aria-label="Next">
                    <svg className="jj-icon" viewBox="0 0 24 24">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div className="jj-partner__copy">
                  <h3>
                    {'Boost your mood with our friendly staff every time!'}
                  </h3>
                  <p>
                    {
                      "Whether you're looking for a boost of energy, a touch of excitement, or just a little more joy in your day, we've got you covered."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="jj-playful jj-section">
          <div className="jj-wrap">
            <div className="jj-playful__stage">
              <div className="jj-playful__word jj-playful__word--top">
                {'Playful'}
              </div>
              <div className="jj-playful__word jj-playful__word--bottom">
                {'Flavor'}
              </div>
              <div className="jj-playful__card">
                <span className="jj-playful__card-dot">
                  <img
                    src="/showcase-assets/janji-jiwa-logo.png"
                    alt=""
                    width="450"
                    height="450"
                  />
                </span>
                <img
                  className="jj-playful__card-icon"
                  src="/showcase-assets/janji-jiwa-logo.png"
                  alt=""
                  width="450"
                  height="450"
                />
                <div className="jj-playful__card-stats">
                  <div className="jj-playful__card-label">
                    {'Total Outlets'}
                  </div>
                  <div className="jj-playful__card-num">{'917'}</div>
                </div>
              </div>
              <img
                className="jj-playful__photo"
                src="/showcase-assets/janji-jiwa-playful-prod.png"
                alt=""
                width="2000"
                height="2000"
              />
              <div className="jj-playful__copy">
                <p>
                  {
                    "We're a brand that's built to move at the speed of today's culture and media, staying relevant, on-trend and in-touch with our customers' rapidly evolving needs and interests."
                  }
                </p>
                <a className="jj-btn-pill" href="#">
                  {'Learn More'}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="jj-category jj-section">
          <div className="jj-category__bg">
            <img
              src="/showcase-assets/janji-jiwa-category-bg.png"
              alt=""
              width="2944"
              height="1664"
            />
          </div>
          <div className="jj-wrap">
            <div className="jj-category__intro">
              <span className="jj-eyebrow jj-eyebrow--dark">
                {'53+ Selection Product'}
              </span>
              <h2>{'Discover Our Category Product in Janji Jiwa'}</h2>
              <div className="jj-cat-grid" data-jj-cat-grid="">
                <button
                  type="button"
                  className="jj-cat-cell jj-cat-cell--active"
                  data-jj-cat-tab="Signature"
                >
                  <span className="jj-cat-cell__ico">{'☕'}</span>
                  <span>{'Signature'}</span>
                </button>
                <button
                  type="button"
                  className="jj-cat-cell"
                  data-jj-cat-tab="Local"
                >
                  <span className="jj-cat-cell__ico">{'🍶'}</span>
                  <span>{'Local'}</span>
                </button>
                <button
                  type="button"
                  className="jj-cat-cell"
                  data-jj-cat-tab="Tea"
                >
                  <span className="jj-cat-cell__ico">{'🍵'}</span>
                  <span>{'Tea'}</span>
                </button>
                <button
                  type="button"
                  className="jj-cat-cell"
                  data-jj-cat-tab="No-Coffee"
                >
                  <span className="jj-cat-cell__ico">{'🥛'}</span>
                  <span>{'No-Coffee'}</span>
                </button>
              </div>
            </div>
            <div className="jj-category__feature">
              <div className="jj-prod-card" data-jj-cat-card="">
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-susu.jpg"
                    alt="Kopi Susu"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Susu'}</h3>
                      <div className="jj-meta">{'Rp 21.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Susu to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-americano.jpg"
                    alt="Americano"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Americano'}</h3>
                      <div className="jj-meta">{'Rp 17.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Americano to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-latte.jpg"
                    alt="Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Latte'}</h3>
                      <div className="jj-meta">{'Rp 22.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-pandan-latte.jpg"
                    alt="Pandan Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Pandan Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Pandan Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-susu-senja.jpg"
                    alt="Kopi Susu Senja"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Susu Senja'}</h3>
                      <div className="jj-meta">{'Rp 25.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Susu Senja to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-double-shaken-senja.jpg"
                    alt="Double Shaken Senja"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Double Shaken Senja'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Double Shaken Senja to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-caramel-latte.jpg"
                    alt="Caramel Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Caramel Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Caramel Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-hazelnut-latte.jpg"
                    alt="Hazelnut Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Hazelnut Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Hazelnut Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-vanilla-latte.jpg"
                    alt="Vanilla Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Vanilla Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Vanilla Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Signature"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-caramel-macchiato.jpg"
                    alt="Caramel Macchiato"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Caramel Macchiato'}</h3>
                      <div className="jj-meta">{'Rp 27.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Caramel Macchiato to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Local"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-tarik.jpg"
                    alt="Kopi Tarik"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Tarik'}</h3>
                      <div className="jj-meta">{'Rp 24.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Tarik to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Local"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-soklat.jpg"
                    alt="Kopi Soklat"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Soklat'}</h3>
                      <div className="jj-meta">{'Rp 24.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Soklat to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Local"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-pokat.jpg"
                    alt="Kopi Pokat"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Pokat'}</h3>
                      <div className="jj-meta">{'Rp 25.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Pokat to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Local"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-milo.jpg"
                    alt="Kopi Milo"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Milo'}</h3>
                      <div className="jj-meta">{'Rp 25.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Milo to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Local"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-kopi-milo-macchiato.jpg"
                    alt="Kopi Milo Macchiato"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Kopi Milo Macchiato'}</h3>
                      <div className="jj-meta">{'Rp 27.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Kopi Milo Macchiato to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-teh-earl-grey.jpg"
                    alt="Teh Earl Grey"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Teh Earl Grey'}</h3>
                      <div className="jj-meta">{'Rp 20.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Teh Earl Grey to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-brown-sugar-earl-grey.jpg"
                    alt="Brown Sugar Earl Grey Milk Tea"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Brown Sugar Earl Grey Milk Tea'}</h3>
                      <div className="jj-meta">{'Rp 24.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Brown Sugar Earl Grey Milk Tea to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-brown-sugar-cincau.jpg"
                    alt="Brown Sugar Milk Tea With Cincau"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Brown Sugar Milk Tea With Cincau'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Brown Sugar Milk Tea With Cincau to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-brown-sugar-coffee-jelly.jpg"
                    alt="Brown Sugar Milk Tea With Coffee Jelly"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Brown Sugar Milk Tea With Coffee Jelly'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Brown Sugar Milk Tea With Coffee Jelly to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-blossom-berry.jpg"
                    alt="Blossom Berry"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Blossom Berry'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Blossom Berry to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="Tea"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-purple-summer.jpg"
                    alt="Purple Summer"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Purple Summer'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Purple Summer to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-susu-soklat.jpg"
                    alt="Susu Soklat"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Susu Soklat'}</h3>
                      <div className="jj-meta">{'Rp 22.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Susu Soklat to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-milo-macchiato.jpg"
                    alt="Milo Macchiato"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Milo Macchiato'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Milo Macchiato to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-hazelnut-choco.jpg"
                    alt="Hazelnut Choco"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Hazelnut Choco'}</h3>
                      <div className="jj-meta">{'Rp 25.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Hazelnut Choco to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-cookies-n-cream.jpg"
                    alt="Cookies n Cream"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Cookies n Cream'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Cookies n Cream to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-matcha-latte.jpg"
                    alt="Matcha Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Matcha Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Matcha Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div
                  className="jj-prod-slide"
                  data-jj-cat-slide=""
                  data-jj-cat="No-Coffee"
                  hidden
                >
                  <img
                    className="jj-prod-slide__img"
                    src="/showcase-assets/jj-matcha-hazelnut-latte.jpg"
                    alt="Matcha Hazelnut Latte"
                    width="400"
                    height="530"
                    loading="lazy"
                  />
                  <span className="jj-badge jj-badge--crown">
                    <svg
                      className="jj-icon"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      stroke="none"
                    >
                      <path d="M3 7l4 4 5-7 5 7 4-4-2 11H5L3 7zm2 13h14v1.5H5V20z" />
                    </svg>
                  </span>
                  <div className="jj-prod-info">
                    <div>
                      <h3>{'Matcha Hazelnut Latte'}</h3>
                      <div className="jj-meta">{'Rp 26.000'}</div>
                    </div>
                    <button
                      type="button"
                      className="jj-cart-btn"
                      aria-label="Add Matcha Hazelnut Latte to cart"
                    >
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <path d="M3 4h2l2.4 12.5a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" />
                        <circle cx="9" cy="20" r="1" />
                        <circle cx="18" cy="20" r="1" />
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="jj-btn-circle jj-btn-circle--glass jj-btn-circle--flip jj-cat-nav jj-cat-nav--prev"
                  data-jj-cat-prev=""
                  aria-label="Previous product"
                >
                  <svg className="jj-icon" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="jj-btn-circle jj-btn-circle--glass jj-cat-nav jj-cat-nav--next"
                  data-jj-cat-next=""
                  aria-label="Next product"
                >
                  <svg className="jj-icon" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="jj-testimonial jj-section">
          <div className="jj-testimonial__img">
            <img
              src="/showcase-assets/janji-jiwa-testimonial.png"
              alt=""
              width="720"
              height="960"
            />
          </div>
          <div className="jj-testimonial__body" data-jj-testimonial="">
            <div className="jj-testimonial__top">
              <div className="jj-stars">
                <span className="jj-stars__icons">{'★★★★★'}</span>
                <span className="jj-stars__count">
                  <strong>{'5'}</strong>
                  {'/5'}
                </span>
              </div>
              <div className="jj-testimonial__slides">
                <p
                  className="jj-testimonial__quote is-active"
                  data-jj-slide=""
                  data-jj-author={'Chris & Glasser'}
                >
                  {
                    "I've tried so many brands that promise 'innovation,' but this one truly delivers! Every product is crafted with such creativity that it instantly brings a smile to my face."
                  }
                </p>
                <p
                  className="jj-testimonial__quote"
                  data-jj-slide=""
                  data-jj-author="Nadia P."
                >
                  {
                    "Honestly the best coffee run in my routine. The staff remember my order and the flavors never get boring - there's always something new to try."
                  }
                </p>
                <p
                  className="jj-testimonial__quote"
                  data-jj-slide=""
                  data-jj-author={'Rafael & Kim'}
                >
                  {
                    "Five stars without hesitation. Consistent quality across every outlet we've visited, and the food pairs perfectly with the drinks."
                  }
                </p>
                <p
                  className="jj-testimonial__quote"
                  data-jj-slide=""
                  data-jj-author="Sinta W."
                >
                  {
                    'I brought my whole office here and everyone found something they loved. Fast service, friendly people, and genuinely creative menu.'
                  }
                </p>
                <p
                  className="jj-testimonial__quote"
                  data-jj-slide=""
                  data-jj-author="Daniel H."
                >
                  {
                    'Every visit feels like a treat. The playful flavors and beautiful presentation make an ordinary day a little brighter.'
                  }
                </p>
                <p
                  className="jj-testimonial__quote"
                  data-jj-slide=""
                  data-jj-author={'Aisha & Ravi'}
                >
                  {
                    "We're regulars now. Warm atmosphere, standout drinks, and staff who clearly care. Highly recommend to anyone nearby."
                  }
                </p>
              </div>
            </div>
            <div className="jj-testimonial__foot">
              <h4 data-jj-author-out="">{'Chris & Glasser'}</h4>
              <div className="jj-nav-pair">
                <button
                  className="jj-btn-circle jj-btn-circle--flip"
                  aria-label="Previous"
                >
                  <svg className="jj-icon" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                <button className="jj-btn-circle" aria-label="Next">
                  <svg className="jj-icon" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="jj-faq jj-section">
          <div className="jj-wrap">
            <h2>{'Some Question?'}</h2>
            <div className="jj-faq__row">
              <div>
                <span className="jj-faq__pill">{'Need A Help'}</span>
              </div>
              <div className="jj-faq__list" data-jj-faq="">
                <details className="jj-faq__item" open>
                  <summary>
                    {'What makes your products different from others? '}
                    <svg className="jj-icon jj-faq__chev" viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="jj-faq__panel">
                    <p>
                      {
                        "Our products are designed to not only taste great but also boost your mood! We focus on playful, innovative flavors that bring excitement and joy to every bite. It's more than just food—it's an experience!"
                      }
                    </p>
                  </div>
                </details>
                <details className="jj-faq__item">
                  <summary>
                    {'Are your ingredients fresh and high-quality? '}
                    <svg className="jj-icon jj-faq__chev" viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="jj-faq__panel">
                    <p>
                      {
                        'Yes. We source fresh, high-quality ingredients for every product on our menu.'
                      }
                    </p>
                  </div>
                </details>
                <details className="jj-faq__item">
                  <summary>
                    {'How do your products help improve my mood? '}
                    <svg className="jj-icon jj-faq__chev" viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="jj-faq__panel">
                    <p>
                      {
                        'Playful flavors, comforting recipes and a warm experience are designed to lift your day.'
                      }
                    </p>
                  </div>
                </details>
                <details className="jj-faq__item">
                  <summary>
                    {'Can I order online, and do you offer delivery? '}
                    <svg className="jj-icon jj-faq__chev" viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="jj-faq__panel">
                    <p>
                      {
                        'Yes, you can order online and we offer delivery in supported areas.'
                      }
                    </p>
                  </div>
                </details>
                <details className="jj-faq__item">
                  <summary>
                    {'Do you offer any special or limited-edition flavors? '}
                    <svg className="jj-icon jj-faq__chev" viewBox="0 0 24 24">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <div className="jj-faq__panel">
                    <p>
                      {
                        'We regularly launch seasonal and limited-edition flavors—follow us to stay updated.'
                      }
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `/* ---- Design tokens ---- */
  .jj {
    --jj-ink: #040404;
    --jj-paper: #fafafa;
    --jj-accent: #ff485a;
    --jj-accent-soft: #ff5255;
    --jj-pink: #ffb7be;
    --jj-lilac: #d5c2ff;
    --jj-purple: #5e40a0;
    --jj-peach: #ffceac;
    --jj-orange: #ff984f;

    --jj-radius-sm: 12px;
    --jj-radius-md: 20px;
    --jj-radius-lg: 30px;
    --jj-radius-xl: 50px;
    --jj-radius-pill: 180px;

    --jj-maxw: 1440px;
    --jj-gutter: 40px;

    font-family: "Satoshi", "Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif;
    color: var(--jj-ink);
    background: var(--jj-paper);
    line-height: 1.4;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  .jj *,
  .jj *::before,
  .jj *::after { box-sizing: border-box; }
  .jj h1, .jj h2, .jj h3, .jj h4, .jj h5, .jj p, .jj ul, .jj form { margin: 0; padding: 0; }
  .jj img { display: block; max-width: 100%; }
  .jj a { color: inherit; text-decoration: none; }
  .jj button { font: inherit; cursor: pointer; border: none; background: none; }

  .jj-wrap { max-width: var(--jj-maxw); margin: 0 auto; padding: 0 var(--jj-gutter); }
  .jj-section { position: relative; }

  /* ---- Reusable bits ---- */
  .jj-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 24px; border-radius: var(--jj-radius-pill);
    border: 1px solid var(--jj-ink); font-size: 16px; font-weight: 500;
  }
  .jj-btn-circle {
    width: 88px; height: 88px; border-radius: 50%;
    display: grid; place-items: center;
    border: 1px solid var(--jj-ink); transition: background .2s, color .2s;
  }
  .jj-btn-circle:hover { background: var(--jj-ink); color: var(--jj-paper); }
  .jj-eyebrow--dark { background: var(--jj-ink); border-color: var(--jj-ink); color: #fff; align-self: flex-start; font-weight: 700; padding: 13px 28px; letter-spacing: -.36px; font-size: 18px; }
  .jj-btn-pill {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 16px 32px; border-radius: var(--jj-radius-pill);
    border: 1px solid var(--jj-ink); font-weight: 500; font-size: 16px;
  }
  .jj-btn-pill:hover { background: var(--jj-ink); color: var(--jj-paper); }
  .jj-icon { width: 24px; height: 24px; stroke: currentColor; fill: none; stroke-width: 1.6; }

  .jj-badge {
    position: absolute; top: 20px; left: 20px;
    width: 48px; height: 48px; border-radius: 50%;
    background: #fff; display: grid; place-items: center; font-size: 22px;
    box-shadow: 0 4px 12px rgba(0,0,0,.08);
  }

  /* product price card overlay */
  .jj-prod-card { position: relative; overflow: hidden; border-radius: var(--jj-radius-lg); }
  .jj-prod-card > img { width: 100%; height: 100%; object-fit: cover; }
  .jj-prod-info {
    position: absolute; left: 400px; right: 20px; bottom: 0;
    background: var(--jj-paper); border-radius: var(--jj-radius-md);
    padding: 20px 24px; display: flex; align-items: center; justify-content: space-between;
  }
  .jj-prod-info h3 { font-size: 20px; font-weight: 700; }
  .jj-price { font-size: 18px; color: var(--jj-accent); font-weight: 700; margin-top: 4px; }
  .jj-meta { font-size: 18px; color: #777; margin-top: 4px; }
  .jj-cart-btn { width: 44px; height: 44px; border-left: 1px solid #ddd; display: grid; place-items: center; }

  /* ============ HERO ============ */
  .jj-hero {
    --jj-s: min(1, calc(100vw / 1440));
    position: relative;
    color: #fff; overflow: hidden; background: #1a1a1a;
    height: calc(940px * var(--jj-s));
  }
  .jj-hero__bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
  .jj-hero__bg img {
    width: 100%; height: 100%;
    object-fit: cover; object-position: 50% 18%;
  }
  .jj-hero__stage {
    position: relative; z-index: 1;
    width: 1440px; height: 940px;
    margin: 0 auto;
    transform: scale(var(--jj-s));
    transform-origin: top center;
  }
  .jj-hero__bg::after {
    content: ""; position: absolute; inset: 0; width: 100%; height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(4,4,4,.45) 0%,
      rgba(4,4,4,0) 28%,
      rgba(4,4,4,0) 62%,
      rgba(4,4,4,.55) 100%
    );
  }
  .jj-hero__wordmark {
    position: absolute; z-index: 1;
    width: 105.76vw; aspect-ratio: 1523 / 399; height: auto;
    left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    opacity: .9;
    pointer-events: none;
  }
  .jj-hero__wordmark img { width: 100%; height: 100%; display: block; }

  .jj-hero__guide { position: absolute; background: rgba(255,255,255,.25); z-index: 2; }
  .jj-hero__guide--v1 { left: 40px;   top: 0; width: 1px; height: 940px; }
  .jj-hero__guide--v2 { left: 1400px; top: 0; width: 1px; height: 940px; }
  .jj-hero__guide--h1 { left: 0; top: 900px; width: 1440px; height: 1px; }

  /* ---- NAV ---- */
  .jj-nav {
    position: absolute; z-index: 6; left: 0; top: 0; width: 100%;
    padding: 20px 40px; color: #fff;
  }
  .jj-nav__inner {
    max-width: 1360px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between; gap: 24px;
  }
  .jj-nav__left { display: flex; align-items: center; gap: clamp(32px, 7vw, 100px); }
  .jj-nav__logo { width: 64px; height: 64px; border-radius: 180px; object-fit: cover; flex-shrink: 0; }
  .jj-nav__links { display: flex; gap: clamp(24px, 3.5vw, 50px); font-size: 18px; font-weight: 500; letter-spacing: -.36px; text-transform: capitalize; }
  .jj-nav__links a:hover { opacity: .75; }
  .jj-nav__right { display: flex; align-items: center; gap: 24px; }
  .jj-nav__search {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    width: clamp(150px, 16vw, 230px); padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,.4);
  }
  .jj-nav__search span { font-size: 18px; font-weight: 500; color: rgba(255,255,255,.6); letter-spacing: -.36px; }
  .jj-nav__search .jj-icon { width: 20px; height: 20px; flex-shrink: 0; }
  .jj-nav__end { display: flex; align-items: center; gap: 24px; }
  .jj-nav__lang { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 500; letter-spacing: -.36px; }
  .jj-nav__lang-en { color: #fff; }
  .jj-nav__lang-idn { color: rgba(255,255,255,.4); }
  .jj-nav__lang-sep { width: 1px; height: 22px; background: rgba(255,255,255,.5); }
  .jj-nav__cart { display: grid; place-items: center; }

  @media (max-width: 900px) {
    .jj-nav__links, .jj-nav__search { display: none; }
  }

  /* ---- lead paragraph ---- */
  .jj-hero__lead {
    position: absolute; z-index: 4; left: 64px; top: 754px; width: 200px;
    font-size: 16px; line-height: 1.3; letter-spacing: -.32px;
  }
  /* ---- red CTA circle ---- */
  .jj-hero__cta {
    position: absolute; z-index: 4; left: 80px; top: 525px;
    width: 144px; height: 144px; border-radius: 90px;
    background: #ff5255; display: grid; place-items: center; color: #fff;
    transition: transform .2s;
  }
  .jj-hero__cta:hover { transform: scale(1.05); }
  .jj-hero__cta svg { width: 64px; height: 64px; }

  /* ---- Americano glass card ---- */
  .jj-hero__card {
    position: absolute; z-index: 4; left: 1024px; top: 169px;
    width: 252.7px; height: 317px; border-radius: 14px; overflow: hidden;
    background: rgba(250,250,250,.2); border: 1px solid #fff;
    backdrop-filter: blur(29px); -webkit-backdrop-filter: blur(29px);
  }
  .jj-hero__card-photo {
    position: absolute; left: 55%; bottom: -20%; transform: translateX(-50%);
    width: 230px; height: auto; object-fit: contain; object-position: bottom;
  }
  .jj-hero__card-badge {
    position: absolute; left: 10px; top: 10px; width: 34px; height: 34px;
    border-radius: 7px; display: grid; place-items: center; font-size: 16px;
    background: linear-gradient(to bottom, #ff485a, #ffb7be);
  }
  .jj-hero__card-info {
    position: absolute; left: 10px; right: 10px; bottom: 10px;
    background: #fff; border: 1px solid rgba(4,4,4,.1); border-radius: 11px;
    display: flex; align-items: center; justify-content: space-between; padding: 6px 16px;
  }
  .jj-hero__card-info b { color: #040404; font-size: 15px; font-weight: 700; letter-spacing: -.6px; }
  .jj-hero__card-cart {
    display: grid; place-items: center; color: #040404;
    padding-left: 16px; border-left: 1px solid #e5e5e5;
  }

  /* ---- HERO: mobile reflow ---- */
  @media (max-width: 768px) {
    .jj-hero { --jj-s: 1; height: 600px; }
    .jj-hero__stage {
      width: 100%; height: 600px;
      transform: none;
    }
    .jj-hero__bg img {
      position: absolute; left: 0; top: 0;
      width: 100%; height: 100%;
      object-fit: cover; object-position: 72% 20%;
    }
    .jj-hero__bg::after {
      width: 100%; height: 100%;
      background: linear-gradient(
        to bottom,
        rgba(4,4,4,.5) 0%,
        rgba(4,4,4,0) 35%,
        rgba(4,4,4,0) 58%,
        rgba(4,4,4,.65) 100%
      );
    }
    .jj-hero__wordmark {
      width: 106vw; height: auto; aspect-ratio: 1523 / 399;
      left: 50%; right: auto; margin: 0; top: 60%; bottom: auto;
      transform: translate(-50%, -50%); opacity: .9;
    }
    .jj-hero__guide { display: none; }
    .jj-nav { padding: 16px 20px; }
    .jj-nav__logo { width: 48px; height: 48px; }
    .jj-hero__lead {
      left: 20px; top: auto; bottom: 28px; width: min(70%, 280px);
      font-size: 14px;
    }
    .jj-hero__cta {
      left: auto; right: 20px; top: auto; bottom: 24px;
      width: 76px; height: 76px; border-radius: 50%;
    }
    .jj-hero__cta svg { width: 32px; height: 32px; }
    .jj-hero__card {
      display: block;
      left: calc(100vw - 184px); right: auto; top: 88px;
      width: 168px; height: 211px;
      border-radius: 10px;
    }
    .jj-hero__card-photo { width: 152px; bottom: 14px; }
    .jj-hero__card-badge { width: 26px; height: 26px; border-radius: 6px; font-size: 13px; }
    .jj-hero__card-info { padding: 5px 12px; border-radius: 9px; }
    .jj-hero__card-info b { font-size: 13px; }
    .jj-hero__card-cart { padding-left: 12px; }
    .jj-hero__card-cart .jj-icon { width: 18px; height: 18px; }
    .jj-hero__lead { width: min(58%, 230px); }
  }

  /* ============ RECOMMENDED ============ */
  .jj-rec { padding: 120px 0; text-align: center; }
  .jj-rec__head { display: flex; flex-direction: column; align-items: center; gap: 40px; }
  .jj-rec__head h2 { font-size: 48px; font-weight: 500; line-height: 1.2; letter-spacing: -1.92px; max-width: 609px; }
  .jj-rec__head p { color: var(--jj-ink); font-size: 18px; letter-spacing: -.36px; margin-top: 24px; }
  .jj-tabs { display: inline-flex; gap: 0; padding: 4px; background: transparent; border-radius: var(--jj-radius-xl); }
  .jj-tab {
    min-width: 120px; padding: 12px 32px; border-radius: var(--jj-radius-xl);
    font-weight: 500; font-size: 18px; letter-spacing: -.36px; color: rgba(4,4,4,.4);
  }
  .jj-tab--active { background: #fff; color: var(--jj-ink); box-shadow: 0 8px 24px rgba(4,4,4,.08); }

  .jj-rec__viewport { margin-top: 64px; overflow: hidden; }
  .jj-rec__track { display: flex; gap: 20px; transition: transform .5s cubic-bezier(.22,.61,.36,1); will-change: transform; }
  .jj-rec__track .jj-prod-card {
    flex: 0 0 calc((100% - 40px) / 3);
    height: 620px; background: var(--jj-paper); border-radius: var(--jj-radius-md);
  }
  .jj-rec__track .jj-prod-card[hidden] { display: none; }
  .jj-rec__track .jj-prod-card > img { object-fit: contain; object-position: center; padding: 40px; }
  .jj-tab { cursor: pointer; transition: background .2s, color .2s; }

  .jj-rec .jj-badge {
    width: auto; height: auto; border-radius: 10px; box-shadow: none;
    padding: 12px; place-items: center;
  }
  .jj-rec .jj-badge svg { width: 24px; height: 24px; }
  .jj-badge--like { background: linear-gradient(to bottom, var(--jj-orange) 57%, var(--jj-peach)); }
  .jj-badge--hot  { background: linear-gradient(to bottom, var(--jj-accent), var(--jj-pink)); }

  .jj-rec .jj-prod-info {
    left: 20px; right: auto; bottom: 20px; width: 400px; max-width: calc(100% - 40px);
    background: #fff; border: 1px solid rgba(4,4,4,.1); border-radius: 10px;
    text-align: left;
  }
  .jj-rec .jj-prod-info h3 { font-size: 24px; letter-spacing: -.96px; }
  .jj-rec .jj-price { color: rgba(4,4,4,.6); font-weight: 400; }
  .jj-rec .jj-cart-btn { width: auto; height: 47px; border-left: none; display: flex; align-items: center; gap: 20px; padding-left: 20px; }
  .jj-rec .jj-cart-btn::before { content: ""; width: 1px; height: 47px; background: rgba(4,4,4,.1); margin-left: -20px; }

  .jj-carousel-nav { display: flex; align-items: center; justify-content: center; gap: 32px; margin-top: 64px; }
  .jj-btn-blur {
    width: 88px; height: 88px; border-color: rgba(0,0,0,.4);
    background: rgba(255,255,255,.1); backdrop-filter: blur(37px); -webkit-backdrop-filter: blur(37px);
  }
  .jj-progress { display: flex; gap: 4px; width: 292px; }
  .jj-progress__seg { flex: 1; height: 4px; border-radius: 2px; background: rgba(4,4,4,.1); }
  .jj-progress__seg--active { background: var(--jj-accent); }

  /* ============ CREATIVITY ============ */
  .jj-creativity { min-height: 864px; color: #fff; display: flex; align-items: center; }
  .jj-creativity__bg { position: absolute; inset: 0; }
  .jj-creativity__bg img { width: 100%; height: 100%; object-fit: cover; }
  .jj-creativity__bg::after { content:""; position:absolute; inset:0; background: rgba(0,0,0,.1); }
  .jj-creativity .jj-wrap { position: relative; z-index: 2; display: grid; grid-template-columns: auto 1fr auto; gap: 40px; align-items: center; width: 100%; }

  .jj-thumbs { display: flex; flex-direction: column; gap: 10.5px; }
  .jj-thumb {
    display: grid; place-items: center; padding: 12.6px; border-radius: 16px;
    background: rgba(255,255,255,.2); border: 1px solid #fff;
    -webkit-backdrop-filter: blur(23px); backdrop-filter: blur(23px);
    cursor: pointer; transition: background .2s ease, box-shadow .2s ease, transform .2s ease;
  }
  .jj-thumb:hover { transform: translateY(-2px); }
  .jj-thumb:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
  .jj-thumb--solid { background: #fff; border: none; box-shadow: 0 18px 22px rgba(0,0,0,.25); }
  .jj-thumb img { width: 53px; height: 53px; object-fit: contain; }

  .jj-creativity__center { justify-self: center; }
  .jj-creativity__center .jj-prod-card {
    width: 544px; height: 544px; border-radius: 20px; overflow: hidden;
    background: rgba(255,255,255,.1); border: 2px solid #fff;
    box-shadow: 0 4px 4px rgba(0,0,0,.25);
  }
  .jj-creativity__center .jj-prod-card > img.jj-creativity__prod-img {
    position: absolute; top: 50%; left: 50%;
    width: 360px; height: 360px; object-fit: contain;
    transform: translate(-50%, -50%) translateX(135px) rotate(42deg); transform-origin: center;
    transition: opacity .25s ease, transform .25s ease;
  }
  .jj-creativity__center .jj-badge {
    top: 18px; left: 18px; width: 48px; height: 48px; border-radius: 10px;
    background: linear-gradient(to bottom, var(--jj-accent), var(--jj-pink));
    font-size: 20px; box-shadow: none;
  }
  .jj-creativity__center .jj-prod-info {
    left: 8px; right: 8px; bottom: 8px; border-radius: 10px;
    background: #fff; padding: 16px 20px;
  }
  .jj-creativity__center .jj-prod-info h3 { font-size: 24px; letter-spacing: -.96px; color: var(--jj-ink); }
  .jj-creativity__center .jj-price { font-size: 18px; color: rgba(4,4,4,.6); font-weight: 400; letter-spacing: -.36px; }
  .jj-creativity__center .jj-cart-btn {
    width: auto; height: 47px; border-left: none; display: flex; align-items: center; gap: 20px; padding-left: 20px;
  }
  .jj-creativity__center .jj-cart-btn::before { content: ""; width: 1px; height: 47px; background: rgba(4,4,4,.1); margin-left: -20px; }
  .jj-creativity__center .jj-cart-btn .jj-icon { color: var(--jj-ink); }

  .jj-creativity__text { width: 289px; text-align: right; display: flex; flex-direction: column; gap: 40px; align-items: flex-end; }
  .jj-creativity__text h2 { font-size: 70px; font-weight: 900; line-height: 1; letter-spacing: -2.8px; text-transform: capitalize; }
  .jj-creativity__text p { font-size: 18px; line-height: 1.4; letter-spacing: -.36px; width: 244px; }

  /* ============ PARTNER (features) ============ */
  .jj-partner { padding: 120px 0; }
  .jj-partner .jj-wrap { display: flex; flex-direction: column; gap: 80px; }
  .jj-partner__head { display: flex; justify-content: space-between; gap: 40px; align-items: flex-start; }
  .jj-partner__head h2 { font-size: 24px; font-weight: 400; line-height: 1.2; letter-spacing: -0.48px; }
  .jj-partner__head p { font-size: 48px; font-weight: 500; max-width: 670px; line-height: 1.2; letter-spacing: -1.92px; }
  .jj-partner__body { display: flex; flex-direction: column; gap: 48px; }
  .jj-partner__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .jj-feature { position: relative; height: 460px; border-radius: var(--jj-radius-md); overflow: hidden; }
  .jj-feature img { width: 100%; height: 100%; object-fit: cover; }
  .jj-feature__tag { position: absolute; top: 20px; left: 20px; display: inline-flex; align-items: center; gap: 8px; padding: 12px 16px; background: rgba(255,255,255,.6); border: 1px solid rgba(255,255,255,.4); border-radius: 12px; font-size: 16px; font-weight: 500; letter-spacing: -0.32px; line-height: 1.2; backdrop-filter: blur(37px); -webkit-backdrop-filter: blur(37px); }
  .jj-partner__footer { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; padding-right: 230px; }
  .jj-partner__footer .jj-nav-pair { display: flex; gap: 20px; }
  .jj-partner__footer .jj-btn-circle { border-color: rgba(0,0,0,.4); background: rgba(255,255,255,.1); backdrop-filter: blur(37px); -webkit-backdrop-filter: blur(37px); }
  .jj-partner__footer .jj-btn-circle:hover { background: var(--jj-ink); border-color: var(--jj-ink); color: var(--jj-paper); }
  .jj-partner__footer .jj-btn-circle--flip { transform: scaleX(-1); }
  .jj-partner__copy { width: 555px; display: flex; flex-direction: column; gap: 20px; justify-content: center; }
  .jj-partner__copy h3 { font-size: 32px; font-weight: 700; line-height: 1.2; letter-spacing: -1.28px; max-width: 514px; }
  .jj-partner__copy p { color: var(--jj-ink); font-size: 20px; line-height: 1.4; letter-spacing: -0.4px; }

  /* ============ PLAYFUL FLAVOR ============ */
  .jj-playful { padding: 120px 0; overflow: hidden; }
  .jj-playful .jj-wrap { position: relative; }
  .jj-playful__stage { position: relative; width: 1360px; max-width: 100%; height: 936px; margin: 0 auto; }

  .jj-playful__word {
    position: absolute; margin: 0;
    font-size: 300px; font-weight: 900; line-height: 1;
    letter-spacing: -18px; text-transform: capitalize;
    color: var(--jj-ink); white-space: nowrap;
  }
  .jj-playful__word--top { left: 0; top: -100px; }
  .jj-playful__word--bottom { right: 0; top: 200px; text-align: right; }

  .jj-playful__card {
    position: absolute; left: 70px; top: 122px;
    width: 453px; height: 704px;
    background: var(--jj-accent); border-radius: var(--jj-radius-lg);
    overflow: hidden;
  }
  .jj-playful__card-dot {
    position: absolute; left: 32px; top: 32px;
    width: 40px; height: 40px; border-radius: 50%;
    background: #fff; overflow: hidden; display: block;
  }
  .jj-playful__card-dot img { width: 100%; height: 100%; object-fit: cover; }
  .jj-playful__card-icon {
    position: absolute; right: 40px; top: 48px;
    width: 133.5px; height: 150px; object-fit: contain;
  }
  .jj-playful__card-stats {
    position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%);
    width: 373px; display: flex; flex-direction: column; gap: 20px;
  }
  .jj-playful__card-label {
    font-size: 40px; font-weight: 400; line-height: 1;
    letter-spacing: -0.8px; color: rgba(255,255,255,0.8); max-width: 165px;
  }
  .jj-playful__card-num {
    font-size: 240px; font-weight: 700; line-height: .9;
    letter-spacing: -9.6px; color: #fff; white-space: nowrap;
  }

  .jj-playful__photo {
    position: absolute; left: 861px; top: -235px;
    width: 499px; height: 638px; object-fit: contain;
  }

  .jj-playful__copy {
    position: absolute; right: 60px; top: 598px;
    width: 491px; display: flex; flex-direction: column; gap: 40px; align-items: flex-start;
  }
  .jj-playful__copy p {
    margin: 0; font-size: 24px; line-height: 1.3; letter-spacing: -0.48px; color: var(--jj-ink);
  }

  /* ============ CATEGORY ============ */
  .jj-category { min-height: 1044px; color: var(--jj-ink); display: flex; align-items: center; }
  .jj-category__bg { position: absolute; inset: 0; }
  .jj-category__bg img { width: 100%; height: 100%; object-fit: cover; }
  .jj-category .jj-wrap { position: relative; z-index: 2; display: flex; justify-content: flex-start; align-items: center; gap: 40px; width: 100%; }

  .jj-category__intro {
    flex: 0 1 546px; width: 546px; min-width: 0;
    background: #fff; border-radius: var(--jj-radius-md);
    padding: 40px; display: flex; flex-direction: column; gap: 80px;
    overflow: hidden;
  }
  .jj-category__intro h2 {
    font-size: 56px; font-weight: 500; line-height: 1.1;
    letter-spacing: -2.24px; color: var(--jj-ink); margin-top: 24px;
  }
  .jj-cat-grid { display: grid; grid-template-columns: repeat(2, 229px); gap: 8px; }
  .jj-cat-cell {
    position: relative; width: 229px; height: 229px;
    background: var(--jj-paper); border-radius: var(--jj-radius-md);
    display: flex; align-items: center; justify-content: center;
  }
  .jj-cat-cell__ico { font-size: 56px; opacity: .32; }
  .jj-cat-cell span:not(.jj-cat-cell__ico) {
    position: absolute; left: 50%; top: 76%; transform: translateX(-50%);
    white-space: nowrap; font-size: 24px; font-weight: 400;
    letter-spacing: -.48px; color: rgba(4,4,4,.3);
  }
  .jj-cat-cell--active {
    border: 1px solid rgba(0,0,0,.1);
    box-shadow: 20px 14px 124px -10px rgba(0,0,0,.1);
  }
  .jj-cat-cell--active .jj-cat-cell__ico { opacity: 1; }
  .jj-cat-cell--active span:not(.jj-cat-cell__ico) { font-weight: 500; color: var(--jj-ink); }

  .jj-category__feature { flex: 1 1 auto; display: flex; justify-content: center; }
  .jj-cat-nav { position: absolute; top: 42%; transform: translateY(-50%); z-index: 3; padding: 18px; }
  .jj-cat-nav--prev { left: 16px; }
  .jj-cat-nav--next { right: 16px; }
  .jj-btn-circle--flip.jj-cat-nav--prev { transform: translateY(-50%) scaleX(-1); }
  .jj-category__feature .jj-prod-card {
    width: 460px; height: 530px;
    background: rgba(250,250,250,.2); border: 1px solid #fff;
    backdrop-filter: blur(29px); -webkit-backdrop-filter: blur(29px);
    border-radius: var(--jj-radius-md); overflow: hidden;
  }
  .jj-category__feature .jj-prod-slide { position: absolute; inset: 0; }
  .jj-category__feature .jj-prod-slide[hidden] { display: none; }
  .jj-category__feature .jj-prod-slide__img { width: 100%; height: 100%; object-fit: cover; }
  .jj-category__feature .jj-prod-info {
    left: 18px; right: 18px; bottom: 18px; gap: 16px;
    background: #fff; border: 1px solid rgba(4,4,4,.1);
    border-radius: 11px; padding: 16px 20px;
  }
  .jj-category__feature .jj-prod-info h3 { font-size: 24px; font-weight: 700; letter-spacing: -.96px; }
  .jj-category__feature .jj-meta { font-size: 18px; color: rgba(4,4,4,.6); letter-spacing: -.36px; }
  .jj-category__feature .jj-cart-btn { width: auto; height: 47px; border-left: none; display: flex; align-items: center; gap: 20px; padding-left: 20px; }
  .jj-category__feature .jj-cart-btn::before { content: ""; width: 1px; height: 47px; background: rgba(4,4,4,.1); margin-left: -20px; }
  .jj-badge--crown { top: 18px; left: 18px; width: 48px; height: 48px; border-radius: 10px; box-shadow: none; background: linear-gradient(to bottom, var(--jj-purple), var(--jj-lilac)); }
  .jj-badge--crown .jj-icon { width: 24px; height: 24px; stroke: #fff; }
  .jj-btn-circle--glass {
    flex: none; border: none; padding: 32px; width: auto; height: auto;
    background: #fff; backdrop-filter: blur(37px); -webkit-backdrop-filter: blur(37px);
    border-radius: 90px;
  }
  .jj-btn-circle--glass:hover { background: var(--jj-ink); color: #fff; }
  .jj-cat-nav { color: var(--jj-ink); }
  .jj-cat-nav:disabled { opacity: .35; cursor: default; }
  .jj-cat-cell:disabled { opacity: .4; cursor: default; }
  .jj-btn-circle--flip { transform: scaleX(-1); }

  /* ============ TESTIMONIAL ============ */
  .jj-testimonial { min-height: 960px; display: grid; grid-template-columns: 1fr 1fr; }
  .jj-testimonial__img img { width: 100%; height: 100%; object-fit: cover; }
  .jj-testimonial__body { background: var(--jj-ink); color: var(--jj-paper); display: flex; flex-direction: column; justify-content: space-between; padding: 140px 80px 80px; }
  .jj-testimonial__top { display: flex; flex-direction: column; gap: 64px; }
  .jj-stars { display: flex; gap: 24px; align-items: center; }
  .jj-stars__icons { display: flex; gap: 4px; color: #ffd166; font-size: 40px; line-height: 1; letter-spacing: 0; }
  .jj-stars__count { color: rgba(255,255,255,.4); font-size: 32px; letter-spacing: -.64px; line-height: 1.4; }
  .jj-stars__count strong { color: var(--jj-paper); font-weight: inherit; }
  .jj-testimonial__slides { position: relative; display: grid; }
  .jj-testimonial__quote { grid-area: 1 / 1; font-size: 40px; font-weight: 400; line-height: 1.4; letter-spacing: -1.6px; margin: 0; opacity: 0; visibility: hidden; transition: opacity .4s ease; pointer-events: none; }
  .jj-testimonial__quote.is-active { opacity: 1; visibility: visible; pointer-events: auto; }
  @media (prefers-reduced-motion: reduce) { .jj-testimonial__quote { transition: none; } }
  .jj-testimonial__foot { border-top: 1px solid rgba(255,255,255,.4); padding-top: 40px; display: flex; align-items: center; justify-content: space-between; }
  .jj-testimonial__foot h4 { font-size: 32px; font-weight: 400; letter-spacing: -.64px; line-height: 1.4; color: rgba(255,255,255,.4); }
  .jj-nav-pair { display: flex; gap: 12px; }
  .jj-testimonial__foot .jj-btn-circle { border-color: rgba(255,255,255,.4); color: var(--jj-paper); backdrop-filter: blur(37px); -webkit-backdrop-filter: blur(37px); }
  .jj-testimonial__foot .jj-btn-circle .jj-icon { width: 24px; height: 24px; }
  .jj-testimonial__foot .jj-btn-circle:hover { background: var(--jj-paper); color: var(--jj-ink); border-color: var(--jj-paper); }

  /* ============ FAQ ============ */
  .jj-faq { padding: 120px 0; }
  .jj-faq h2 { font-size: 80px; font-weight: 500; letter-spacing: -3.2px; line-height: 1.2; }
  .jj-faq__row { display: grid; grid-template-columns: 210px 1fr; gap: 40px; margin-top: 40px; align-items: start; justify-content: space-between; }
  .jj-faq__pill {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 16px 48px; border: 1px solid rgba(2,2,2,.52); border-radius: 90px;
    font-size: 18px; font-weight: 700; letter-spacing: -.36px; color: #040404;
    backdrop-filter: blur(37px);
  }
  .jj-faq__list { display: flex; flex-direction: column; gap: 12px; max-width: 901px; }
  .jj-faq__item { background: #fafafa; padding: 32px; border-radius: 19px; }
  .jj-faq__item summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-width: 0; font-size: 24px; font-weight: 700; letter-spacing: -.96px; line-height: 1.2; color: #040404; list-style: none; cursor: pointer; }
  .jj-faq__item summary::-webkit-details-marker { display: none; }
  .jj-faq__item[open] { background: var(--jj-accent); color: #fff; }
  .jj-faq__item[open] summary { color: #fff; }
  .jj-faq__item p { font-size: 18px; line-height: 1.4; letter-spacing: -.36px; max-width: 758px; }
  .jj-faq__chev { flex-shrink: 0; transition: transform .35s cubic-bezier(.4, 0, .2, 1); }
  .jj-faq__item[open] .jj-faq__chev { transform: rotate(180deg); }
  /* JS-driven height animation on the panel wrapper */
  .jj-faq__panel { overflow: hidden; }
  .jj-faq__panel > p { padding-top: 12px; margin: 0; }
  [data-jj-faq].jj-faq--ready .jj-faq__panel {
    height: 0;
    transition: height .35s cubic-bezier(.4, 0, .2, 1);
  }
  @media (prefers-reduced-motion: reduce) {
    [data-jj-faq].jj-faq--ready .jj-faq__panel { transition: none; }
    .jj-faq__chev { transition: none; }
  }

  /* ============ FOOTER ============ */
  .jj-footer { background: var(--jj-ink); color: var(--jj-paper); padding: 100px 40px 0; }
  .jj-footer__inner { max-width: var(--jj-maxw); margin: 0 auto; display: flex; flex-direction: column; gap: 80px; }

  .jj-footer__top { display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; flex-wrap: wrap; }
  .jj-footer__logo { width: 356px; max-width: 60%; object-fit: contain; }
  .jj-footer__contact { display: flex; gap: 40px; }
  .jj-footer__contact > div { width: 314.5px; max-width: 100%; }
  .jj-footer__contact h4 { font-size: 20px; font-weight: 400; color: rgba(255,255,255,.4); letter-spacing: -.4px; line-height: 1.4; margin-bottom: 20px; }
  .jj-footer__contact p { font-size: 20px; font-weight: 500; color: var(--jj-paper); letter-spacing: -.8px; line-height: 1.2; }
  .jj-footer__contact a { text-decoration: underline; }

  .jj-footer__main { display: flex; flex-direction: column; }

  .jj-subscribe { position: relative; background: var(--jj-accent); border-radius: var(--jj-radius-md); overflow: hidden; padding: 20px 40px 0; display: flex; flex-direction: column; align-items: center; gap: 20px; }
  .jj-subscribe__form { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; border-bottom: .5px solid #fff; padding: 24px; }
  .jj-subscribe__form input { flex: 1; background: none; border: none; color: #fff; font-size: 32px; font-weight: 500; letter-spacing: -.64px; outline: none; }
  .jj-subscribe__form input::placeholder { color: rgba(255,255,255,.4); }
  .jj-subscribe__btn { flex-shrink: 0; width: 80px; height: 80px; border-radius: 60px; background: rgba(255,255,255,.1); color: #fff; display: grid; place-items: center; transition: background .2s; }
  .jj-subscribe__btn:hover { background: rgba(255,255,255,.25); }
  .jj-subscribe__word { position: relative; width: calc(100% + 80px); margin: 0 -40px; text-align: center; height: .72em; font-size: 22.6vw; font-weight: 700; color: #fff; line-height: .9; letter-spacing: -.06em; white-space: nowrap; overflow: hidden; }

  .jj-footer__cols { display: grid; grid-template-columns: repeat(4, 1fr); }
  .jj-footer__cols > div { display: flex; flex-direction: column; gap: 32px; padding: 80px 40px; }
  .jj-footer__cols h5 { font-size: 20px; font-weight: 700; letter-spacing: -.4px; line-height: 1.2; }
  .jj-footer__cols ul { list-style: none; display: flex; flex-direction: column; gap: 12px; }
  .jj-footer__cols a { color: rgba(255,255,255,.6); font-size: 20px; line-height: 1.2; letter-spacing: -.4px; text-transform: capitalize; transition: color .2s; }
  .jj-footer__cols a:hover { color: #fff; }
  .jj-socials { display: flex; gap: 12px; }
  .jj-socials a { width: 64px; height: 64px; border-radius: 50%; background: rgba(255,255,255,.1); color: #fff; display: grid; place-items: center; transition: background .2s; }
  .jj-socials a .jj-icon { width: 24px; height: 24px; }
  .jj-socials a:hover { background: rgba(255,255,255,.25); }

  .jj-footer__bar { display: flex; justify-content: space-between; align-items: center; gap: 24px; border-top: 1px solid rgba(255,255,255,.2); padding: 40px 0; font-size: 20px; line-height: 1.2; letter-spacing: -.4px; color: rgba(255,255,255,.6); text-transform: capitalize; }
  .jj-footer__bar a:hover { color: #fff; }

  /* ============ RESPONSIVE ============ */
  @media (max-width: 1100px) {
    .jj-partner__grid, .jj-footer__cols { grid-template-columns: 1fr; }
    .jj-rec__track .jj-prod-card { flex-basis: calc((100% - 20px) / 2); }
    .jj-creativity .jj-wrap { grid-template-columns: 1fr; text-align: center; }
    .jj-creativity__text { width: 100%; text-align: center; align-items: center; }
    .jj-creativity__text p { width: 100%; }
    .jj-thumbs { flex-direction: row; justify-content: center; }
    .jj-testimonial { grid-template-columns: 1fr; }
    .jj-category { min-height: 0; padding: 80px 0; }
    .jj-category .jj-wrap { flex-direction: column; align-items: stretch; gap: 48px; }
    .jj-category__feature { order: -1; }
    .jj-category__feature .jj-prod-card { width: 100%; max-width: 360px; }
    .jj-category__feature .jj-cat-nav { padding: 16px; }
    .jj-category__intro { flex-basis: auto; width: 100%; gap: 40px; }
    .jj-cat-grid { grid-template-columns: repeat(2, 1fr); }
    .jj-cat-cell { width: auto; height: auto; aspect-ratio: 1; }
    .jj-playful__stage { width: 100%; height: auto; display: flex; flex-direction: column; gap: 32px; }
    .jj-playful__word { position: static; font-size: 96px; letter-spacing: -4px; line-height: .9; }
    .jj-playful__word--top, .jj-playful__word--bottom { left: auto; right: auto; top: auto; text-align: left; }
    .jj-playful__card { position: static; width: 100%; max-width: 453px; height: 560px; }
    .jj-playful__card-num { font-size: 180px; letter-spacing: -7px; }
    .jj-playful__photo { position: static; width: 100%; max-width: 499px; height: auto; }
    .jj-playful__copy { position: static; right: auto; top: auto; width: 100%; }
    .jj-playful__copy p { font-size: 18px; }
    .jj-faq h2 { font-size: 72px; }
    .jj-partner__head, .jj-partner__footer { flex-direction: column; gap: 24px; }
    .jj-partner__head p { font-size: 32px; letter-spacing: -1px; }
    .jj-partner__footer { padding-right: 0; }
    .jj-partner__copy { width: 100%; }
    .jj-partner__copy h3 { max-width: none; }
    .jj-faq__row { grid-template-columns: 1fr; gap: 32px; }
    .jj-footer__top { flex-direction: column; }
    .jj-testimonial__body { padding: 44px 24px 24px; }
    .jj-testimonial__top { gap: 32px; }
    .jj-stars { gap: 16px; }
    .jj-stars__icons { font-size: 28px; }
    .jj-stars__count { font-size: 20px; letter-spacing: -.4px; }
    .jj-testimonial__quote { font-size: 22px; letter-spacing: -.8px; }
    .jj-testimonial__foot { padding-top: 24px; }
    .jj-testimonial__foot h4 { font-size: 18px; letter-spacing: -.36px; }
    .jj-testimonial__foot .jj-btn-circle { width: 56px; height: 56px; }
    .jj-testimonial__foot .jj-btn-circle .jj-icon { width: 18px; height: 18px; }
    .jj-footer__cols { grid-template-columns: repeat(2, 1fr); }
    .jj-footer__cols > div { padding: 40px 20px; }
  }
  @media (max-width: 600px) {
    .jj { --jj-gutter: 20px; }
    .jj-nav__links, .jj-nav__search { display: none; }
    .jj-nav__left { gap: 24px; }
    .jj-rec__head h2 { font-size: 32px; }
    .jj-rec__track .jj-prod-card { flex-basis: 100%; height: 460px; }
    .jj-category__intro { padding: 23px; gap: 32px; }
    .jj-category__intro h2 { font-size: clamp(26px, 8.2vw, 32px); margin-top: 14px; letter-spacing: -1.28px; }
    .jj-category__intro .jj-eyebrow--dark { font-size: 12px; padding: 8px 16px; }
    .jj-cat-grid { max-width: 100%; gap: 6px; }
    .jj-cat-cell__ico { font-size: 40px; }
    .jj-cat-cell span:not(.jj-cat-cell__ico) { font-size: 14px; top: 72%; letter-spacing: -.28px; }
    .jj-category__feature .jj-cat-nav { padding: 13px; }
    .jj-category__feature .jj-cat-nav .jj-icon { width: 18px; height: 18px; }

    .jj-faq { padding: 77px 0 60px; }
    .jj-faq h2 { font-size: clamp(34px, 11.9vw, 41px); letter-spacing: -1.65px; }
    .jj-faq__row { margin-top: 20px; gap: 20px; grid-template-columns: minmax(0, 1fr); }
    .jj-faq__pill { align-self: flex-start; padding: 14px 41px; font-size: 14px; letter-spacing: -.27px; border-radius: 77px; backdrop-filter: blur(32px); }
    .jj-faq__list { gap: 10px; max-width: none; }
    .jj-faq__item { padding: 25px 27px; border-radius: 16px; }
    .jj-faq__item summary { gap: 17px; font-size: 14px; letter-spacing: -.55px; }
    .jj-faq__chev { width: 21px; height: 21px; }
    .jj-faq__item p { margin-top: 10px; font-size: 11px; letter-spacing: -.21px; }

    .jj-playful { padding: 60px 0; }
    .jj-playful__stage { position: relative; gap: 32px; }
    .jj-playful__word { font-size: 26vw; letter-spacing: -.06em; line-height: 1; }
    .jj-playful__word--top { text-align: left; margin-bottom: 14px; }
    .jj-playful__word--bottom { text-align: right; }
    .jj-playful__photo { position: absolute; left: auto; right: 0; top: 7vw; width: 33vw; height: auto; z-index: 2; }
    .jj-playful__card { aspect-ratio: 310 / 352; height: auto; max-width: none; }
    .jj-playful__card-dot { left: 22px; top: 22px; width: 27px; height: 27px; }
    .jj-playful__card-icon { right: 27px; top: 33px; width: 91px; height: 103px; }
    .jj-playful__card-stats { width: 78%; bottom: 28px; gap: 14px; }
    .jj-playful__card-label { font-size: 21px; letter-spacing: -.41px; max-width: none; }
    .jj-playful__card-num { font-size: 110px; letter-spacing: -4.4px; }
    .jj-playful__copy { gap: 34px; }
    .jj-playful__copy p { font-size: 14px; line-height: 1.3; letter-spacing: -.27px; }

    .jj-footer { padding: 68px 18px 0; }
    .jj-footer__inner { gap: 52px; }
    .jj-footer__top { flex-direction: column; gap: 32px; }
    .jj-footer__logo { width: 156px; max-width: 60%; }
    .jj-footer__contact { flex-direction: column; gap: 24px; }
    .jj-footer__contact > div { width: 100%; }
    .jj-footer__contact h4 { font-size: 14px; margin-bottom: 8px; }
    .jj-footer__contact p { font-size: 16px; letter-spacing: -.4px; line-height: 1.4; }

    .jj-subscribe { padding: 5px 9px 0; border-radius: 10px; gap: 0; }
    .jj-subscribe__form { padding: 9px 5px; gap: 12px; }
    .jj-subscribe__form input { font-size: 13px; letter-spacing: -.26px; }
    .jj-subscribe__btn { width: 18px; height: 18px; }
    .jj-subscribe__btn svg { width: 8px; height: 8px; }
    .jj-subscribe__word { width: calc(100% + 18px); margin: 0 -9px; font-size: 22.6vw; letter-spacing: -.06em; }

    .jj-footer__main { gap: 32px; }
    .jj-footer__cols { grid-template-columns: repeat(3, 1fr); gap: 0; }
    .jj-footer__cols > div { padding: 0; gap: 18px; }
    .jj-footer__cols h5 { font-size: 16px; letter-spacing: -.32px; }
    .jj-footer__cols ul { gap: 8px; }
    .jj-footer__cols a { font-size: 14px; letter-spacing: -.28px; }
    .jj-footer__cols > div:last-child { grid-column: 1 / -1; margin-top: 34px; }
    .jj-socials { gap: 8px; }
    .jj-socials a { width: 42px; height: 42px; }
    .jj-socials a .jj-icon { width: 16px; height: 16px; }

    .jj-footer__bar { padding: 16px 0 24px; font-size: 11px; letter-spacing: -.22px; gap: 8px; }
  }`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function () {
    var root = document.currentScript && document.currentScript.closest('.jj');
    if (!root) { root = document.querySelector('.jj'); }
    var rec = root && root.querySelector('.jj-rec');
    if (!rec) { return; }

    var tabs = Array.prototype.slice.call(rec.querySelectorAll('[data-jj-tab]'));
    var track = rec.querySelector('.jj-rec__track');
    var progress = rec.querySelector('[data-jj-progress]');
    var prevBtn = rec.querySelector('[data-jj-prev]');
    var nextBtn = rec.querySelector('[data-jj-next]');
    if (!track || !progress) { return; }

    var current = 'food';
    var page = 0;

    function perView() {
      if (window.matchMedia('(max-width: 600px)').matches) { return 1; }
      if (window.matchMedia('(max-width: 1100px)').matches) { return 2; }
      return 3;
    }

    function visibleCards() {
      return Array.prototype.slice.call(track.children).filter(function (c) {
        return c.getAttribute('data-jj-cat') === current;
      });
    }

    function pageCount() {
      var n = visibleCards().length;
      return Math.max(1, Math.ceil(n / perView()));
    }

    function buildProgress() {
      var total = pageCount();
      progress.innerHTML = '';
      for (var i = 0; i < total; i++) {
        var seg = document.createElement('span');
        seg.className = 'jj-progress__seg' + (i === page ? ' jj-progress__seg--active' : '');
        (function (idx) {
          seg.addEventListener('click', function () { goTo(idx); });
        })(i);
        seg.style.cursor = 'pointer';
        progress.appendChild(seg);
      }
    }

    function render() {
      // Toggle which category is shown.
      Array.prototype.forEach.call(track.children, function (c) {
        c.hidden = c.getAttribute('data-jj-cat') !== current;
      });

      var total = pageCount();
      if (page > total - 1) { page = total - 1; }
      if (page < 0) { page = 0; }

      // A "page" shifts the track by one full viewport width plus the gap
      // that sits between the last card of one page and the first of the next.
      var viewport = track.parentElement;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      var step = (viewport ? viewport.clientWidth : 0) + gap;
      track.style.transform = 'translateX(' + (page * -step) + 'px)';

      buildProgress();

      if (prevBtn) { prevBtn.disabled = page === 0; }
      if (nextBtn) { nextBtn.disabled = page >= total - 1; }
    }

    function goTo(idx) { page = idx; render(); }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var next = tab.getAttribute('data-jj-tab');
        if (next === current) { return; }
        current = next;
        page = 0;
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('jj-tab--active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        render();
      });
    });

    if (prevBtn) { prevBtn.addEventListener('click', function () { goTo(page - 1); }); }
    if (nextBtn) { nextBtn.addEventListener('click', function () { goTo(page + 1); }); }

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(render, 150);
    });

    render();
  })();

  (function () {
    var root = document.currentScript && document.currentScript.closest('.jj');
    if (!root) { root = document.querySelector('.jj'); }
    var thumbsWrap = root && root.querySelector('[data-jj-thumbs]');
    if (!thumbsWrap) { return; }

    var thumbs = Array.prototype.slice.call(thumbsWrap.querySelectorAll('[data-jj-thumb]'));
    var centerImg = root.querySelector('[data-jj-center-img]');
    var centerName = root.querySelector('[data-jj-center-name]');
    var centerPrice = root.querySelector('[data-jj-center-price]');
    var centerDesc = root.querySelector('[data-jj-center-desc]');

    function select(thumb) {
      thumbs.forEach(function (t) {
        var active = t === thumb;
        t.classList.toggle('jj-thumb--solid', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      var name = thumb.getAttribute('data-jj-name');
      var price = thumb.getAttribute('data-jj-price');
      var desc = thumb.getAttribute('data-jj-desc');
      var img = thumb.getAttribute('data-jj-img');

      if (centerImg && img) { centerImg.src = img; centerImg.alt = name || ''; }
      if (centerName && name) { centerName.textContent = name; }
      if (centerPrice && price) { centerPrice.textContent = price; }
      if (centerDesc && desc) { centerDesc.textContent = desc; }
    }

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () { select(thumb); });
    });
  })();

  (function () {
    var root = document.currentScript && document.currentScript.closest('.jj');
    if (!root) { root = document.querySelector('.jj'); }
    var section = root && root.querySelector('.jj-category');
    if (!section) { return; }

    var tabs = Array.prototype.slice.call(section.querySelectorAll('[data-jj-cat-tab]'));
    var slides = Array.prototype.slice.call(section.querySelectorAll('[data-jj-cat-slide]'));
    var prevBtn = section.querySelector('[data-jj-cat-prev]');
    var nextBtn = section.querySelector('[data-jj-cat-next]');
    if (!tabs.length || !slides.length) { return; }

    var current = null;
    var index = 0;

    function slidesFor(cat) {
      return slides.filter(function (s) { return s.getAttribute('data-jj-cat') === cat; });
    }

    function render() {
      var active = slidesFor(current);

      slides.forEach(function (s) { s.hidden = true; });
      if (active.length) {
        if (index >= active.length) { index = 0; }
        if (index < 0) { index = active.length - 1; }
        active[index].hidden = false;
      }

      tabs.forEach(function (t) {
        var on = t.getAttribute('data-jj-cat-tab') === current;
        t.classList.toggle('jj-cat-cell--active', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      var single = active.length <= 1;
      if (prevBtn) { prevBtn.disabled = single; }
      if (nextBtn) { nextBtn.disabled = single; }
    }

    function step(delta) {
      var active = slidesFor(current);
      if (active.length < 2) { return; }
      index = (index + delta + active.length) % active.length;
      render();
    }

    tabs.forEach(function (tab) {
      // Disable tabs that have no products yet.
      var has = slidesFor(tab.getAttribute('data-jj-cat-tab')).length > 0;
      tab.disabled = !has;
      tab.addEventListener('click', function () {
        var next = tab.getAttribute('data-jj-cat-tab');
        if (next === current || !slidesFor(next).length) { return; }
        current = next;
        index = 0;
        render();
      });
    });

    if (prevBtn) { prevBtn.addEventListener('click', function () { step(-1); }); }
    if (nextBtn) { nextBtn.addEventListener('click', function () { step(1); }); }

    // Start on the first tab that actually has products.
    var firstWithProducts = tabs.filter(function (t) {
      return slidesFor(t.getAttribute('data-jj-cat-tab')).length > 0;
    })[0];
    current = firstWithProducts
      ? firstWithProducts.getAttribute('data-jj-cat-tab')
      : tabs[0].getAttribute('data-jj-cat-tab');
    render();
  })();

  (function () {
    var root = document.currentScript && document.currentScript.closest('.jj');
    if (!root) { root = document.querySelector('.jj'); }
    var body = root && root.querySelector('[data-jj-testimonial]');
    if (!body) { return; }

    var slides = Array.prototype.slice.call(body.querySelectorAll('[data-jj-slide]'));
    var authorOut = body.querySelector('[data-jj-author-out]');
    var prevBtn = body.querySelector('.jj-btn-circle--flip');
    var nextBtn = body.querySelector('.jj-nav-pair .jj-btn-circle:not(.jj-btn-circle--flip)');
    if (slides.length < 2) { return; }

    var index = 0;

    function render() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === index);
      });
      if (authorOut) {
        authorOut.textContent = slides[index].getAttribute('data-jj-author') || '';
      }
    }

    function step(dir) {
      index = (index + dir + slides.length) % slides.length;
      render();
    }

    if (prevBtn) { prevBtn.addEventListener('click', function () { step(-1); }); }
    if (nextBtn) { nextBtn.addEventListener('click', function () { step(1); }); }

    render();
  })();

  (function () {
    var root = document.currentScript && document.currentScript.closest('.jj');
    if (!root) { root = document.querySelector('.jj'); }
    var list = root && root.querySelector('[data-jj-faq]');
    if (!list) { return; }

    var items = Array.prototype.slice.call(list.querySelectorAll('.jj-faq__item'));
    if (!items.length) { return; }

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function panelOf(item) { return item.querySelector('.jj-faq__panel'); }

    // Prime any pre-opened item to its natural height once transitions are on.
    list.classList.add('jj-faq--ready');
    items.forEach(function (item) {
      var panel = panelOf(item);
      if (panel) { panel.style.height = item.open ? 'auto' : '0px'; }
    });

    function expand(item) {
      var panel = panelOf(item);
      item.open = true;
      if (!panel) { return; }
      if (reduce) { panel.style.height = 'auto'; return; }
      panel.style.height = '0px';
      // Force reflow so the browser registers the starting height.
      void panel.offsetHeight;
      panel.style.height = panel.scrollHeight + 'px';
      panel.addEventListener('transitionend', function onEnd(e) {
        if (e.propertyName !== 'height') { return; }
        panel.style.height = 'auto';
        panel.removeEventListener('transitionend', onEnd);
      });
    }

    function collapse(item, done) {
      var panel = panelOf(item);
      if (!panel) { item.open = false; if (done) { done(); } return; }
      if (reduce) { panel.style.height = '0px'; item.open = false; if (done) { done(); } return; }
      panel.style.height = panel.scrollHeight + 'px';
      void panel.offsetHeight;
      panel.style.height = '0px';
      panel.addEventListener('transitionend', function onEnd(e) {
        if (e.propertyName !== 'height') { return; }
        item.open = false;
        panel.removeEventListener('transitionend', onEnd);
        if (done) { done(); }
      });
    }

    items.forEach(function (item) {
      var summary = item.querySelector('summary');
      if (!summary) { return; }
      summary.addEventListener('click', function (e) {
        e.preventDefault();
        if (item.open) {
          collapse(item);
          return;
        }
        // Single active: close any currently open item, then open this one.
        var openItem = items.filter(function (i) { return i.open && i !== item; })[0];
        if (openItem) {
          collapse(openItem, function () { expand(item); });
        } else {
          expand(item);
        }
      });
    });
  })();`,
        }}
      />
    </div>
  );
}

function JanjiJiwaFooterGroupFooter() {
  return (
    <div
      id="shopify-section-janji-jiwa-footer-group__footer"
      className="shopify-section jj-site-footer"
    >
      <div className="jj">
        <footer className="jj-footer jj-section">
          <div className="jj-footer__inner">
            <div className="jj-footer__top">
              <img
                className="jj-footer__logo"
                src="/showcase-assets/janji-jiwa-footer-logo.png"
                alt="Janji Jiwa"
                width="480"
                height="160"
                loading="lazy"
                decoding="async"
              />
              <div className="jj-footer__contact">
                <div>
                  <h4>{'Location'}</h4>
                  <p>
                    {
                      'Jl. Kedoya Raya No.2 Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11520'
                    }
                  </p>
                </div>
                <div>
                  <h4>{'Email'}</h4>
                  <p>
                    <a href="mailto:info@jiwagroup.com">
                      {'info@jiwagroup.com'}
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="jj-footer__main">
              <div className="jj-subscribe">
                <form
                  method="post"
                  action="#MainContent"
                  data-preview-form="customer"
                  className="jj-subscribe__form"
                >
                  <input
                    type="hidden"
                    name="contact[tags]"
                    defaultValue="newsletter"
                  />
                  <input
                    type="email"
                    name="contact[email]"
                    placeholder="Email"
                    aria-label="Email"
                    required
                  />
                  <button
                    className="jj-subscribe__btn"
                    type="submit"
                    aria-label="Subscribe"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      width="32"
                      height="32"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </form>
                <div className="jj-subscribe__word">{'Subscribe'}</div>
              </div>
              <div className="jj-footer__cols">
                <div>
                  <h5>{'Quick Menu'}</h5>
                  <ul>
                    <li>
                      <a href="#">{'product'}</a>
                    </li>
                    <li>
                      <a href="#">{'brand'}</a>
                    </li>
                    <li>
                      <a href="#">{'partnership'}</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5>{'Resource'}</h5>
                  <ul>
                    <li>
                      <a href="#">{'Blog'}</a>
                    </li>
                    <li>
                      <a href="#">{'Reports'}</a>
                    </li>
                    <li>
                      <a href="#">{'Case Studies'}</a>
                    </li>
                    <li>
                      <a href="#">{'FAQs'}</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5>{'Company'}</h5>
                  <ul>
                    <li>
                      <a href="#">{'About Us'}</a>
                    </li>
                    <li>
                      <a href="#">{'Leadership'}</a>
                    </li>
                    <li>
                      <a href="#">{'Career'}</a>
                    </li>
                    <li>
                      <a href="#">{'Press Release'}</a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5>{'Social Media'}</h5>
                  <div className="jj-socials">
                    <a href="#" aria-label="Facebook">
                      <svg
                        className="jj-icon"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        stroke="none"
                      >
                        <path d="M14 9h3V5h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1Z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="Twitter">
                      <svg
                        className="jj-icon"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        stroke="none"
                      >
                        <path d="M22 5.8c-.7.3-1.5.6-2.3.7a4 4 0 0 0 1.8-2.2c-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.8 3.6A11.3 11.3 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5a4 4 0 0 0 3.2 3.9c-.5.2-1.1.2-1.7.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 17.5a11.3 11.3 0 0 0 17.4-9.5v-.5c.8-.6 1.4-1.3 2-2.1Z" />
                      </svg>
                    </a>
                    <a href="#" aria-label="Instagram">
                      <svg className="jj-icon" viewBox="0 0 24 24">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="1"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="jj-footer__bar">
                <a href="#">{'Privacy Policy'}</a>
                <span>{'©Copyright 2026'}</span>
                <a href="#">{'Terms Of Use'}</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
