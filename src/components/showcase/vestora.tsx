import type { CSSProperties } from 'react';

export const title = 'Vestora – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/vestora" />
      <meta
        name="description"
        content="A finance landing page for spend management, banking, and business finance products."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/vestora" />
      <meta property="og:title" content="Vestora" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Vestora" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <link
        rel="preload"
        as="image"
        href="/showcase-assets/vestora-hero.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/vestora-inter.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/vestora.css" />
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
      <script src="/showcase-assets/vestora.js" defer />
      <main id="MainContent" role="main">
        <VestoraMain />
      </main>
    </>
  );
}

function VestoraMain() {
  return (
    <div id="shopify-section-vestora__main" className="shopify-section vestora">
      <section className="hero" id="hero">
        <img
          className="cover-image hero__image"
          src="/showcase-assets/vestora-hero.webp"
          alt="Contemporary Vestora home"
          width="1024"
          height="569"
          fetchPriority="high"
        />
        <div className="image-shade" />
        <nav
          className="nav frame-width"
          aria-label="Primary"
          data-reveal="preserve-transform"
        >
          <a className="brand" aria-label="Vestora home" href="#hero">
            <img
              src="/showcase-assets/vestora-logo-mark.svg"
              alt=""
              width="32"
              height="40"
            />
            <span>{'Vestora'}</span>
          </a>
          <div className="nav__right">
            <div className="nav__links">
              <a href="#hero">{'Home'}</a>
              <a href="#works">{'Solutions'}</a>
              <a href="#works">{'How It Works'}</a>
              <a href="#about">{'What You Get'}</a>
            </div>
            <a className="pill-button" href="#cta">
              {' Join Now'}
              <img
                className="asset-arrow"
                aria-hidden="true"
                src="/showcase-assets/vestora-arrow-light.svg"
                alt=""
                width="16"
                height="16"
              />
            </a>
          </div>
          <button
            className="nav__menu-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded="false"
            aria-controls="vestora-menu-vestora__main"
            data-vestora-menu-open=""
          >
            <span />
            <span />
          </button>
        </nav>
        <dialog
          className="mobile-menu"
          id="vestora-menu-vestora__main"
          aria-label="Mobile navigation"
          data-vestora-menu=""
        >
          <div className="mobile-menu__head">
            <a
              className="brand"
              aria-label="Vestora home"
              href="#hero"
              data-vestora-menu-close=""
            >
              <img
                src="/showcase-assets/vestora-logo-mark.svg"
                alt=""
                width="32"
                height="40"
              />
              <span>{'Vestora'}</span>
            </a>
            <button
              className="mobile-menu__close"
              type="button"
              aria-label="Close menu"
              data-vestora-menu-close=""
            >
              <span />
              <span />
            </button>
          </div>
          <div className="mobile-menu__content">
            <div className="mobile-menu__links">
              <a href="#hero" data-vestora-menu-close="">
                {'Home'}
              </a>
              <a href="#works" data-vestora-menu-close="">
                {'Solutions'}
              </a>
              <a href="#works" data-vestora-menu-close="">
                {'How It Works'}
              </a>
              <a href="#about" data-vestora-menu-close="">
                {'What You Get'}
              </a>
            </div>
            <a
              className="mobile-menu__cta"
              href="#cta"
              data-vestora-menu-close=""
            >
              {' Join Now '}
              <img
                className="asset-arrow"
                aria-hidden="true"
                src="/showcase-assets/vestora-arrow-light.svg"
                alt=""
                width="16"
                height="16"
              />
            </a>
          </div>
        </dialog>
        <div
          className="hero__headline frame-width"
          data-reveal="preserve-transform"
        >
          <div className="icon-badge">
            <img
              aria-hidden="true"
              src="/showcase-assets/vestora-badge-ai.svg"
              alt=""
              width="10"
              height="12"
            />
            {'Intelegent Workflow '}
          </div>
          <h1>{'AI working behind every transaction'}</h1>
        </div>
        <div
          className="hero__bottom frame-width"
          data-reveal="preserve-transform"
        >
          <div className="transaction-card">
            <div
              className="glass-surface glass-surface--fallback transaction-card__glass"
              style={
                {
                  width: '100%',
                  height: '196px',
                  borderRadius: '20px',
                  '--glass-frost': '0.08',
                  '--glass-saturation': '1.25',
                  '--filter-id': 'url(#vestora-glass-vestora__main)',
                } as CSSProperties
              }
              data-vestora-glass="vestora-glass-vestora__main"
              data-radius="20"
              data-border="0.06"
              data-brightness="46"
              data-opacity="0.82"
              data-blur="14"
            >
              <svg className="glass-surface__filter" aria-hidden="true">
                <defs>
                  <filter
                    id="vestora-glass-vestora__main"
                    colorInterpolationFilters="sRGB"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                  >
                    <feImage
                      width="100%"
                      height="100%"
                      preserveAspectRatio="none"
                      result="map"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale="-110"
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result="red"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale="-104"
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result="green"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="map"
                      scale="-100"
                      xChannelSelector="R"
                      yChannelSelector="G"
                      result="blue"
                    />
                    <feBlend in="red" in2="green" mode="screen" result="rg" />
                    <feBlend in="rg" in2="blue" mode="screen" result="output" />
                    <feGaussianBlur in="output" stdDeviation="0.35" />
                  </filter>
                </defs>
              </svg>
              <div className="glass-surface__content">
                <div className="transaction-card__head">
                  <span>{'Last Transaction'}</span>
                  <b>{'↗'}</b>
                </div>
                <div>
                  <strong>
                    {'$43,000'}
                    <small>{'.00'}</small>
                  </strong>
                  <p>{'30 Minutes ago'}</p>
                </div>
              </div>
            </div>
            <div className="transaction-card__action">
              {'Data Management '}
              <span>{'↗'}</span>
            </div>
          </div>
          <div className="hero__description">
            <p>
              {
                ' From contract review to closing day, Vestora continuously analyzes  and surfaces critical insights so your team can focus on moving deals forward. '
              }
            </p>
            <a className="pill-button" href="#cta">
              {' Get Started Now'}
              <img
                className="asset-arrow"
                aria-hidden="true"
                src="/showcase-assets/vestora-arrow-light.svg"
                alt=""
                width="16"
                height="16"
              />
            </a>
          </div>
        </div>
      </section>
      <section className="about" id="about">
        <div className="frame-width" data-reveal="true">
          <div className="line-label">
            <span />
            {'About us'}
          </div>
          <h2>
            {
              ' Vestora helps real estate teams simplify complex transactions with '
            }
            <em>{'AI-powered intelligence,'}</em>
            {' automated workflows, and complete deal visibility. '}
          </h2>
        </div>
        <div className="about__lower frame-width" data-reveal="true">
          <div className="about__meta">
            <p>
              {
                ' Bring clarity to every stage of the transaction lifecycle, helping teams stay organized, reduce risk, and close deals with greater confidence. '
              }
            </p>
            <div className="trust-flags">
              <span>{'◈ Secure Integration'}</span>
              <i />
              <span>{'◴ Real-Time Access'}</span>
            </div>
          </div>
          <div className="product-cards">
            <article>
              <div className="product-visual product-visual--summary">
                <div className="summary-window">
                  <div className="agreement-icon">{'▤'}</div>
                  <h4>{'Purchase & Sale Agreement - 142 Lakeview Blvd'}</h4>
                  <div className="agreement-meta">
                    {'▧ 28 pages '}
                    <i />
                    {' ◷ Analyzes 4 min ago'}
                  </div>
                  <div className="agreement-tabs">
                    <span>{'Overview'}</span>
                    <span>{'Action'}</span>
                  </div>
                  <div className="agreement-stats">
                    <div>
                      <b>{'$2.4M'}</b>
                      <small>{'Deal Value'}</small>
                    </div>
                    <i />
                    <div>
                      <b>{'3'}</b>
                      <small>{'Urgent Items'}</small>
                    </div>
                    <i />
                    <div>
                      <b>{'45d'}</b>
                      <small>{'To Closing'}</small>
                    </div>
                  </div>
                  <small className="overview-label">{'Deal Overview'}</small>
                  <p className="agreement-overview">
                    <mark>{'A $2.4M residential acquisition'}</mark>
                    {' at 142 Lakeview Blvd with a '}
                    <mark>{'45-day closing window.'}</mark>
                    {' Buyer must secure financing and submit proof within '}
                    <mark>{'10 business days.'}</mark>
                    {' Seller is obligated to clear all '}
                    <mark>{'existing liens before title transfer.'}</mark>
                    {' Earnest money is non-refundable after the '}
                    <mark>{'due diligence period ends June 12.'}</mark>
                  </p>
                </div>
              </div>
              <div className="product-copy">
                <h3>{'AI summaries'}</h3>
                <p>
                  {
                    'Understand lengthy contracts faster with concise overviews, highlighted obligations, and important action items.'
                  }
                </p>
              </div>
            </article>
            <article>
              <div className="product-visual product-visual--extract">
                <div className="extract-window">
                  <small>{'Preview'}</small>
                  <div className="invoice-preview">
                    <div className="invoice-sheet">
                      <b>{'Invoice'}</b>
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <div className="invoice-details">
                    <small>{'Invoice Details'}</small>
                    <div>
                      <span>{'Customer'}</span>
                      <b>{'Stanford Alliance'}</b>
                    </div>
                    <div>
                      <span>{'Billing Address'}</span>
                      <b>{'900 South Lake, Manhattan'}</b>
                    </div>
                    <div className="invoice-dates">
                      <p>
                        <span>{'Invoice Date'}</span>
                        <b>{'6 March 2026'}</b>
                      </p>
                      <p>
                        <span>{'Due Date'}</span>
                        <b>{'24 March 2026'}</b>
                      </p>
                    </div>
                    <button type="button" tabIndex={-1} aria-hidden="true">
                      {'Make The Invoice'}
                    </button>
                  </div>
                </div>
              </div>
              <div className="product-copy">
                <h3>{'Auto-extract'}</h3>
                <p>
                  {
                    ' Surface closing dates, inspection periods, financing contingencies, and key transaction details without manual review. '
                  }
                </p>
              </div>
            </article>
            <article>
              <div className="product-visual product-visual--search">
                <div className="search-window">
                  <div className="search-title">
                    <i>{'✦'}</i>
                    <span>
                      {'Search for anything, document & actions, contact'}
                    </span>
                    <b>{'⌘ K'}</b>
                  </div>
                  <div className="search-filters">
                    <span>{'All'}</span>
                    <span>{'▧ Doc'}</span>
                    <span>{'✓ Tasks'}</span>
                    <span>{'⚡ Action'}</span>
                    <span>{'↕ Sort : Recent'}</span>
                  </div>
                  <section>
                    <small>
                      {'Actions '}
                      <b>{'2'}</b>
                    </small>
                    <p>
                      <i>{'✎'}</i>
                      {' Draft an email '}
                      <em>{'Action'}</em>
                    </p>
                    <p>
                      <i>{'✓'}</i>
                      {' Create a task '}
                      <em>{'Action'}</em>
                    </p>
                  </section>
                  <section>
                    <small>
                      {'Documents '}
                      <b>{'3'}</b>
                    </small>
                    <p>
                      <i>{'▧'}</i>
                      {' mydoc.pdf '}
                      <em>{'4564 KB'}</em>
                    </p>
                    <p>
                      <i>{'▧'}</i>
                      {' design_brief.pdf '}
                      <em>{'2890 KB'}</em>
                    </p>
                    <p>
                      <i>{'▧'}</i>
                      {' 123-invoice-payment.pdf '}
                      <em>{'1654 KB'}</em>
                    </p>
                  </section>
                  <section>
                    <small>
                      {'Recent '}
                      <b>{'3'}</b>
                    </small>
                    <p>
                      <i className="person person--one" />
                      {' Kenneth Allen '}
                      <em>{'KennethAllen@gmail.com'}</em>
                    </p>
                    <p>
                      <i className="person person--two" />
                      {' Kathy Pacheco '}
                      <em>{'KathyPacheco@gmail.com'}</em>
                    </p>
                    <p>
                      <i className="person person--three" />
                      {' Bradley Lawlor '}
                      <em>{'BradleyLawlor@gmail.com'}</em>
                    </p>
                  </section>
                </div>
              </div>
              <div className="product-copy">
                <h3>{'Natural search'}</h3>
                <p>
                  {
                    'Ask questions in plain language and receive instant answers backed by transaction documents.'
                  }
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="achievement">
        <img
          className="cover-image achievement__image"
          src="/showcase-assets/vestora-achievement.webp"
          alt="Real estate team collaborating"
          width="1024"
          height="580"
          loading="lazy"
        />
        <div className="image-shade" />
        <div
          className="achievement__top frame-width"
          data-reveal="preserve-transform"
        >
          <div className="icon-badge">
            <img
              loading="lazy"
              aria-hidden="true"
              src="/showcase-assets/vestora-badge-achievement.svg"
              alt=""
              width="8"
              height="10"
            />
            {'Achievement '}
          </div>
          <h2>{'Let’s built some modern transaction'}</h2>
        </div>
        <div
          className="achievement__bottom frame-width"
          data-reveal="preserve-transform"
        >
          <div>
            <p>
              {
                'Real estate transactions are complex. Vestora simplifies the process into one organized workflow.'
              }
            </p>
            <a className="pill-button" href="#cta">
              {' Get Started Now'}
              <img
                loading="lazy"
                className="asset-arrow"
                aria-hidden="true"
                src="/showcase-assets/vestora-arrow-light.svg"
                alt=""
                width="16"
                height="16"
              />
            </a>
          </div>
          <div className="metrics">
            <div>
              <b>{'35K+'}</b>
              <span>{'Deals Managed'}</span>
            </div>
            <i />
            <div>
              <b>{'120K+'}</b>
              <span>{'Milestones Monitored'}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="works" id="works">
        <div className="frame-width" data-reveal="true">
          <div className="line-label">
            <span />
            {'How Vestora Works'}
          </div>
        </div>
        <div className="works__grid frame-width">
          <div className="feature-copy" data-reveal="true">
            <h2>
              {'Gain complete visibility across every '}
              <em>{'active deal'}</em>
            </h2>
            <div
              className="feature-list"
              role="tablist"
              aria-label="Deal workflow views"
              data-vestora-tabs=""
            >
              <button
                type="button"
                role="tab"
                id="vestora-deal-tab-0"
                aria-controls="vestora-deal-panel-0"
                aria-selected="true"
                className="active"
              >
                <h3>{'View deal status in real time'}</h3>
                <p>
                  {
                    'Track every transaction from contract acceptance through closing with live progress updates.'
                  }
                </p>
              </button>
              <button
                type="button"
                role="tab"
                id="vestora-deal-tab-1"
                aria-controls="vestora-deal-panel-1"
                aria-selected="false"
                tabIndex={-1}
              >
                <h3>{'Identify issues before they become delays'}</h3>
                <p hidden>
                  {
                    'Surface priority milestones, document gaps, and approvals before they affect the close date.'
                  }
                </p>
              </button>
              <button
                type="button"
                role="tab"
                id="vestora-deal-tab-2"
                aria-controls="vestora-deal-panel-2"
                aria-selected="false"
                tabIndex={-1}
              >
                <h3>{'Stay informed without chasing updates'}</h3>
                <p hidden>
                  {
                    'Keep every change, document, and stakeholder update in one live transaction timeline.'
                  }
                </p>
              </button>
            </div>
          </div>
          <div
            className="workflow-visual workflow-visual--deal"
            data-reveal="true"
          >
            <img
              className="workflow-photo"
              src="/showcase-assets/vestora-field.webp"
              alt=""
              width="1024"
              height="537"
              loading="lazy"
            />
            <div
              className="glass-panel deal-overview"
              role="tabpanel"
              id="vestora-deal-panel-0"
              aria-labelledby="vestora-deal-tab-0"
            >
              <div className="deal-heading">
                <h3>{'Deal team overview'}</h3>
                <p>{'Live progress across all active Vestora transactions.'}</p>
              </div>
              <div className="deal-content">
                <div className="deal-progress">
                  <div className="deal-stat">
                    <b>{'2'}</b>
                    <span>{'Task'}</span>
                  </div>
                  <div className="deal-progress__head">
                    <span>{'Active deal tasks'}</span>
                    <strong>{'78% complete'}</strong>
                  </div>
                  <div
                    className="bar-chart"
                    role="progressbar"
                    aria-label="Active deal tasks"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={78}
                  >
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i className="complete" />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="chart-scale">
                    <span>{'0'}</span>
                    <span>{'50'}</span>
                    <span>{'100%'}</span>
                  </div>
                </div>
                <div className="deal-table">
                  <div>
                    <span>{'Stage'}</span>
                    <span>{'Stage'}</span>
                    <span>{'Stage'}</span>
                    <span>{'Stage'}</span>
                  </div>
                  <div>
                    <b>
                      {'142 Lakeview Blvd'}
                      <small>{'Residential'}</small>
                    </b>
                    <b>{'$2.4M'}</b>
                    <b className="deal-status">
                      <i>
                        <img
                          loading="lazy"
                          src="/showcase-assets/vestora-deal-status-closing.svg"
                          alt=""
                          width="6"
                          height="6"
                        />
                      </i>
                      {'Closing'}
                    </b>
                    <b>{'88%'}</b>
                  </div>
                  <div>
                    <b>
                      {'550 Harbor View Dr'}
                      <small>{'Waterfront'}</small>
                    </b>
                    <b>{'$3.2M'}</b>
                    <b className="deal-status">
                      <i>
                        <img
                          loading="lazy"
                          src="/showcase-assets/vestora-deal-status-review.svg"
                          alt=""
                          width="6"
                          height="6"
                        />
                      </i>
                      {'Legal review'}
                    </b>
                    <b>{'18%'}</b>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="glass-panel workflow-detail-panel"
              role="tabpanel"
              id="vestora-deal-panel-1"
              aria-labelledby="vestora-deal-tab-1"
              hidden
            >
              <div className="workflow-detail-panel__heading">
                <div>
                  <h3>{'Risk monitor'}</h3>
                  <p>{'Priority issues requiring action before closing.'}</p>
                </div>
                <span>{'•••'}</span>
              </div>
              <div className="workflow-detail-panel__metric">
                <div>
                  <b>{'3'}</b>
                  <span>{'open alerts'}</span>
                </div>
                <strong>{'2 due today'}</strong>
              </div>
              <ul className="workflow-detail-panel__rows">
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-calendar.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Inspection contingency'}
                    <small>{'2 days remaining'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-lien.svg"
                      alt=""
                      width="17"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Lien clearance'}
                    <small>{'Awaiting seller update'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-certificate.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Proof of financing'}
                    <small>{'Needs review'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
              </ul>
              <button type="button">{'Review alerts'}</button>
            </div>
            <div
              className="glass-panel workflow-detail-panel"
              role="tabpanel"
              id="vestora-deal-panel-2"
              aria-labelledby="vestora-deal-tab-2"
              hidden
            >
              <div className="workflow-detail-panel__heading">
                <div>
                  <h3>{'Deal activity'}</h3>
                  <p>
                    {'The latest movement across your transaction workspace.'}
                  </p>
                </div>
                <span>{'•••'}</span>
              </div>
              <div className="workflow-detail-panel__metric">
                <div>
                  <b>{'12'}</b>
                  <span>{'updates today'}</span>
                </div>
                <strong>{'Live'}</strong>
              </div>
              <ul className="workflow-detail-panel__rows">
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-upload.svg"
                      alt=""
                      width="20"
                      height="15"
                    />
                  </i>
                  <span>
                    {'Offer addendum uploaded'}
                    <small>{'2 minutes ago'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-calendar.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Inspection scheduled'}
                    <small>{'14 minutes ago'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-folder.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'HOA documents shared'}
                    <small>{'32 minutes ago'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
              </ul>
              <button type="button">{'Open activity'}</button>
            </div>
          </div>
          <div
            className="workflow-visual workflow-visual--task"
            data-reveal="true"
          >
            <img
              className="workflow-photo"
              src="/showcase-assets/vestora-field.webp"
              alt=""
              width="1024"
              height="537"
              loading="lazy"
            />
            <div
              className="glass-panel task-overview"
              role="tabpanel"
              id="vestora-task-panel-0"
              aria-labelledby="vestora-task-tab-0"
            >
              <h3>{'Task Ownership'}</h3>
              <ul className="task-list" aria-label="Task ownership">
                <li>
                  <i className="task-icon done">
                    <img
                      loading="lazy"
                      className="task-icon__glow"
                      src="/showcase-assets/vestora-task-icon-glow.svg"
                      alt=""
                      width="111"
                      height="109"
                    />
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-upload.svg"
                      alt=""
                      width="20"
                      height="15"
                    />
                  </i>
                  <b>
                    {'Upload signed agreement'}
                    <small>{'Today'}</small>
                  </b>
                  <span className="done">
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-check.svg"
                      alt=""
                      width="10"
                      height="10"
                    />
                  </span>
                </li>
                <li>
                  <i className="task-icon">
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-certificate.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <b>
                    {'Submit SOC 2 certificate'}
                    <small>{'3 Jun  2026'}</small>
                  </b>
                  <span />
                </li>
                <li>
                  <i className="task-icon">
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-calendar.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <b>
                    {'Schedule inspection'}
                    <small>{'12 Jun  2026'}</small>
                  </b>
                  <span />
                </li>
                <li>
                  <i className="task-icon">
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-lien.svg"
                      alt=""
                      width="17"
                      height="20"
                    />
                  </i>
                  <b>
                    {'Confirm lien clearance'}
                    <small>{'20 Jun  2026'}</small>
                  </b>
                  <span />
                </li>
                <li>
                  <i className="task-icon">
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-folder.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <b>
                    {'Collect HOA documents'}
                    <small>{'23 Jun  2026'}</small>
                  </b>
                  <span />
                </li>
              </ul>
              <button type="button">{'Next Step'}</button>
            </div>
            <div
              className="glass-panel workflow-detail-panel"
              role="tabpanel"
              id="vestora-task-panel-1"
              aria-labelledby="vestora-task-tab-1"
              hidden
            >
              <div className="workflow-detail-panel__heading">
                <div>
                  <h3>{'Follow-up assistant'}</h3>
                  <p>{'Automated reminders keep every dependency moving.'}</p>
                </div>
                <span>{'•••'}</span>
              </div>
              <div className="workflow-detail-panel__metric">
                <div>
                  <b>{'4'}</b>
                  <span>{'reminders sent'}</span>
                </div>
                <strong>{'No overdue tasks'}</strong>
              </div>
              <ul className="workflow-detail-panel__rows">
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-certificate.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Lender approval'}
                    <small>{'Reminder sent to Noah'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-upload.svg"
                      alt=""
                      width="20"
                      height="15"
                    />
                  </i>
                  <span>
                    {'Seller disclosure'}
                    <small>{'Due tomorrow'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-calendar.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Inspection response'}
                    <small>{'Follow-up queued'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
              </ul>
              <button type="button">{'Manage reminders'}</button>
            </div>
            <div
              className="glass-panel workflow-detail-panel"
              role="tabpanel"
              id="vestora-task-panel-2"
              aria-labelledby="vestora-task-tab-2"
              hidden
            >
              <div className="workflow-detail-panel__heading">
                <div>
                  <h3>{'Team collaboration'}</h3>
                  <p>
                    {'Shared context for everyone moving this deal forward.'}
                  </p>
                </div>
                <span>{'•••'}</span>
              </div>
              <div className="workflow-detail-panel__metric">
                <div>
                  <b>{'6'}</b>
                  <span>{'team members'}</span>
                </div>
                <strong>{'3 online'}</strong>
              </div>
              <ul className="workflow-detail-panel__rows">
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-lien.svg"
                      alt=""
                      width="17"
                      height="20"
                    />
                  </i>
                  <span>
                    {'Legal review complete'}
                    <small>{'Shared with deal team'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-folder.svg"
                      alt=""
                      width="20"
                      height="20"
                    />
                  </i>
                  <span>
                    {'HOA packet added'}
                    <small>{'Visible to 4 collaborators'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
                <li>
                  <i>
                    <img
                      loading="lazy"
                      src="/showcase-assets/vestora-task-check.svg"
                      alt=""
                      width="10"
                      height="10"
                    />
                  </i>
                  <span>
                    {'Closing checklist'}
                    <small>{'Updated by Sarah'}</small>
                  </span>
                  <b>{'→'}</b>
                </li>
              </ul>
              <button type="button">{'Open workspace'}</button>
            </div>
          </div>
          <div className="feature-copy" data-reveal="true">
            <h2>
              {'Keep everyone aligned from '}
              <em>{'contract to closing'}</em>
            </h2>
            <div
              className="feature-list"
              role="tablist"
              aria-label="Task workflow views"
              data-vestora-tabs=""
            >
              <button
                type="button"
                role="tab"
                id="vestora-task-tab-0"
                aria-controls="vestora-task-panel-0"
                aria-selected="true"
                className="active"
              >
                <h3>{'Assign ownership clearly'}</h3>
                <p>
                  {
                    'Ensure every task has visibility, accountability, and progress tracking.'
                  }
                </p>
              </button>
              <button
                type="button"
                role="tab"
                id="vestora-task-tab-1"
                aria-controls="vestora-task-panel-1"
                aria-selected="false"
                tabIndex={-1}
              >
                <h3>{'Reduce unnecessary follow-ups'}</h3>
                <p hidden>
                  {
                    'Automate status nudges so the right people get reminders at the right time.'
                  }
                </p>
              </button>
              <button
                type="button"
                role="tab"
                id="vestora-task-tab-2"
                aria-controls="vestora-task-panel-2"
                aria-selected="false"
                tabIndex={-1}
              >
                <h3>{'Improve collaboration across teams'}</h3>
                <p hidden>
                  {
                    'Give every stakeholder a single shared view of the work, context, and next decisions.'
                  }
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonials" id="testimonials">
        <div className="testimonials__inner">
          <div className="testimonials__head" data-reveal="true">
            <div>
              <div className="icon-badge">
                <img
                  loading="lazy"
                  aria-hidden="true"
                  src="/showcase-assets/vestora-badge-testimonial.svg"
                  alt=""
                  width="14"
                  height="14"
                />
                {'Testimonials '}
              </div>
              <h2>{'Trusted by teams behind successful transactions.'}</h2>
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                aria-label="Previous testimonial"
                data-vestora-carousel-step="-1"
              >
                <img
                  loading="lazy"
                  className="asset-arrow"
                  aria-hidden="true"
                  src="/showcase-assets/vestora-arrow-dark.svg"
                  alt=""
                  width="24"
                  height="24"
                />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                data-vestora-carousel-step="1"
              >
                <img
                  loading="lazy"
                  className="asset-arrow"
                  aria-hidden="true"
                  src="/showcase-assets/vestora-arrow-dark.svg"
                  alt=""
                  width="24"
                  height="24"
                />
              </button>
            </div>
          </div>
          <div
            className="testimonial-rail"
            data-reveal="preserve-transform"
            data-vestora-carousel=""
            style={{ '--carousel-offset': '0' } as CSSProperties}
          >
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="Sarah Mitchell"
            >
              <img
                src="/showcase-assets/vestora-testimonial-sarah.webp"
                alt=""
                width="800"
                height="1208"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Sarah Mitchell'}</h3>
                <p>
                  {
                    'We spend significantly less time chasing paperwork and following up on tasks. Everything we need is already organized'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'72%'}</b>
                <span>{'Less Administrative Work'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="Michael Chen"
            >
              <img
                src="/showcase-assets/vestora-testimonial-michael.webp"
                alt=""
                width="800"
                height="1171"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Michael Chen'}</h3>
                <p>
                  {
                    'AI-powered summaries help us understand contracts in minutes rather than hours, allowing us to focus on higer-value work'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'3×'}</b>
                <span>{'FasterDocument Reviews'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="David Ramirez"
            >
              <img
                src="/showcase-assets/vestora-testimonial-david.webp"
                alt=""
                width="800"
                height="1292"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'David Ramirez'}</h3>
                <p>
                  {
                    'Vestora provides complete visibility across every active deal. Our team always knows what needs attention next'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'120+'}</b>
                <span>{'Transactions Managed Monthly'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-label="Sarah Mitchell testimonial"
              aria-current="true"
              data-name="Sarah Mitchell"
            >
              <img
                src="/showcase-assets/vestora-testimonial-sarah.webp"
                alt="Sarah Mitchell"
                width="800"
                height="1208"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Sarah Mitchell'}</h3>
                <p>
                  {
                    'We spend significantly less time chasing paperwork and following up on tasks. Everything we need is already organized'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'72%'}</b>
                <span>{'Less Administrative Work'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="Michael Chen"
            >
              <img
                src="/showcase-assets/vestora-testimonial-michael.webp"
                alt=""
                width="800"
                height="1171"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Michael Chen'}</h3>
                <p>
                  {
                    'AI-powered summaries help us understand contracts in minutes rather than hours, allowing us to focus on higer-value work'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'3×'}</b>
                <span>{'FasterDocument Reviews'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="David Ramirez"
            >
              <img
                src="/showcase-assets/vestora-testimonial-david.webp"
                alt=""
                width="800"
                height="1292"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'David Ramirez'}</h3>
                <p>
                  {
                    'Vestora provides complete visibility across every active deal. Our team always knows what needs attention next'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'120+'}</b>
                <span>{'Transactions Managed Monthly'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="Sarah Mitchell"
            >
              <img
                src="/showcase-assets/vestora-testimonial-sarah.webp"
                alt=""
                width="800"
                height="1208"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Sarah Mitchell'}</h3>
                <p>
                  {
                    'We spend significantly less time chasing paperwork and following up on tasks. Everything we need is already organized'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'72%'}</b>
                <span>{'Less Administrative Work'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="Michael Chen"
            >
              <img
                src="/showcase-assets/vestora-testimonial-michael.webp"
                alt=""
                width="800"
                height="1171"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'Michael Chen'}</h3>
                <p>
                  {
                    'AI-powered summaries help us understand contracts in minutes rather than hours, allowing us to focus on higer-value work'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'3×'}</b>
                <span>{'FasterDocument Reviews'}</span>
              </div>
            </article>
            <article
              className="testimonial-card"
              aria-hidden="true"
              data-name="David Ramirez"
            >
              <img
                src="/showcase-assets/vestora-testimonial-david.webp"
                alt=""
                width="800"
                height="1292"
                fetchPriority="low"
              />
              <div className="testimonial-card__gradient" />
              <div className="testimonial-card__copy">
                <h3>{'David Ramirez'}</h3>
                <p>
                  {
                    'Vestora provides complete visibility across every active deal. Our team always knows what needs attention next'
                  }
                </p>
              </div>
              <div className="testimonial-card__result">
                <b>{'120+'}</b>
                <span>{'Transactions Managed Monthly'}</span>
              </div>
            </article>
          </div>
          <div className="testimonials__cta" data-reveal="true">
            <a href="#cta">{'Get Started Now'}</a>
          </div>
        </div>
      </section>
      <section className="faq" id="faq">
        <div className="frame-width">
          <div data-reveal="true">
            <div className="line-label">
              <span />
              {'Frequently Ask Question'}
            </div>
          </div>
          <div className="faq__head" data-reveal="true">
            <h2>{'Answers to the questions that come up most.'}</h2>
            <div className="tabs">
              <button type="button" className="active" aria-pressed="true">
                {'General'}
              </button>
              <button type="button" aria-pressed="false" aria-disabled="true">
                {'Features'}
              </button>
              <button type="button" aria-pressed="false" aria-disabled="true">
                {'Security & Privacy'}
              </button>
            </div>
          </div>
          <div className="faq__body" data-reveal="true">
            <div className="faq__support">
              <h3>{'Still have questions?'}</h3>
              <p>
                {
                  'We’re here to help. Reach out to our team and we’ll help you understand how Vestora fits your workflow.'
                }
              </p>
              <a className="pill-button pill-button--dark" href="#cta">
                {' Contact Support'}
                <img
                  loading="lazy"
                  className="asset-arrow"
                  aria-hidden="true"
                  src="/showcase-assets/vestora-arrow-dark.svg"
                  alt=""
                  width="24"
                  height="24"
                />
              </a>
            </div>
            <div className="accordion" data-vestora-accordion="">
              <article className="open">
                <button
                  type="button"
                  aria-expanded="true"
                  aria-controls="vestora-faq-1"
                >
                  <span>{'What is Vestora?'}</span>
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-closed.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-open-icon=""
                  />
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-open.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-closed-icon=""
                    hidden
                  />
                </button>
                <p id="vestora-faq-1">
                  {
                    'Vestora is an AI-powered transaction workspace that helps real estate teams organize documents, track deadlines, manage stakeholders, and move every deal forward with confidence.'
                  }
                </p>
              </article>
              <article>
                <button
                  type="button"
                  aria-expanded="false"
                  aria-controls="vestora-faq-2"
                >
                  <span>{'How long does it take to set up?'}</span>
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-closed.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-open-icon=""
                    hidden
                  />
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-open.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-closed-icon=""
                  />
                </button>
                <p id="vestora-faq-2" hidden>
                  {
                    'Most teams can begin using Vestora in minutes. Add a transaction, upload your documents, and the workspace starts organizing key information immediately.'
                  }
                </p>
              </article>
              <article>
                <button
                  type="button"
                  aria-expanded="false"
                  aria-controls="vestora-faq-3"
                >
                  <span>{'Do I need technical knowledge to use Vestora?'}</span>
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-closed.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-open-icon=""
                    hidden
                  />
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-open.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-closed-icon=""
                  />
                </button>
                <p id="vestora-faq-3" hidden>
                  {
                    'No. Vestora is designed to feel familiar and straightforward for every member of a real estate team.'
                  }
                </p>
              </article>
              <article>
                <button
                  type="button"
                  aria-expanded="false"
                  aria-controls="vestora-faq-4"
                >
                  <span>
                    {'Can I import existing transactions and documents?'}
                  </span>
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-closed.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-open-icon=""
                    hidden
                  />
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-open.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-closed-icon=""
                  />
                </button>
                <p id="vestora-faq-4" hidden>
                  {
                    'Yes. Existing transaction files can be uploaded and organized so your team can continue without losing context.'
                  }
                </p>
              </article>
              <article>
                <button
                  type="button"
                  aria-expanded="false"
                  aria-controls="vestora-faq-5"
                >
                  <span>{'How does Vestora track deadlines?'}</span>
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-closed.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-open-icon=""
                    hidden
                  />
                  <img
                    loading="lazy"
                    src="/showcase-assets/vestora-faq-open.svg"
                    alt=""
                    width="24"
                    height="24"
                    data-closed-icon=""
                  />
                </button>
                <p id="vestora-faq-5" hidden>
                  {
                    'Vestora identifies important dates in your documents and keeps milestones visible throughout the transaction.'
                  }
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section className="cta" id="cta">
        <img
          className="cover-image cta__image"
          src="/showcase-assets/vestora-cta.webp"
          alt="Modern home in a mountain valley"
          width="1024"
          height="601"
          loading="lazy"
        />
        <div className="image-shade" />
        <div
          className="cta__content frame-width"
          data-reveal="preserve-transform"
        >
          <div>
            <div className="icon-badge">
              <img
                loading="lazy"
                aria-hidden="true"
                src="/showcase-assets/vestora-badge-ai.svg"
                alt=""
                width="10"
                height="12"
              />
              {'Intelegent Workflow '}
            </div>
            <h2>{'Bring clarity every transaction'}</h2>
          </div>
          <div className="demo">
            <h3>{'Request Personalized Demo'}</h3>
            <form
              method="post"
              action="#vestora-demo-form"
              data-preview-form="customer"
              id="vestora-demo-form"
            >
              <input
                type="hidden"
                name="contact[tags]"
                defaultValue="newsletter,vestora-demo"
              />
              <label className="sr-only" htmlFor="vestora-demo-email">
                {'Your email address'}
              </label>
              <input
                id="vestora-demo-email"
                type="email"
                name="contact[email]"
                placeholder="Your email address"
                autoComplete="email"
                required
              />
              <button type="submit">{'Book Demo'}</button>
            </form>
            <p>
              {
                'Vestora unifies real estate documents, deadlines, and communication into a clear AI-driven workflow.'
              }
            </p>
          </div>
        </div>
      </section>
      <footer>
        <div className="frame-width footer__top" data-reveal="true">
          <div>
            <div className="icon-badge">
              <img
                loading="lazy"
                aria-hidden="true"
                src="/showcase-assets/vestora-badge-start.svg"
                alt=""
                width="8"
                height="10"
              />
              {'Let’s Start Now '}
            </div>
            <h2>
              {'Bring to every deal.'}
              <br />
              {'Move with certainty.'}
              <br />
              {'Close without friction.'}
            </h2>
          </div>
          <div className="footer__company">
            <span>{'Company'}</span>
            <div>
              <a href="#hero">
                <img
                  loading="lazy"
                  src="/showcase-assets/vestora-social-facebook.svg"
                  alt="Facebook"
                  width="24"
                  height="24"
                />
              </a>
              <a href="#hero">
                <img
                  loading="lazy"
                  src="/showcase-assets/vestora-social-twitter.svg"
                  alt="Twitter"
                  width="24"
                  height="24"
                />
              </a>
              <a href="#hero">
                <img
                  loading="lazy"
                  src="/showcase-assets/vestora-social-linkedin.svg"
                  alt="LinkedIn"
                  width="24"
                  height="24"
                />
              </a>
              <a href="#hero">
                <img
                  loading="lazy"
                  src="/showcase-assets/vestora-social-instagram.svg"
                  alt="Instagram"
                  width="24"
                  height="24"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="frame-width footer__nav" data-reveal="true">
          <div>
            <b>{'Pending'}</b>
            <a href="#works">{'Solutions'}</a>
            <a href="#works">{'How It Works'}</a>
            <a href="#about">{'Who It’s For'}</a>
          </div>
          <div>
            <b>{'Company'}</b>
            <a href="#hero">{'Montecito Ventures LLC'}</a>
            <a href="#hero">{'Privacy Policy'}</a>
            <a href="#hero">{'Terms and Conditions'}</a>
          </div>
          <div>
            <b>{'Company'}</b>
            <a href="#hero">{'Montecito Ventures LLC'}</a>
            <a href="#hero">{'Privacy Policy'}</a>
            <a href="#hero">{'Terms and Conditions'}</a>
          </div>
          <div className="footer__legal">
            <a href="#hero">{'Privacy policy'}</a>
            <a href="#hero">{'Terms of Use'}</a>
          </div>
        </div>
        <div className="footer__wordmark" data-reveal="preserve-transform">
          <img
            src="/showcase-assets/vestora-wordmark.svg"
            alt="Vestora"
            width="1627"
            height="366"
            loading="lazy"
          />
        </div>
      </footer>
    </div>
  );
}
