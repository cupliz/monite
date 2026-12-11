export const title = 'Beauty Brand – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead({
  canonical = 'https://monite.id/beauty-brand',
  pageTitle = 'Beauty Brand',
} = {}) {
  return (
    <>
      <link rel="canonical" href={canonical} />
      <link rel="stylesheet" href="/showcase-assets/beauty-brand.css" />
      <meta
        name="description"
        content="BRAND homepage. Shop Product A, the bundle, and individual items. Placeholder copy, images, and prices."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content="Website design showcase" />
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
      <BrandHeaderGroupAnnouncement />
      <BrandHeaderGroupHeader />
      <main id="MainContent" role="main">
        <BeautyBrandHero />
        <BeautyBrandPress />
        <BeautyBrandShop />
        <BeautyBrandFeature />
        <BeautyBrandHow />
        <BeautyBrandCompare />
        <BeautyBrandReviews />
        <BeautyBrandStats />
        <BeautyBrandFaq />
      </main>
      <BrandFooterGroupFooter />
    </>
  );
}

function BrandHeaderGroupAnnouncement() {
  return (
    <div
      id="shopify-section-brand-header-group__announcement"
      className="shopify-section bb-announcement"
    >
      <div className="bb" id="top">
        <div className="bb-announce">
          <p>
            <span className="">{'Free 2-day shipping'}</span>
            <span className="bb-ann__sep" aria-hidden="true">
              {'·'}
            </span>
            <span className="">{'Trial / returns message*'}</span>
            <span className="bb-ann__sep bb-ann__wide" aria-hidden="true">
              {'·'}
            </span>
            <span className="bb-ann__wide">{'Warranty message*'}</span>
            <span className="bb-ann__sep bb-ann__wide" aria-hidden="true">
              {'·'}
            </span>
            <span className="bb-ann__wide">{'Pay over time'}</span>
            <span className="bb-chip">{'Terms placeholder'}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function BrandHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-brand-header-group__header"
      className="shopify-section bb-header-section"
    >
      <div className="bb">
        <header className="bb-header">
          <div className="bb-wrap bb-header__bar">
            <a className="bb-logo" href="#top">
              <small>{'Logo placeholder'}</small>
              <span className="bb-wordmark">{'BRAND'}</span>
            </a>
            <nav className="bb-nav" aria-label="Primary">
              <a href="#product-a">{'Product A'}</a>
              <a href="#product-c">{'Product B'}</a>
              <a href="#product-c">{'Product C'}</a>
              <a href="#bundle">{'Bundle'}</a>
              <a href="#how">{'How it works'}</a>
              <a href="#reviews">{'Reviews'}</a>
            </nav>
            <div className="bb-tools">
              <a className="bb-tools__desk" href="/search">
                {'Search'}
              </a>
              <a className="bb-tools__desk" href="/account/login">
                {'Account'}
              </a>
              <a href="/cart">{'Bag (0)'}</a>
              <details className="bb-nav-toggle">
                <summary aria-label="Menu">
                  <span className="bb-burger" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </summary>
                <div className="bb-nav-toggle__panel">
                  <a href="#product-a">{'Product A'}</a>
                  <a href="#product-c">{'Product B'}</a>
                  <a href="#product-c">{'Product C'}</a>
                  <a href="#bundle">{'Bundle'}</a>
                  <a href="#how">{'How it works'}</a>
                  <a href="#reviews">{'Reviews'}</a>
                  <a href="/search">{'Search'}</a>
                  <a href="/account/login">{'Account'}</a>
                </div>
              </details>
            </div>
          </div>
        </header>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `if (!window.bbBound) {
    window.bbBound = true;
    document.addEventListener('click', function (event) {
      var link = event.target.closest('.bb-nav-toggle a');
      if (!link) return;
      var menu = link.closest('details');
      if (menu) menu.removeAttribute('open');
    });
    document.addEventListener('submit', function (event) {
      var form = event.target.closest('.bb-news');
      if (!form) return;
      event.preventDefault();
      var input = form.querySelector('input');
      if (!input) return;
      input.value = '';
      var next = form.getAttribute('data-success');
      if (next) input.placeholder = next;
    });
  }`,
        }}
      />
    </div>
  );
}

function BeautyBrandHero() {
  return (
    <div
      id="shopify-section-beauty-brand__hero"
      className="shopify-section bb-hero-section"
    >
      <svg
        className="bb-sprite"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <symbol id="bb-star-beauty-brand__hero" viewBox="0 0 16 16">
          <path d="M8 1.15 9.85 5.7l4.85.5-3.7 3.2 1.12 4.7L8 11.55 3.88 14.1 5 9.4 1.3 6.2l4.85-.5L8 1.15Z" />
        </symbol>
      </svg>
      <div className="bb">
        <section className="bb-hero" aria-labelledby="bb-h-beauty-brand__hero">
          <div className="bb-wrap bb-hero__grid">
            <div>
              <p className="bb-eyebrow">{'Eyebrow text placeholder'}</p>
              <h1 id="bb-h-beauty-brand__hero">
                {'Hero headline'}
                <br />
                {' placeholder.'}
              </h1>
              <p className="bb-hero__lead">
                {'Hero subheadline placeholder: one or two sentences'}
                <br />
                {' describing the brand promise.'}
              </p>
              <div className="bb-actions">
                <a className="bb-btn bb-btn--fill" href="#product-a">
                  {'Shop Product A'}
                </a>
                <a className="bb-btn bb-btn--line" href="#bundle">
                  {'Shop the Bundle'}
                </a>
              </div>
              <p className="bb-trust">
                <span>
                  <span className="bb-stars" aria-label="5 stars">
                    <svg className="bb-star" aria-hidden="true">
                      <use href="#bb-star-beauty-brand__hero" />
                    </svg>
                    <svg className="bb-star" aria-hidden="true">
                      <use href="#bb-star-beauty-brand__hero" />
                    </svg>
                    <svg className="bb-star" aria-hidden="true">
                      <use href="#bb-star-beauty-brand__hero" />
                    </svg>
                    <svg className="bb-star" aria-hidden="true">
                      <use href="#bb-star-beauty-brand__hero" />
                    </svg>
                    <svg className="bb-star" aria-hidden="true">
                      <use href="#bb-star-beauty-brand__hero" />
                    </svg>
                  </span>
                  {' Reviews '}
                </span>
                <span>
                  <i className="bb-diamond" aria-hidden="true" />
                  {' Trial / returns* '}
                </span>
                <span>
                  <i className="bb-diamond" aria-hidden="true" />
                  {' Warranty* '}
                </span>
                <span>
                  <i className="bb-diamond" aria-hidden="true" />
                  {' Free returns '}
                </span>
              </p>
            </div>
            <div
              className="bb-ph bb-ph--blush bb-hero__media"
              role="img"
              aria-label="Homepage hero image placeholder"
            >
              <span>
                {'Placeholder image'}
                <br />
                {' Homepage hero image / short video loop'}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandPress() {
  return (
    <div
      id="shopify-section-beauty-brand__press"
      className="shopify-section bb-press-section"
    >
      <div className="bb">
        <section className="bb-press" aria-label="Press">
          <div className="bb-wrap bb-press__row">
            <p className="bb-press__label">
              {'Press / creator logos row — placeholder'}
            </p>
            <div className="bb-press__logos" aria-hidden="true">
              <span>{'PRESS'}</span>
              <span>{'PRESS'}</span>
              <span>{'PRESS'}</span>
              <span>{'PRESS'}</span>
              <span>{'PRESS'}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandShop() {
  return (
    <div
      id="shopify-section-beauty-brand__shop"
      className="shopify-section bb-shop-section"
    >
      <div className="bb">
        <section
          className="bb-shop"
          id="shop"
          aria-labelledby="bb-h-beauty-brand__shop"
        >
          <div className="bb-wrap">
            <div className="bb-shop__head">
              <div>
                <p className="bb-eyebrow">{'Shop'}</p>
                <h2 id="bb-h-beauty-brand__shop">
                  {'Section headline placeholder.'}
                </h2>
              </div>
              <a className="bb-btn bb-btn--line bb-btn--slim" href="#how">
                {'Secondary link →'}
              </a>
            </div>
            <div className="bb-products">
              <article className="bb-card" id="product-a">
                <div
                  className="bb-ph bb-ph--blush"
                  role="img"
                  aria-label="Product A image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Product A card image'}
                  </span>
                </div>
                <div className="bb-card__body">
                  <span className="bb-badge bb-badge--dark">{'Flagship'}</span>
                  <h3>{'Product A'}</h3>
                  <p className="bb-card__desc">
                    {'Short product descriptor placeholder'}
                  </p>
                  <p className="bb-price">
                    {' $XXX '}
                    <span className="bb-chip">{'Price placeholder'}</span>
                  </p>
                  <p className="bb-price-sub">
                    {' or from $XX/mo '}
                    <span className="bb-chip">{'Placeholder'}</span>
                  </p>
                </div>
              </article>
              <article className="bb-card" id="bundle">
                <div
                  className="bb-ph bb-ph--blush"
                  role="img"
                  aria-label="Bundle image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Bundle (Product B + C) card image'}
                  </span>
                </div>
                <div className="bb-card__body">
                  <span className="bb-badge">{'Best value'}</span>
                  <h3>{'Bundle (Product B + C)'}</h3>
                  <p className="bb-card__desc">
                    {'Short bundle descriptor placeholder'}
                  </p>
                  <p className="bb-price">
                    {' $XXX '}
                    <span className="bb-chip">{'Price placeholder'}</span>
                  </p>
                  <p className="bb-price-sub">
                    {' or from $XX/mo '}
                    <span className="bb-chip">{'Placeholder'}</span>
                  </p>
                </div>
              </article>
              <article className="bb-card" id="product-c">
                <div
                  className="bb-ph bb-ph--blush"
                  role="img"
                  aria-label="Product B and Product C image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Product B / Product C card image'}
                  </span>
                </div>
                <div className="bb-card__body">
                  <span className="bb-badge">{'Individual items'}</span>
                  <h3>{'Product B & Product C'}</h3>
                  <p className="bb-card__desc">
                    {'Buy separately — descriptor placeholder'}
                  </p>
                  <p className="bb-price">
                    {' From $XXX '}
                    <span className="bb-chip">{'PH'}</span>
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandFeature() {
  return (
    <div
      id="shopify-section-beauty-brand__feature"
      className="shopify-section bb-feature-section"
    >
      <div className="bb">
        <section
          className="bb-feature"
          aria-labelledby="bb-h-beauty-brand__feature"
        >
          <div className="bb-wrap bb-feature__grid">
            <div
              className="bb-ph bb-ph--blush"
              role="img"
              aria-label="Product A feature image placeholder"
            >
              <span>
                {'Placeholder image'}
                <br />
                {' Product A feature / exploded-view image'}
              </span>
            </div>
            <div>
              <p className="bb-eyebrow">{'Feature section eyebrow'}</p>
              <h2 id="bb-h-beauty-brand__feature">
                {'Feature section headline'}
                <br />
                {' placeholder.'}
              </h2>
              <ul className="bb-concerns">
                <li>
                  <b>{'01'}</b>
                  <div>
                    <strong>{'Customer concern 1'}</strong>
                    <p>
                      {
                        'How the product addresses it, one sentence placeholder.'
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <b>{'02'}</b>
                  <div>
                    <strong>{'Customer concern 2'}</strong>
                    <p>
                      {
                        'How the product addresses it, one sentence placeholder.'
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <b>{'03'}</b>
                  <div>
                    <strong>{'Customer concern 3'}</strong>
                    <p>
                      {
                        'How the product addresses it, one sentence placeholder.'
                      }
                    </p>
                  </div>
                </li>
                <li>
                  <b>{'04'}</b>
                  <div>
                    <strong>{'Customer concern 4'}</strong>
                    <p>
                      {
                        'How the product addresses it, one sentence placeholder.'
                      }
                    </p>
                  </div>
                </li>
              </ul>
              <a className="bb-btn bb-btn--fill" href="#product-a">
                {'Shop Product A'}
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandHow() {
  return (
    <div
      id="shopify-section-beauty-brand__how"
      className="shopify-section bb-how-section"
    >
      <div className="bb">
        <section
          className="bb-how"
          id="how"
          aria-labelledby="bb-h-beauty-brand__how"
        >
          <div className="bb-wrap">
            <p className="bb-eyebrow">{'How it works'}</p>
            <h2 id="bb-h-beauty-brand__how">
              {'Three-step section headline.'}
            </h2>
            <div className="bb-steps">
              <article>
                <div
                  className="bb-ph"
                  role="img"
                  aria-label="Step 1 image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Step 1 image'}
                  </span>
                </div>
                <h3>{'Step 1 headline'}</h3>
                <p>{'Short supporting sentence placeholder.'}</p>
              </article>
              <article>
                <div
                  className="bb-ph bb-ph--blush"
                  role="img"
                  aria-label="Step 2 image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Step 2 image'}
                  </span>
                </div>
                <h3>{'Step 2 headline'}</h3>
                <p>{'Short supporting sentence placeholder.'}</p>
              </article>
              <article>
                <div
                  className="bb-ph"
                  role="img"
                  aria-label="Step 3 image placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Step 3 image'}
                  </span>
                </div>
                <h3>{'Step 3 headline'}</h3>
                <p>{'Short supporting sentence placeholder.'}</p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandCompare() {
  return (
    <div
      id="shopify-section-beauty-brand__compare"
      className="shopify-section bb-compare-section"
    >
      <div className="bb">
        <section
          className="bb-compare"
          id="compare"
          aria-labelledby="bb-h-beauty-brand__compare"
        >
          <div className="bb-wrap">
            <p className="bb-eyebrow">{'Compare'}</p>
            <h2 id="bb-h-beauty-brand__compare">
              {'Comparison table headline'}
            </h2>
            <div className="bb-table-wrap">
              <table className="bb-table">
                <thead>
                  <tr>
                    <th scope="col" />
                    <th className="is-brand" scope="col">
                      {'Brand product A'}
                    </th>
                    <th scope="col">{'Alternative 1'}</th>
                    <th scope="col">{'Alternative 2'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">{'Comparison row 1'}</th>
                    <td className="is-brand">{' Value '}</td>
                    <td>{'Value'}</td>
                    <td>{'Value'}</td>
                  </tr>
                  <tr>
                    <th scope="row">{'Comparison row 2'}</th>
                    <td className="is-brand">{' Value '}</td>
                    <td>{'Value'}</td>
                    <td>{'Value'}</td>
                  </tr>
                  <tr>
                    <th scope="row">{'Comparison row 3'}</th>
                    <td className="is-brand">{' Value '}</td>
                    <td>{'Value'}</td>
                    <td>{'Value'}</td>
                  </tr>
                  <tr>
                    <th scope="row">{'Comparison row 4'}</th>
                    <td className="is-brand">{' Value '}</td>
                    <td>{'Value'}</td>
                    <td>{'Value'}</td>
                  </tr>
                  <tr>
                    <th scope="row">{'Comparison row 5'}</th>
                    <td className="is-brand">{' Value '}</td>
                    <td>{'Value'}</td>
                    <td>{'Value'}</td>
                  </tr>
                  <tr>
                    <th scope="row">{'Price'}</th>
                    <td className="is-brand">
                      {' $XXX '}
                      <span className="bb-chip">{'Placeholder'}</span>
                    </td>
                    <td>{'$XXX'}</td>
                    <td>{'$XXX'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="bb-note">
              {'Comparison content supplied by client.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandReviews() {
  return (
    <div
      id="shopify-section-beauty-brand__reviews"
      className="shopify-section bb-reviews-section"
    >
      <svg
        className="bb-sprite"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <symbol id="bb-star-beauty-brand__reviews" viewBox="0 0 16 16">
          <path d="M8 1.15 9.85 5.7l4.85.5-3.7 3.2 1.12 4.7L8 11.55 3.88 14.1 5 9.4 1.3 6.2l4.85-.5L8 1.15Z" />
        </symbol>
      </svg>
      <div className="bb">
        <section
          className="bb-reviews"
          id="reviews"
          aria-labelledby="bb-h-beauty-brand__reviews"
        >
          <div className="bb-wrap">
            <div className="bb-reviews__head">
              <div>
                <p className="bb-eyebrow">{'Reviews'}</p>
                <h2 id="bb-h-beauty-brand__reviews">
                  {'Reviews section headline'}
                </h2>
              </div>
              <span className="bb-app-pill">
                {'Reviews app block (Judge.me)'}
              </span>
            </div>
            <div className="bb-reviews__grid">
              <article className="bb-review">
                <p className="bb-stars" aria-label="5 stars">
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                </p>
                <h3>{'"Review headline placeholder"'}</h3>
                <p className="bb-review__text">
                  {'Verified-buyer review text placeholder.'}
                </p>
                <p className="bb-who">
                  <strong>{'Customer name'}</strong>
                  {' · Product A '}
                </p>
              </article>
              <article className="bb-review bb-review--photo">
                <div
                  className="bb-ph"
                  role="img"
                  aria-label="Customer photo placeholder"
                >
                  <span>
                    {'Placeholder image'}
                    <br />
                    {' Customer photo / video'}
                  </span>
                </div>
                <p className="bb-who">
                  <strong>{'Customer name'}</strong>
                  {' · Bundle '}
                </p>
              </article>
              <article className="bb-review">
                <p className="bb-stars" aria-label="4 stars">
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                  <svg className="bb-star bb-star--empty" aria-hidden="true">
                    <use href="#bb-star-beauty-brand__reviews" />
                  </svg>
                </p>
                <h3>{'"Review headline placeholder"'}</h3>
                <p className="bb-review__text">
                  {'Mixed ratings displayed as received.'}
                </p>
                <p className="bb-who">
                  <strong>{'Customer name'}</strong>
                  {' · Product A '}
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandStats() {
  return (
    <div
      id="shopify-section-beauty-brand__stats"
      className="shopify-section bb-stats-section"
    >
      <div className="bb">
        <section className="bb-stats" aria-label="Trust stats">
          <div className="bb-wrap bb-stats__grid">
            <p>
              <strong>{'XX'}</strong>
              <span>{'Trust stat 1 label*'}</span>
            </p>
            <p>
              <strong>{'XX'}</strong>
              <span>{'Trust stat 2 label*'}</span>
            </p>
            <p>
              <strong>{'XX'}</strong>
              <span>{'Trust stat 3 label*'}</span>
            </p>
            <p>
              <strong>{'XX'}</strong>
              <span>{'Trust stat 4 label*'}</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function BeautyBrandFaq() {
  return (
    <div
      id="shopify-section-beauty-brand__faq"
      className="shopify-section bb-faq-section"
    >
      <div className="bb">
        <section
          className="bb-faq"
          id="faq"
          aria-labelledby="bb-h-beauty-brand__faq"
        >
          <div className="bb-wrap bb-faq__grid">
            <div>
              <p className="bb-eyebrow">{'Questions'}</p>
              <h2 id="bb-h-beauty-brand__faq">{'FAQ headline'}</h2>
              <p className="bb-faq__lead">
                {'Supporting text placeholder. Link to chat.'}
              </p>
              <a className="bb-btn bb-btn--line" href="#faq">
                {'Chat with us'}
              </a>
            </div>
            <div className="bb-acc">
              <details>
                <summary>
                  {'FAQ question 1 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
              <details>
                <summary>
                  {'FAQ question 2 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
              <details>
                <summary>
                  {'FAQ question 3 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
              <details>
                <summary>
                  {'FAQ question 4 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
              <details>
                <summary>
                  {'FAQ question 5 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
              <details>
                <summary>
                  {'FAQ question 6 placeholder? '}
                  <span className="bb-plus" aria-hidden="true" />
                </summary>
                <p>{'Answer placeholder. Copy supplied by client.'}</p>
              </details>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BrandFooterGroupFooter() {
  return (
    <div
      id="shopify-section-brand-footer-group__footer"
      className="shopify-section bb-footer-section"
    >
      <div className="bb">
        <footer className="bb-footer">
          <div className="bb-wrap">
            <div className="bb-footer__grid">
              <div>
                <span className="bb-wordmark">{'BRAND'}</span>
                <p className="bb-footer__tag">{'Brand tagline placeholder.'}</p>
                <p className="bb-footer__note">
                  {'Newsletter sign-up message'}
                </p>
                <form className="bb-news" data-success="You are on the list">
                  <label
                    className="bb-sr"
                    htmlFor="bb-email-brand-footer-group__footer"
                  >
                    {'Email address'}
                  </label>
                  <input
                    id="bb-email-brand-footer-group__footer"
                    type="email"
                    name="email"
                    placeholder="Email address →"
                    autoComplete="email"
                    required
                  />
                </form>
              </div>
              <div>
                <h2>{'Shop'}</h2>
                <ul>
                  <li>
                    <a href="#product-a">{'Product A'}</a>
                  </li>
                  <li>
                    <a href="#product-c">{'Product B'}</a>
                  </li>
                  <li>
                    <a href="#product-c">{'Product C'}</a>
                  </li>
                  <li>
                    <a href="#bundle">{'Bundle (Product B + C)'}</a>
                  </li>
                  <li>
                    <a href="#shop">{'Accessories'}</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2>{'Learn'}</h2>
                <ul>
                  <li>
                    <a href="#how">{'How it works'}</a>
                  </li>
                  <li>
                    <a href="#compare">{'Specs'}</a>
                  </li>
                  <li>
                    <a href="#reviews">{'Journal'}</a>
                  </li>
                </ul>
              </div>
              <div>
                <h2>{'Help'}</h2>
                <ul>
                  <li>
                    <a href="#faq">{'Shipping & returns'}</a>
                  </li>
                  <li>
                    <a href="#faq">{'Trial'}</a>
                  </li>
                  <li>
                    <a href="#faq">{'Warranty'}</a>
                  </li>
                  <li>
                    <a href="#faq">{'Wholesale'}</a>
                  </li>
                  <li>
                    <a href="#faq">{'Contact'}</a>
                  </li>
                </ul>
              </div>
            </div>
            <p className="bb-legal">
              {
                'LEGAL DISCLAIMER PLACEHOLDER — text supplied by client. *Trial, warranty and financing terms are placeholders. All prices shown are placeholders.'
              }
            </p>
          </div>
        </footer>
        <p className="bb-mock">
          {'MOCKUP · PLACEHOLDER IMAGES, COPY & PRICES'}
        </p>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `if (!window.bbBound) {
    window.bbBound = true;
    document.addEventListener('click', function (event) {
      var link = event.target.closest('.bb-nav-toggle a');
      if (!link) return;
      var menu = link.closest('details');
      if (menu) menu.removeAttribute('open');
    });
    document.addEventListener('submit', function (event) {
      var form = event.target.closest('.bb-news');
      if (!form) return;
      event.preventDefault();
      var input = form.querySelector('input');
      if (!input) return;
      input.value = '';
      var next = form.getAttribute('data-success');
      if (next) input.placeholder = next;
    });
  }`,
        }}
      />
    </div>
  );
}
