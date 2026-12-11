import type { CSSProperties } from 'react';

export const title = 'Poliform – monite.id';
export const htmlClass = '';
export const bodyClass = 'poliform';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/poliform" />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/poliform" />
      <meta property="og:title" content="Poliform" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Poliform" />
      <meta name="twitter:description" content="Website design showcase" />
      <link rel="stylesheet" href="/showcase-assets/poliform.css" />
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
      <script src="/showcase-assets/poliform.js" defer />
      <PoliformHeaderGroupCidHeader />
      <main id="MainContent" role="main">
        <PoliformCidHero />
        <PoliformCidMinimalist />
        <PoliformCidStats />
        <PoliformCidTimeless />
        <PoliformCidCollection />
      </main>
      <PoliformFooterGroupCidFooter />
    </>
  );
}

function PoliformHeaderGroupCidHeader() {
  return (
    <div
      id="shopify-section-poliform-header-group__cid_header"
      className="shopify-section"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-header-poliform-header-group__cid_header {
    margin: 0 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 34px 8px 30px;
    font-family: 'Inter', sans-serif;
  }
  .cid-header-poliform-header-group__cid_header .cid-header__logo {
    font-weight: 700;
    font-size: 26px;
    color: #1a1512;
    text-decoration: none;
    letter-spacing: -.02em;
  }
  .cid-header-poliform-header-group__cid_header .cid-header__links {
    display: flex;
    gap: 44px;
  }
  .cid-header-poliform-header-group__cid_header .cid-header__links a {
    font-size: 15px;
    color: #1a1512;
    text-decoration: none;
    transition: opacity .2s;
  }
  .cid-header-poliform-header-group__cid_header .cid-header__links a:hover { opacity: .55; }

  @media (max-width: 980px) {
    .cid-header-poliform-header-group__cid_header { margin: 0 18px; padding: 24px 4px 20px; }
    .cid-header-poliform-header-group__cid_header .cid-header__links { display: none; }
  }`,
        }}
      />
      <header className="cid-header-poliform-header-group__cid_header">
        <a href="/" className="cid-header__logo">
          {'Poliform'}
        </a>
        <nav className="cid-header__links">
          <a href="#">{'Product'}</a>
          <a href="#">{'Lifestyle'}</a>
          <a href="#">{'News'}</a>
          <a href="#">{'Projects'}</a>
        </nav>
      </header>
    </div>
  );
}

function PoliformCidHero() {
  return (
    <div id="shopify-section-poliform__cid_hero" className="shopify-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-hero-poliform__cid_hero {
    margin: 0 36px;
    position: relative;
    border-radius: 24px;
    overflow: hidden;
    height: 78vh;
    min-height: 600px;
    max-height: 940px;
    display: flex;
    align-items: flex-start;
    padding: 36px;
    border: 1px solid rgba(0,0,0,.08);
  }
  .cid-hero-poliform__cid_hero .cid-hero__bg { position: absolute; inset: 0; z-index: 0; }
  .cid-hero-poliform__cid_hero .cid-hero__bg img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cid-hero-poliform__cid_hero .cid-hero__overlay {
    position: absolute; inset: 0; z-index: 1;
    background: linear-gradient(180deg, rgba(20,12,8,.05) 40%, rgba(20,12,8,0.3));
  }
  .cid-hero-poliform__cid_hero .cid-hero__title {
    position: relative; z-index: 2;
    margin-top: 18vh;
    color: #ffffff;
    font-size: clamp(56px, 10vw, 150px);
    font-weight: 700;
    line-height: .9;
    letter-spacing: -.04em;
    white-space: nowrap;
    width: 100%;
    text-align: center;
  }
  .cid-hero-poliform__cid_hero .cid-hero__bottom {
    position: absolute; z-index: 2;
    left: 36px; right: 36px; bottom: 36px;
    display: flex; align-items: stretch; justify-content: space-between; gap: 24px;
  }
  .cid-hero-poliform__cid_hero .cid-hero__panels { display: flex; align-items: stretch; gap: 18px; }
  .cid-hero-poliform__cid_hero .cid-hero__text {
    max-width: 380px;
    background: rgba(30,22,16,.28);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(255,255,255,.18);
    border-radius: 18px;
    padding: 26px;
    display: flex; flex-direction: column; justify-content: flex-end;
  }
  .cid-hero-poliform__cid_hero .cid-hero__text p { color: rgba(255,255,255,.92); font-size: 14px; line-height: 1.6; margin-bottom: 22px; }
  .cid-hero-poliform__cid_hero .cid-btn {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 12px; font-weight: 500; padding: 12px 20px;
    border-radius: 40px; text-decoration: none; white-space: nowrap; transition: opacity .2s;
    background: rgba(255,255,255,.14); color: #fff; border: 1px solid rgba(255,255,255,.55); backdrop-filter: blur(6px);
    width: fit-content;
  }
  .cid-hero-poliform__cid_hero .cid-btn:hover { opacity: .82; }
  .cid-hero-poliform__cid_hero .cid-btn .arr { font-size: 13px; }
  .cid-hero-poliform__cid_hero .cid-hero__video {
    position: relative; width: 230px; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,.18);
  }
  .cid-hero-poliform__cid_hero .cid-hero__video img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cid-hero-poliform__cid_hero .cid-hero__play {
    position: absolute; inset: 0; margin: auto;
    width: 56px; height: 56px; display: grid; place-items: center;
    border: none; border-radius: 50%; background: rgba(255,255,255,.92);
    color: #1a1512; cursor: pointer; transition: transform .2s;
  }
  .cid-hero-poliform__cid_hero .cid-hero__play:hover { transform: scale(1.08); }
  .cid-hero-poliform__cid_hero .cid-hero__badge { position: relative; flex-shrink: 0; display: grid; place-items: center; }
  .cid-hero-poliform__cid_hero .cid-hero__badge svg { width: 200px; height: 200px; animation: cid-spin 18s linear infinite; }
  .cid-hero-poliform__cid_hero .cid-hero__badge text { fill: #fff; font-size: 7.5px; letter-spacing: 3px; }
  @keyframes cid-spin { to { transform: rotate(360deg); } }

  @media (max-width: 980px) {
    .cid-hero-poliform__cid_hero { margin: 0 18px; height: auto; min-height: 0; max-height: none; padding: 24px; display: block; }
    .cid-hero-poliform__cid_hero .cid-hero__title { font-size: clamp(48px, 12vw, 96px); white-space: normal; margin: 48px 0 24px; }
    .cid-hero-poliform__cid_hero .cid-hero__bottom {
      position: static; left: auto; right: auto; bottom: auto; margin-top: 18px;
      display: grid; grid-template-columns: 1fr; gap: 16px; align-items: stretch; justify-items: stretch;
    }
    .cid-hero-poliform__cid_hero .cid-hero__panels { display: contents; }
    .cid-hero-poliform__cid_hero .cid-hero__text { max-width: none; }
    .cid-hero-poliform__cid_hero .cid-hero__video { width: 100%; height: 200px; }
    .cid-hero-poliform__cid_hero .cid-hero__badge { justify-self: end; width: 96px; }
    .cid-hero-poliform__cid_hero .cid-hero__badge svg { width: 96px; height: 96px; }
    .cid-hero-poliform__cid_hero .cid-btn { width: 100%; justify-content: center; }
  }`,
        }}
      />
      <section className="cid-hero-poliform__cid_hero">
        <div className="cid-hero__bg">
          <img
            src={
              'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=1600&auto=format&fit=crop'
            }
            alt="Contemporary"
            loading="eager"
          />
        </div>
        <div className="cid-hero__overlay" />
        <h1 className="cid-hero__title">{'Contemporary'}</h1>
        <div className="cid-hero__bottom">
          <div className="cid-hero__panels">
            <div className="cid-hero__text">
              <p>
                {
                  'Crafting spaces that harmonize modern aesthetics with timeless elegance, our contemporary interior designs breathe life into every room, redefining the essence of chic living.'
                }
              </p>
              <a href="#" className="cid-btn">
                {'View More '}
                <span className="arr">{'→'}</span>
              </a>
            </div>
            <div className="cid-hero__video">
              <img
                src={
                  'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop'
                }
                alt="Interior preview"
                loading="lazy"
              />
              <a className="cid-hero__play" href="#" aria-label="Play video">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>
          <div className="cid-hero__badge" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <defs>
                <path
                  id="cidCirclePath-poliform__cid_hero"
                  d="M 50,50 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#cidCirclePath-poliform__cid_hero">
                  {'MODERN · MINIMALIST · MODERN · MINIMALIST · '}
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}

function PoliformCidMinimalist() {
  return (
    <div
      id="shopify-section-poliform__cid_minimalist"
      className="shopify-section"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-minimal-poliform__cid_minimalist {
    margin: 8rem 36px 0;
    display: grid;
    grid-template-columns: 1.92fr 1fr;
    gap: 18px;
  }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__photo { position: relative; border-radius: 22px; overflow: hidden; min-height: 560px; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__left { display: grid; min-width: 0; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__photo > img,
  .cid-minimal-poliform__cid_minimalist .cid-minimal__photo > svg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__notch {
    --r: 20px;
    position: absolute; left: 0; bottom: 0; z-index: 2;
    display: grid; grid-template-columns: auto repeat(2, minmax(calc(2 * var(--r)), auto));
    justify-items: start;
  }
  .cid-minimal-poliform__cid_minimalist .cid-notch-row {
    position: relative; background: #fff; width: 100%; min-width: 0;
    grid-column: 1 / span var(--cid-row, 1); border-top-right-radius: var(--r);
  }
  .cid-minimal-poliform__cid_minimalist .cid-notch-line { padding: 0 24px 40px 4px; }
  .cid-minimal-poliform__cid_minimalist .cid-notch-line:first-child { padding-top: 32px; }
  .cid-minimal-poliform__cid_minimalist .cid-notch-line:last-child { padding-bottom: 28px; }
  .cid-minimal-poliform__cid_minimalist .cid-notch-row::after {
    content: ""; position: absolute; bottom: 0; left: 100%;
    width: var(--r); height: var(--r);
    background: radial-gradient(circle at 100% 0, transparent var(--r), #fff calc(var(--r) + .5px));
    pointer-events: none;
  }
  .cid-minimal-poliform__cid_minimalist .cid-tag {
    display: inline-flex; align-items: center; font-size: 13px; font-weight: 500;
    padding: 9px 20px; border-radius: 40px;
    background: transparent; color: #1a1512; border: 1px solid rgba(0,0,0,.35);
  }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.28), transparent 40%); pointer-events: none; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__tag { position: absolute; left: 22px; top: 22px; z-index: 1; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__tag .cid-tag { background: rgba(255,255,255,.08); color: #fff; border: 1px solid rgba(255,255,255,.55); }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__title { display: block; margin: 0; color: #1c1714; }
  .cid-minimal-poliform__cid_minimalist .cid-minimal__side { display: flex; flex-direction: column; gap: 16px; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card { border-radius: 22px; overflow: hidden; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--light { background: #f1ece4; padding: 30px; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--light .cid-tag { margin-bottom: 22px; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--light .cid-side-small { font-size: 13px; color: #4a443d; margin: 0 0 18px; line-height: 1.5; max-width: 230px; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--light h3 { font-size: 30px; font-weight: 700; line-height: 1.08; letter-spacing: -.02em; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--img { position: relative; flex: 1 1 auto; min-height: 250px; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--img > img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cid-minimal-poliform__cid_minimalist .cid-side-card--img::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.28), transparent 55%); }
  .cid-minimal-poliform__cid_minimalist .cid-side-overlay { position: absolute; left: 22px; top: 22px; right: 22px; z-index: 1; }
  .cid-minimal-poliform__cid_minimalist .cid-side-overlay .cid-tag { background: rgba(255,255,255,.08); color: #fff; border: 1px solid rgba(255,255,255,.55); }
  .cid-minimal-poliform__cid_minimalist .cid-side-overlay p { color: #fff; font-size: 16px; font-weight: 500; margin-top: 14px; max-width: 200px; line-height: 1.35; }
  .cid-minimal-poliform__cid_minimalist .cid-circle-btn {
    display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%;
    border: none; background: #fff; color: #000; cursor: pointer; font-size: 17px; transition: transform .2s;
    position: absolute; margin-right: -1rem; margin-bottom: -1rem; right: 0; bottom: 0; z-index: 1;
    border: 1rem solid #fff; box-sizing: content-box; text-decoration: none;
  }
  .cid-minimal-poliform__cid_minimalist .cid-circle-btn,
  .cid-minimal-poliform__cid_minimalist .cid-circle-btn span { color: #000; }
  .cid-minimal-poliform__cid_minimalist .cid-circle-btn:hover { transform: scale(1.08); }

  @media (max-width: 980px) {
    .cid-minimal-poliform__cid_minimalist { grid-template-columns: 1fr; gap: 24px; margin: 4rem 18px 0; }
    .cid-minimal-poliform__cid_minimalist .cid-minimal__photo { height: auto; min-height: 0; aspect-ratio: 4 / 3; }
    .cid-minimal-poliform__cid_minimalist .cid-minimal__side { flex-direction: row; }
    .cid-minimal-poliform__cid_minimalist .cid-side-card { flex: 1 1 0; }
  }
  @media (max-width: 720px) {
    .cid-minimal-poliform__cid_minimalist .cid-minimal__side { flex-direction: column; }
    .cid-minimal-poliform__cid_minimalist .cid-side-card--light h3 { font-size: 26px; }
  }`,
        }}
      />
      <section className="cid-minimal-poliform__cid_minimalist">
        <div className="cid-minimal__left">
          <div className="cid-minimal__photo">
            <img
              src={
                'https://images.unsplash.com/photo-1567016432779-094069958ea5?q=80&w=1200&auto=format&fit=crop'
              }
              alt="Modern minimalist living room"
              loading="lazy"
            />
            <div className="cid-minimal__tag">
              <span className="cid-tag">{'Georgeus Interior'}</span>
            </div>
            <div className="cid-minimal__notch">
              <div
                className="cid-notch-row cid-notch-line"
                style={{ '--cid-row': '1' } as CSSProperties}
              >
                <h2 className="cid-heading cid-minimal__title">{'Modern'}</h2>
              </div>
              <div
                className="cid-notch-row cid-notch-line"
                style={{ '--cid-row': '2' } as CSSProperties}
              >
                <h2 className="cid-heading cid-minimal__title">
                  {'Minimalist'}
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div className="cid-minimal__side">
          <div className="cid-side-card cid-side-card--light">
            <span className="cid-tag">{'Aesthetic'}</span>
            <p className="cid-side-small">
              {'Aesthetic furniture where every piece tells a story of style'}
            </p>
            <h3>
              {'Into a gallery'}
              <br />
              {'of elegance'}
            </h3>
          </div>
          <div className="cid-side-card cid-side-card--img">
            <img
              src={
                'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop'
              }
              alt="Designer furniture"
              loading="lazy"
            />
            <div className="cid-side-overlay">
              <span className="cid-tag">{'Best Furniture'}</span>
              <p>{'Indulge in the artistry of everyday living'}</p>
            </div>
            <a className="cid-circle-btn" href="#" aria-label="View">
              <span>{'↗'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function PoliformCidStats() {
  return (
    <div id="shopify-section-poliform__cid_stats" className="shopify-section">
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-stats-poliform__cid_stats {
    margin: 0 36px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    padding: 72px 6px 64px;
  }
  .cid-stats-poliform__cid_stats .cid-stat { display: flex; flex-direction: column; gap: 12px; align-items: center; text-align: center; }
  .cid-stats-poliform__cid_stats .cid-stat__num {
    font-weight: 600; line-height: 1; letter-spacing: -.04em; color: #1c1714;
    font-size: clamp(40px, 5.5vw, 70px);
  }
  .cid-stats-poliform__cid_stats .cid-stat__num sup { font-size: .42em; font-weight: 600; top: -.7em; }
  .cid-stats-poliform__cid_stats .cid-stat__label { font-size: 15px; color: #8a8077; }

  @media (max-width: 980px) {
    .cid-stats-poliform__cid_stats { grid-template-columns: repeat(2, 1fr); gap: 34px; padding: 44px 0; margin: 0 18px; }
  }
  @media (max-width: 560px) {
    .cid-stats-poliform__cid_stats { gap: 24px; }
  }`,
        }}
      />
      <section className="cid-stats-poliform__cid_stats">
        <div className="cid-stat">
          <span className="cid-stat__num">{'500+'}</span>
          <span className="cid-stat__label">{'Products'}</span>
        </div>
        <div className="cid-stat">
          <span className="cid-stat__num">{'20+'}</span>
          <span className="cid-stat__label">{'Projects'}</span>
        </div>
        <div className="cid-stat">
          <span className="cid-stat__num">{'50+'}</span>
          <span className="cid-stat__label">{'Satisfied Customers'}</span>
        </div>
        <div className="cid-stat">
          <span className="cid-stat__num">
            {'1'}
            <sup>{'st'}</sup>
          </span>
          <span className="cid-stat__label">{'Top 1 in Paris'}</span>
        </div>
      </section>
    </div>
  );
}

function PoliformCidTimeless() {
  return (
    <div
      id="shopify-section-poliform__cid_timeless"
      className="shopify-section"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-timeless-poliform__cid_timeless {
    margin: 0 36px;
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    gap: 80px;
    align-items: center;
    padding: 40px 0 90px;
  }
  .cid-timeless-poliform__cid_timeless .cid-timeless__img { border-radius: 36px; overflow: hidden; width: 100%; aspect-ratio: 1 / 1; }
  .cid-timeless-poliform__cid_timeless .cid-timeless__img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cid-timeless-poliform__cid_timeless .cid-eyebrow { font-size: 15px; font-weight: 600; color: #1c1714; }
  .cid-timeless-poliform__cid_timeless .cid-heading { margin: 28px 0 26px; }
  .cid-timeless-poliform__cid_timeless .cid-timeless__text p { font-size: 17px; color: #8a8077; line-height: 1.6; max-width: 420px; margin-bottom: 34px; }
  .cid-timeless-poliform__cid_timeless .cid-btn {
    display: inline-flex; align-items: center; gap: 10px; font-weight: 500; text-decoration: none;
    white-space: nowrap; transition: opacity .2s;
    background: #1a1512; color: #fff; border-radius: 8px; padding: 14px 22px; font-size: 14px;
  }
  .cid-timeless-poliform__cid_timeless .cid-btn:hover { opacity: .82; }
  .cid-timeless-poliform__cid_timeless .cid-btn .arr { font-size: 13px; }

  @media (max-width: 980px) {
    .cid-timeless-poliform__cid_timeless { grid-template-columns: 1fr; gap: 32px; padding: 24px 0 60px; margin: 0 18px; }
    .cid-timeless-poliform__cid_timeless .cid-timeless__img { aspect-ratio: 16 / 11; }
    .cid-timeless-poliform__cid_timeless .cid-timeless__text p { max-width: none; }
  }`,
        }}
      />
      <section className="cid-timeless-poliform__cid_timeless">
        <div className="cid-timeless__img">
          <img
            src={
              'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop'
            }
            alt="Modern style living room"
            loading="lazy"
          />
        </div>
        <div className="cid-timeless__text">
          <span className="cid-eyebrow">{'Elegance • Timeless'}</span>
          <h2 className="cid-heading">
            {'Modern Style'}
            <br />
            {'Timeless Charm'}
          </h2>
          <p>
            {
              "Discover Poliform's 2024 preview, featuring sofas, chairs, and armchairs embodying diverse lifestyle concepts, alongside striking tables, coffee tables, and sideboards."
            }
          </p>
          <a href="#" className="cid-btn">
            {'About Us '}
            <span className="arr">{'→'}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

function PoliformCidCollection() {
  return (
    <div
      id="shopify-section-poliform__cid_collection"
      className="shopify-section"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-collection-poliform__cid_collection { margin: 0 36px; padding-bottom: 80px; }
  .cid-collection-poliform__cid_collection .cid-collection__head {
    display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; margin-bottom: 5rem;
  }
  .cid-collection-poliform__cid_collection .cid-collection__head-right { max-width: 310px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; }
  .cid-collection-poliform__cid_collection .cid-collection__head-right p { font-size: 12px; color: #8a8077; line-height: 1.7; }
  .cid-collection-poliform__cid_collection .cid-btn {
    display: inline-flex; align-items: center; gap: 10px; font-size: 12px; font-weight: 500;
    padding: 12px 20px; border-radius: 40px; text-decoration: none; white-space: nowrap; transition: opacity .2s;
    background: #1a1512; color: #fff; margin-bottom: 18px;
  }
  .cid-collection-poliform__cid_collection .cid-btn:hover { opacity: .82; }
  .cid-collection-poliform__cid_collection .cid-btn .arr { font-size: 13px; }

  .cid-collection-poliform__cid_collection .cid-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 224px; gap: 18px;
  }
  .cid-collection-poliform__cid_collection .cid-card { position: relative; border-radius: 16px; overflow: hidden; }
  .cid-collection-poliform__cid_collection .cid-card img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s ease; }
  .cid-collection-poliform__cid_collection .cid-card:hover img { transform: scale(1.05); }
  .cid-collection-poliform__cid_collection .cid-card__shade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 55%, rgba(0,0,0,.55)); }
  .cid-collection-poliform__cid_collection .cid-card__label {
    position: absolute; left: 18px; right: 16px; bottom: 16px; display: flex; align-items: center; justify-content: space-between;
  }
  .cid-collection-poliform__cid_collection .cid-card__label span { color: #fff; font-weight: 600; font-size: 19px; letter-spacing: -.02em; }
  .cid-collection-poliform__cid_collection .cid-circle-btn {
    display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%;
    border: none; background: rgba(255,255,255,.95); color: #000; cursor: pointer; font-size: 13px;
    transition: transform .2s; text-decoration: none;
  }
  .cid-collection-poliform__cid_collection .cid-circle-btn,
  .cid-collection-poliform__cid_collection .cid-circle-btn span { color: #000; }
  .cid-collection-poliform__cid_collection .cid-circle-btn:hover { transform: scale(1.08); }

  /* mondrian layout positions */
  .cid-collection-poliform__cid_collection .cid-card:nth-child(1) { grid-column: 1; grid-row: 1; }
  .cid-collection-poliform__cid_collection .cid-card:nth-child(2) { grid-column: 2; grid-row: 1 / span 2; }
  .cid-collection-poliform__cid_collection .cid-card:nth-child(3) { grid-column: 3; grid-row: 1; }
  .cid-collection-poliform__cid_collection .cid-card:nth-child(4) { grid-column: 1; grid-row: 2 / span 2; }
  .cid-collection-poliform__cid_collection .cid-card:nth-child(5) { grid-column: 2; grid-row: 3; }
  .cid-collection-poliform__cid_collection .cid-card:nth-child(6) { grid-column: 3; grid-row: 2 / span 2; }

  @media (max-width: 980px) {
    .cid-collection-poliform__cid_collection { margin: 0 18px; }
    .cid-collection-poliform__cid_collection .cid-collection__head { flex-direction: column; gap: 24px; }
    .cid-collection-poliform__cid_collection .cid-collection__head-right { max-width: none; text-align: left; align-items: flex-start; }
    .cid-collection-poliform__cid_collection .cid-grid { grid-template-columns: 1fr 1fr; grid-auto-rows: 190px; }
    .cid-collection-poliform__cid_collection .cid-card:nth-child(n) { grid-column: auto; grid-row: auto; }
  }
  @media (max-width: 560px) {
    .cid-collection-poliform__cid_collection .cid-grid { grid-template-columns: 1fr; grid-auto-rows: 220px; }
    .cid-collection-poliform__cid_collection .cid-btn { width: 100%; justify-content: center; }
  }`,
        }}
      />
      <section className="cid-collection-poliform__cid_collection">
        <div className="cid-collection__head">
          <h2 className="cid-heading">
            {'Explore Our Proudly'}
            <br />
            {'Collection'}
          </h2>
          <div className="cid-collection__head-right">
            <a href="#" className="cid-btn">
              {'View More '}
              <span className="arr">{'→'}</span>
            </a>
            <p>
              {
                'Poliform will showcase its vision of contemporary architecture, interior design trends, and innovative living at Salone del Mobile.Milano 2024.'
              }
            </p>
          </div>
        </div>
        <div className="cid-grid">
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=900&auto=format&fit=crop'
              }
              alt="Mondrian"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Mondrian'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Mondrian">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=900&auto=format&fit=crop'
              }
              alt="Nirnia"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Nirnia'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Nirnia">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=900&auto=format&fit=crop'
              }
              alt="Artex"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Artex'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Artex">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=900&auto=format&fit=crop'
              }
              alt="Brera"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Brera'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Brera">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop'
              }
              alt="Alea Pro"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Alea Pro'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Alea Pro">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
          <article className="cid-card">
            <img
              src={
                'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=900&auto=format&fit=crop'
              }
              alt="Nirnia"
              loading="lazy"
            />
            <div className="cid-card__shade" />
            <div className="cid-card__label">
              <span>{'Nirnia'}</span>
              <a className="cid-circle-btn" href="#" aria-label="View Nirnia">
                <span>{'↗'}</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function PoliformFooterGroupCidFooter() {
  return (
    <div
      id="shopify-section-poliform-footer-group__cid_footer"
      className="shopify-section"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `.cid-footer-poliform-footer-group__cid_footer {
    background: #0c0a08;
    color: #fff;
    padding: 50px 0;
    font-family: 'Inter', sans-serif;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__top,
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__cols {
    max-width: min(var(--page-width), 100%);
    margin-left: auto;
    margin-right: auto;
    padding-left: 36px;
    padding-right: 36px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__top {
    display: grid;
    grid-template-columns: 1.45fr 1fr;
    gap: 48px;
    align-items: center;
    padding-bottom: 56px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__cta .cid-heading { margin: 0 0 24px; color: #fff; }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__cta p {
    font-size: 11.5px;
    color: rgba(255,255,255,.55);
    line-height: 1.85;
    max-width: 440px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__img {
    border-radius: 16px;
    overflow: hidden;
    height: 195px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__cols {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr auto;
    gap: 40px;
    align-items: end;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__col {
    display: flex;
    flex-direction: column;
    gap: 13px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__col h4 {
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 4px;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__col a {
    font-size: 11.5px;
    color: rgba(255,255,255,.5);
    text-decoration: none;
    transition: color .2s;
  }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__col a:hover { color: #fff; }
  .cid-footer-poliform-footer-group__cid_footer .cid-footer__logo {
    font-weight: 700;
    font-size: 58px;
    letter-spacing: -.03em;
    text-align: right;
    align-self: end;
  }

  @media (max-width: 980px) {
    .cid-footer-poliform-footer-group__cid_footer { padding: 40px 0; }
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__top,
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__cols { padding-left: 18px; padding-right: 18px; }
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__top { grid-template-columns: 1fr; gap: 28px; padding-bottom: 40px; }
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__cols { grid-template-columns: 1fr 1fr; }
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__logo { grid-column: span 2; text-align: left; margin-top: 10px; }
  }
  @media (max-width: 560px) {
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__cols { grid-template-columns: 1fr; gap: 28px; }
    .cid-footer-poliform-footer-group__cid_footer .cid-footer__logo { grid-column: auto; }
  }`,
        }}
      />
      <footer className="cid-footer-poliform-footer-group__cid_footer full-width">
        <div className="cid-footer__top">
          <div className="cid-footer__cta">
            <h2 className="cid-heading">
              {'Engage with Us in'}
              <br />
              {'Conversation.'}
            </h2>
            <p>
              {
                "In a global world based on communication, a brand must look beyond its borders, open up to new experiences, and dare to be different. Meeting the brightest minds of one's time is the most effective way to nurture creativity."
              }
            </p>
          </div>
          <div className="cid-footer__img">
            <img
              src={
                'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=900&auto=format&fit=crop'
              }
              alt="Engage with Us inConversation."
              loading="lazy"
            />
          </div>
        </div>
        <div className="cid-footer__cols">
          <div className="cid-footer__col">
            <h4>{'About'}</h4>
            <a href="#">{'Our Story'}</a>
            <a href="#">{'Store Locator'}</a>
            <a href="#">{'Sustainability'}</a>
            <a href="#">{'Careers'}</a>
            <a href="#">{'Contact'}</a>
          </div>
          <div className="cid-footer__col">
            <h4>{'Customer Service'}</h4>
            <a href="#">{'Prices and Payments'}</a>
            <a href="#">{'Shipping'}</a>
            <a href="#">{'Return Policy'}</a>
            <a href="#">{'Terms of Service'}</a>
            <a href="#">{'Privacy Policy'}</a>
          </div>
          <div className="cid-footer__col">
            <h4>{'Social Media'}</h4>
            <a href="#">{'Instagram'}</a>
            <a href="#">{'Facebook'}</a>
            <a href="#">{'LinkedIn'}</a>
          </div>
          <div className="cid-footer__logo">{'Poliform'}</div>
        </div>
      </footer>
    </div>
  );
}
