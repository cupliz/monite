import type { CSSProperties } from 'react';

export const title = 'Svarga – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/svarga" />
      <meta
        name="description"
        content="Svarga Hotel and Resort in Sanur, Bali. Villas and suites a short walk from the water, with a pool, terrace breakfast, and a desk that arranges the stay."
      />
      <link
        rel="preload"
        as="image"
        href="/showcase-assets/svarga-hero-800.webp"
        imageSrcSet="/showcase-assets/svarga-hero-800.webp 800w, /showcase-assets/svarga-hero-1600.webp 1600w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/svarga" />
      <meta property="og:title" content="Svarga" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Svarga" />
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
      <SvargaHeaderGroupHeader />
      <main id="MainContent" role="main">
        <SvargaHero />
        <SvargaIntro />
        <SvargaBooking />
        <SvargaVillas />
        <SvargaFilm />
        <SvargaRooms />
        <SvargaHighlights />
        <SvargaGallery />
        <SvargaStories />
        <SvargaJournal />
      </main>
      <SvargaFooterGroupFooter />
    </>
  );
}

function SvargaHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-svarga-header-group__header"
      className="shopify-section svarga-header"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `:root {
      --paper: #f2f4f3;
      --blue: #7c98ac;
      --blue-ink: #24343c;
      --peach: #ffc393;
      --peach-deep: #f3b07a;
      --ink: #1a1a1a;
      --muted: #5e6866;
      --line: rgba(26, 26, 26, 0.12);
      --max: 1160px;
      --serif: "Playfair Display", Georgia, serif;
      --sans: "Outfit", sans-serif;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--paper);
      color: var(--ink);
      font-family: var(--sans);
      font-weight: 400;
      line-height: 1.5;
    }
    img { max-width: 100%; display: block; }
    img[data-src] { background: #d7ddd8; }
    button, input, select { font-family: inherit; }
    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; }

    .wrap {
      width: min(var(--max), calc(100% - 56px));
      margin-inline: auto;
    }

    .eyebrow {
      margin: 0 0 14px;
      font-size: 11px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-weight: 500;
    }
    .eyebrow .mark {
      display: block;
      width: 42px;
      height: 2px;
      background: var(--peach);
      margin-top: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: var(--peach);
      color: #1c1c1c;
      border: 0;
      border-radius: 999px;
      padding: 12px 18px 12px 20px;
      font-size: 14px;
      font-weight: 500;
      line-height: 1;
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .btn:hover { background: var(--peach-deep); }
    .btn svg { width: 14px; height: 14px; }

    .site-header {
      position: absolute;
      z-index: 20;
      top: 0;
      left: 0;
      right: 0;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 26px 36px 0;
      color: #fff;
    }
    .menu-btn, .header-links {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: 0;
      color: inherit;
      letter-spacing: 0.18em;
      font-size: 12px;
      font-weight: 500;
      padding: 0;
    }
    .header-links { justify-self: end; gap: 14px; }
    .header-links span { opacity: 0.7; }
    .brand {
      text-align: center;
      color: #fff;
    }
    .brand strong {
      display: block;
      font-family: var(--serif);
      font-weight: 500;
      letter-spacing: 0.42em;
      font-size: 22px;
      padding-left: 0.42em;
    }
    .brand small {
      display: block;
      margin-top: 3px;
      font-size: 8px;
      letter-spacing: 0.34em;
      font-weight: 500;
      opacity: 0.9;
    }
    .burger {
      width: 18px;
      height: 10px;
      display: grid;
      gap: 4px;
    }
    .burger i {
      display: block;
      height: 1px;
      background: currentColor;
    }

    .hero {
      position: relative;
      aspect-ratio: 610 / 326;
      background: #1a242c;
      color: #fff;
      container-type: inline-size;
      overflow: clip;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      object-fit: cover;
      object-position: 68% center;
      z-index: 0;
    }
    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(18, 26, 34, 0.42) 0%, rgba(18, 26, 34, 0.12) 42%, transparent 68%);
      pointer-events: none;
      z-index: 1;
    }
    .hero h1 { margin: 0; }
    .hero-title,
    .hero-sub,
    .hero-lead,
    .hero-book,
    .hero-watch {
      position: absolute;
      z-index: 2;
      margin: 0;
    }
    .hero-title,
    .hero-sub {
      left: 5.6%;
      font-family: "Fraunces", Georgia, serif;
      font-weight: 500;
      font-size: 6.45cqi;
      line-height: 0.92;
      letter-spacing: -0.02em;
    }
    .hero-title { top: 26.4%; }
    .hero-sub {
      top: 39.6%;
      display: flex;
      align-items: center;
      gap: 1.7cqi;
    }
    .hero-sub i {
      width: 5.4cqi;
      height: 1px;
      background: rgba(255, 255, 255, 0.92);
      flex: none;
    }
    .hero-lead {
      left: 5.4%;
      top: 70.2%;
      width: 37%;
      font-family: "Sarabun", var(--sans);
      font-weight: 300;
      font-size: 1.22cqi;
      line-height: 1.38;
      color: rgba(255, 255, 255, 0.94);
    }
    .hero-book {
      left: 5.4%;
      top: 86%;
      display: inline-flex;
      align-items: center;
      gap: 0.7cqi;
      background: #ffc393;
      color: #1c1c1c;
      border-radius: 999px;
      padding: 0.86cqi 1.3cqi 0.86cqi 1.5cqi;
      font-size: 1.12cqi;
      font-weight: 500;
      line-height: 1;
    }
    .hero-book:hover { background: var(--peach-deep); }
    .hero-book svg { width: 1.05cqi; height: 1.05cqi; }
    .hero-watch {
      left: 66.05%;
      top: 69.2%;
      width: 29.5%;
      height: 23.9%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3%;
      padding: 0 2.6% 0 4.2%;
      border: 0;
      border-radius: 1.55cqi;
      background: rgba(255, 255, 255, 0.5);
      -webkit-backdrop-filter: blur(14px) saturate(1.15);
      backdrop-filter: blur(14px) saturate(1.15);
      box-shadow: 0 12px 28px rgba(16, 20, 24, 0.14);
      color: #fff;
      text-align: left;
    }
    .hero-watch > span:first-child {
      font-weight: 600;
      font-size: 1.72cqi;
      line-height: 1.22;
      letter-spacing: -0.01em;
    }
    .hero-thumb {
      position: relative;
      width: 42%;
      height: 82%;
      border-radius: 0.7cqi;
      overflow: hidden;
      flex: none;
    }
    .hero-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero-thumb .play {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 38%;
      aspect-ratio: 1;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: #fff;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
    }
    .hero-thumb .play i {
      display: block;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0.42cqi 0 0.42cqi 0.68cqi;
      border-color: transparent transparent transparent #1a1a1a;
      margin-left: 0.16cqi;
    }

    @media (prefers-reduced-motion: no-preference) {
      .site-header { animation: sv-fade 0.9s ease both; }
      .hero-bg { animation: sv-hero-zoom 2.4s cubic-bezier(0.2, 0.7, 0.2, 1); }
      .hero-title,
      .hero-sub,
      .hero-lead,
      .hero-book,
      .hero-watch { animation: sv-rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--sv-d, 0s) backwards; }
      .hero-title { --sv-d: 0.1s; }
      .hero-sub { --sv-d: 0.25s; }
      .hero-lead { --sv-d: 0.4s; }
      .hero-book { --sv-d: 0.55s; }
      .hero-watch { --sv-d: 0.65s; }
      .hero-sub i { transform-origin: left center; animation: sv-line 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.5s backwards; }
    }
    @keyframes sv-fade { from { opacity: 0; } }
    @keyframes sv-hero-zoom { from { transform: scale(1.08); } }
    @keyframes sv-rise { from { opacity: 0; transform: translateY(24px); } }
    @keyframes sv-line { from { transform: scaleX(0); } }

    @media (max-width: 980px) {
      .site-header { padding: 18px 16px 0; }
      .header-links { display: none; }
      .hero {
        aspect-ratio: auto;
        min-height: 640px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 14px;
        padding: 112px 22px 24px;
      }
      .hero-bg { object-position: 70% center; }
      .hero-title,
      .hero-sub,
      .hero-lead,
      .hero-book,
      .hero-watch {
        position: relative;
        left: auto;
        top: auto;
        width: auto;
      }
      .hero-title,
      .hero-sub { font-size: 46px; }
      .hero-sub i { width: 48px; }
      .hero-lead { font-size: 16px; line-height: 1.5; width: min(100%, 38em); }
      .hero-book { align-self: flex-start; font-size: 15px; padding: 12px 16px 12px 18px; }
      .hero-book svg { width: 14px; height: 14px; }
      .hero-watch { width: min(100%, 420px); height: 104px; border-radius: 16px; align-self: flex-end; }
      .hero-watch > span:first-child { font-size: 18px; }
      .hero-thumb { border-radius: 10px; }
      .hero-thumb .play i { border-width: 6px 0 6px 10px; margin-left: 2px; }
    }
    @media (max-width: 640px) {
      .hero { min-height: 720px; }
      .hero-title, .hero-sub { font-size: 38px; }
      .hero-watch { align-self: stretch; width: 100%; }
    }`,
        }}
      />
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <header className="site-header">
        <button
          className="menu-btn"
          type="button"
          aria-expanded="false"
          aria-controls="nav"
          data-open-nav=""
        >
          <span className="burger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          {' Menu '}
        </button>
        <a className="brand" href="#top">
          <strong>{'SVARGA'}</strong>
          <small>{'HOTEL & RESORT'}</small>
        </a>
        <div className="header-links">
          <a href="#book">{'Apply'}</a>
          <span>{'|'}</span>
          <a href="#book">{'Login'}</a>
        </div>
      </header>
      <div className="nav-panel" id="nav">
        <div className="nav-sheet">
          <header>
            <a
              className="brand"
              href="#top"
              style={{ color: '#1a1a1a' } as CSSProperties}
            >
              <strong>{'SVARGA'}</strong>
              <small>{'HOTEL & RESORT'}</small>
            </a>
            <button type="button" data-close-nav="">
              {'Close'}
            </button>
          </header>
          <a href="#stay">{'Stay'}</a>
          <a href="#villas">{'Villas'}</a>
          <a href="#rooms">{'Rooms'}</a>
          <a href="#highlights">{'Highlights'}</a>
          <a href="#stories">{'Stories'}</a>
          <a href="#journal">{'Journal'}</a>
          <a href="#book">{'Book'}</a>
        </div>
      </div>
    </div>
  );
}

function SvargaHero() {
  return (
    <div
      id="shopify-section-svarga__hero"
      className="shopify-section svarga-hero"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `:root {
      --paper: #f2f4f3;
      --blue: #7c98ac;
      --blue-ink: #24343c;
      --peach: #ffc393;
      --peach-deep: #f3b07a;
      --ink: #1a1a1a;
      --muted: #5e6866;
      --line: rgba(26, 26, 26, 0.12);
      --max: 1160px;
      --serif: "Playfair Display", Georgia, serif;
      --sans: "Outfit", sans-serif;
    }

    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--paper);
      color: var(--ink);
      font-family: var(--sans);
      font-weight: 400;
      line-height: 1.5;
    }
    img { max-width: 100%; display: block; }
    img[data-src] { background: #d7ddd8; }
    button, input, select { font-family: inherit; }
    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; }

    .wrap {
      width: min(var(--max), calc(100% - 56px));
      margin-inline: auto;
    }

    .eyebrow {
      margin: 0 0 14px;
      font-size: 11px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-weight: 500;
    }
    .eyebrow .mark {
      display: block;
      width: 42px;
      height: 2px;
      background: var(--peach);
      margin-top: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: var(--peach);
      color: #1c1c1c;
      border: 0;
      border-radius: 999px;
      padding: 12px 18px 12px 20px;
      font-size: 14px;
      font-weight: 500;
      line-height: 1;
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .btn:hover { background: var(--peach-deep); }
    .btn svg { width: 14px; height: 14px; }

    .site-header {
      position: absolute;
      z-index: 20;
      top: 0;
      left: 0;
      right: 0;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 26px 36px 0;
      color: #fff;
    }
    .menu-btn, .header-links {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: 0;
      color: inherit;
      letter-spacing: 0.18em;
      font-size: 12px;
      font-weight: 500;
      padding: 0;
    }
    .header-links { justify-self: end; gap: 14px; }
    .header-links span { opacity: 0.7; }
    .brand {
      text-align: center;
      color: #fff;
    }
    .brand strong {
      display: block;
      font-family: var(--serif);
      font-weight: 500;
      letter-spacing: 0.42em;
      font-size: 22px;
      padding-left: 0.42em;
    }
    .brand small {
      display: block;
      margin-top: 3px;
      font-size: 8px;
      letter-spacing: 0.34em;
      font-weight: 500;
      opacity: 0.9;
    }
    .burger {
      width: 18px;
      height: 10px;
      display: grid;
      gap: 4px;
    }
    .burger i {
      display: block;
      height: 1px;
      background: currentColor;
    }

    .hero {
      position: relative;
      aspect-ratio: 610 / 326;
      background: #1a242c;
      color: #fff;
      container-type: inline-size;
      overflow: clip;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      object-fit: cover;
      object-position: 68% center;
      z-index: 0;
    }
    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(18, 26, 34, 0.42) 0%, rgba(18, 26, 34, 0.12) 42%, transparent 68%);
      pointer-events: none;
      z-index: 1;
    }
    .hero h1 { margin: 0; }
    .hero-title,
    .hero-sub,
    .hero-lead,
    .hero-book,
    .hero-watch {
      position: absolute;
      z-index: 2;
      margin: 0;
    }
    .hero-title,
    .hero-sub {
      left: 5.6%;
      font-family: "Fraunces", Georgia, serif;
      font-weight: 500;
      font-size: 6.45cqi;
      line-height: 0.92;
      letter-spacing: -0.02em;
    }
    .hero-title { top: 26.4%; }
    .hero-sub {
      top: 39.6%;
      display: flex;
      align-items: center;
      gap: 1.7cqi;
    }
    .hero-sub i {
      width: 5.4cqi;
      height: 1px;
      background: rgba(255, 255, 255, 0.92);
      flex: none;
    }
    .hero-lead {
      left: 5.4%;
      top: 70.2%;
      width: 37%;
      font-family: "Sarabun", var(--sans);
      font-weight: 300;
      font-size: 1.22cqi;
      line-height: 1.38;
      color: rgba(255, 255, 255, 0.94);
    }
    .hero-book {
      left: 5.4%;
      top: 86%;
      display: inline-flex;
      align-items: center;
      gap: 0.7cqi;
      background: #ffc393;
      color: #1c1c1c;
      border-radius: 999px;
      padding: 0.86cqi 1.3cqi 0.86cqi 1.5cqi;
      font-size: 1.12cqi;
      font-weight: 500;
      line-height: 1;
    }
    .hero-book:hover { background: var(--peach-deep); }
    .hero-book svg { width: 1.05cqi; height: 1.05cqi; }
    .hero-watch {
      left: 66.05%;
      top: 69.2%;
      width: 29.5%;
      height: 23.9%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 3%;
      padding: 0 2.6% 0 4.2%;
      border: 0;
      border-radius: 1.55cqi;
      background: rgba(255, 255, 255, 0.5);
      -webkit-backdrop-filter: blur(14px) saturate(1.15);
      backdrop-filter: blur(14px) saturate(1.15);
      box-shadow: 0 12px 28px rgba(16, 20, 24, 0.14);
      color: #fff;
      text-align: left;
    }
    .hero-watch > span:first-child {
      font-weight: 600;
      font-size: 1.72cqi;
      line-height: 1.22;
      letter-spacing: -0.01em;
    }
    .hero-thumb {
      position: relative;
      width: 42%;
      height: 82%;
      border-radius: 0.7cqi;
      overflow: hidden;
      flex: none;
    }
    .hero-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .hero-thumb .play {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 38%;
      aspect-ratio: 1;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: #fff;
      display: grid;
      place-items: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
    }
    .hero-thumb .play i {
      display: block;
      width: 0;
      height: 0;
      border-style: solid;
      border-width: 0.42cqi 0 0.42cqi 0.68cqi;
      border-color: transparent transparent transparent #1a1a1a;
      margin-left: 0.16cqi;
    }

    @media (prefers-reduced-motion: no-preference) {
      .site-header { animation: sv-fade 0.9s ease both; }
      .hero-bg { animation: sv-hero-zoom 2.4s cubic-bezier(0.2, 0.7, 0.2, 1); }
      .hero-title,
      .hero-sub,
      .hero-lead,
      .hero-book,
      .hero-watch { animation: sv-rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) var(--sv-d, 0s) backwards; }
      .hero-title { --sv-d: 0.1s; }
      .hero-sub { --sv-d: 0.25s; }
      .hero-lead { --sv-d: 0.4s; }
      .hero-book { --sv-d: 0.55s; }
      .hero-watch { --sv-d: 0.65s; }
      .hero-sub i { transform-origin: left center; animation: sv-line 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.5s backwards; }
    }
    @keyframes sv-fade { from { opacity: 0; } }
    @keyframes sv-hero-zoom { from { transform: scale(1.08); } }
    @keyframes sv-rise { from { opacity: 0; transform: translateY(24px); } }
    @keyframes sv-line { from { transform: scaleX(0); } }

    @media (max-width: 980px) {
      .site-header { padding: 18px 16px 0; }
      .header-links { display: none; }
      .hero {
        aspect-ratio: auto;
        min-height: 640px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 14px;
        padding: 112px 22px 24px;
      }
      .hero-bg { object-position: 70% center; }
      .hero-title,
      .hero-sub,
      .hero-lead,
      .hero-book,
      .hero-watch {
        position: relative;
        left: auto;
        top: auto;
        width: auto;
      }
      .hero-title,
      .hero-sub { font-size: 46px; }
      .hero-sub i { width: 48px; }
      .hero-lead { font-size: 16px; line-height: 1.5; width: min(100%, 38em); }
      .hero-book { align-self: flex-start; font-size: 15px; padding: 12px 16px 12px 18px; }
      .hero-book svg { width: 14px; height: 14px; }
      .hero-watch { width: min(100%, 420px); height: 104px; border-radius: 16px; align-self: flex-end; }
      .hero-watch > span:first-child { font-size: 18px; }
      .hero-thumb { border-radius: 10px; }
      .hero-thumb .play i { border-width: 6px 0 6px 10px; margin-left: 2px; }
    }
    @media (max-width: 640px) {
      .hero { min-height: 720px; }
      .hero-title, .hero-sub { font-size: 38px; }
      .hero-watch { align-self: stretch; width: 100%; }
    }`,
        }}
      />
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="hero" id="top" aria-label="Unlock Your Best Stays">
        <img
          className="hero-bg"
          src="/showcase-assets/svarga-hero-1600.webp"
          srcSet="/showcase-assets/svarga-hero-800.webp 800w, /showcase-assets/svarga-hero-1600.webp 1600w"
          sizes="100vw"
          alt="Palm-lined pool at Svarga Hotel and Resort"
          width="1600"
          height="855"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <h1>
          <span className="hero-title">{'Unlock Your'}</span>
          <span className="hero-sub">
            <i />
            {'Best Stays'}
          </span>
        </h1>
        <p className="hero-lead">
          {
            'Welcome to Svarga, a luxury hotel & resort offering an unrivaled experience of comfort, elegance and personal service. With lavish amenities, sophisticated design and attention to detail, the luxury hotel caters to guests seeking a luxurious and exclusive stay.'
          }
        </p>
        <a className="hero-book" href="#book">
          {'Book Now '}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            width="16"
            height="16"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </a>
        <button className="hero-watch" type="button" data-open-film="">
          <span>
            {'Watch A Video'}
            <br />
            {'About Us'}
          </span>
          <span className="hero-thumb">
            <img
              className=""
              src="/showcase-assets/svarga-hero-thumb.webp"
              alt=""
              width="400"
              height="333"
              loading="eager"
              decoding="async"
              fetchPriority="low"
            />
            <i className="play" aria-hidden="true">
              <i />
            </i>
          </span>
        </button>
      </section>
    </div>
  );
}

function SvargaIntro() {
  return (
    <div
      id="shopify-section-svarga__intro"
      className="shopify-section svarga-intro"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="luxury" id="stay">
        <div className="wrap">
          <div>
            <p className="eyebrow">
              {'The Luxury Hotel'}
              <span className="mark" />
            </p>
            <h2>{'Enjoy a Luxury Experience'}</h2>
            <p className="lead">
              {
                'The pool stays lit after the rooms go quiet. Breakfast is on the terrace, and the water is a short walk from the door.'
              }
            </p>
            <a className="btn" href="#book">
              {'Book Now '}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                width="16"
                height="16"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </a>
          </div>
          <div className="luxury-photo">
            <img
              className=""
              data-src="/showcase-assets/svarga-luxury.webp"
              alt="Lounge chairs beside a lit villa and pool at night"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function SvargaBooking() {
  return (
    <div
      id="shopify-section-svarga__booking"
      className="shopify-section svarga-booking"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="booking" id="book">
        <form className="wrap booking-bar" action="#rooms">
          <div className="field">
            <label htmlFor="checkin-svarga__booking">{'Check In'}</label>
            <div className="control">
              <input
                id="checkin-svarga__booking"
                type="text"
                placeholder="Arrival Date"
                aria-label="Arrival Date"
                data-stay-date=""
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="checkout-svarga__booking">{'Check Out'}</label>
            <div className="control">
              <input
                id="checkout-svarga__booking"
                type="text"
                placeholder="Departure Date"
                aria-label="Departure Date"
                data-stay-date=""
              />
            </div>
          </div>
          <div className="field">
            <label htmlFor="adults-svarga__booking">{'Adults'}</label>
            <div className="control">
              <select id="adults-svarga__booking">
                <option>{'Adults'}</option>
                <option>{'1 Adult'}</option>
                <option>{'2 Adults'}</option>
                <option>{'3 Adults'}</option>
                <option>{'4 Adults'}</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="children-svarga__booking">{'Children'}</label>
            <div className="control">
              <select id="children-svarga__booking">
                <option>{'Children'}</option>
                <option>{'0 Children'}</option>
                <option>{'1 Child'}</option>
                <option>{'2 Children'}</option>
                <option>{'3 Children'}</option>
              </select>
            </div>
          </div>
          <button className="search-btn" type="submit">
            {'Search Room'}
          </button>
        </form>
      </section>
    </div>
  );
}

function SvargaVillas() {
  return (
    <div
      id="shopify-section-svarga__villas"
      className="shopify-section svarga-villas"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="coast" id="villas" data-villas="">
        <div className="wrap">
          <div className="coast-head">
            <div>
              <p className="eyebrow">
                {'The Luxury Hotel'}
                <span className="mark" />
              </p>
              <h2>{'Life Along the Coast'}</h2>
            </div>
            <p>
              {
                'The villas were crafted using a low-impact building method that embraces the land’s natural contours, allowing each structure to settle gently into the coastal landscape.'
              }
            </p>
            <a className="btn" href="#rooms">
              {'View All Available Villas '}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                width="16"
                height="16"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </a>
          </div>
          <div className="coast-body">
            <div>
              <div className="villa-list" data-villa-list="">
                <button
                  type="button"
                  className="active"
                  data-villa=""
                  data-image="/showcase-assets/svarga-villa.webp"
                  data-alt="Glass-walled house at dusk with warm rooms open to the garden"
                >
                  {' Villa Sundara '}
                  <p>
                    {
                      'A place where time stands still. Among herbs’ scent and the wind’s whisper, find peace hidden from the world.'
                    }
                  </p>
                </button>
                <button
                  type="button"
                  className=""
                  data-villa=""
                  data-image="/showcase-assets/svarga-villa-miraia.webp"
                  data-alt="Thatched villas around a turquoise pool in dense tropical green"
                >
                  {' Villa Miraia '}
                  <p>
                    {
                      'A space for six souls seeking joy. Two pools, lush greenery, and long days under the sun.'
                    }
                  </p>
                </button>
                <button
                  type="button"
                  className=""
                  data-villa=""
                  data-image="/showcase-assets/svarga-villa-azari.webp"
                  data-alt="White modern villa with a reflecting pool and wood-lined terraces"
                >
                  {' Villa Azari '}
                  <p>
                    {
                      'A place where time stands still. Among herbs’ scent and the wind’s whisper, find peace hidden from the world.'
                    }
                  </p>
                </button>
                <button
                  type="button"
                  className=""
                  data-villa=""
                  data-image="/showcase-assets/svarga-villa-veluna.webp"
                  data-alt="Cabanas beside a palm-lined pool under a lavender twilight sky"
                >
                  {' Villa Veluna '}
                  <p>
                    {
                      'Made for lovers and dreamers, where the moon winks through the palms and the night breathes lavender.'
                    }
                  </p>
                </button>
              </div>
              <a className="details-link" href="#rooms">
                {'Accommodation Details '}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  width="14"
                  height="14"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </a>
            </div>
            <div className="villa-stage">
              <img
                className=""
                data-src="/showcase-assets/svarga-villa.webp"
                alt="Glass-walled house at dusk with warm rooms open to the garden"
                width="1200"
                height="697"
                loading="lazy"
                decoding="async"
              />
              <button
                className="arrow prev"
                type="button"
                data-villa-prev=""
                aria-label="Previous villa"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  width="16"
                  height="16"
                >
                  <path
                    d="M13 8H3M7 4 3 8l4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </button>
              <button
                className="arrow next"
                type="button"
                data-villa-next=""
                aria-label="Next villa"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  width="16"
                  height="16"
                >
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SvargaFilm() {
  return (
    <div
      id="shopify-section-svarga__film"
      className="shopify-section svarga-film"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="film" aria-label={'SVARGA HOTEL & RESORT'}>
        <img
          className="fill-photo"
          data-src="/showcase-assets/svarga-banner.webp"
          alt=""
          width="1600"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <div className="film-brand">
          <strong>{'SVARGA'}</strong>
          <small>{'HOTEL & RESORT'}</small>
        </div>
        <button type="button" data-open-film="" aria-label="Play film">
          <i />
        </button>
      </section>
      <div
        className="dialog"
        data-film=""
        data-video={
          'https://www.youtube.com/embed/pfQzH0Z7I48?autoplay=1&rel=0'
        }
        role="dialog"
        aria-modal="true"
        aria-label="About SVARGA"
      >
        <figure>
          <iframe
            title="About SVARGA"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
          <button type="button" data-film-close="">
            {'Close'}
          </button>
        </figure>
      </div>
    </div>
  );
}

function SvargaRooms() {
  return (
    <div
      id="shopify-section-svarga__rooms"
      className="shopify-section svarga-rooms"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="rooms" id="rooms" data-rooms="">
        <div className="wrap">
          <p className="eyebrow">{'Accommodation & Comfort'}</p>
          <h2>{'Rooms & Suites'}</h2>
          <div className="room-row">
            <a className="room-card" href="#book">
              <img
                className=""
                data-src="/showcase-assets/svarga-room-1.webp"
                alt=""
                width="720"
                height="760"
                loading="lazy"
                decoding="async"
              />
              <span>
                <strong>{'Quad Room'}</strong>
                <small>{'Stay from'}</small>
                <b>{'$50 / night'}</b>
              </span>
            </a>
            <a className="room-card" href="#book">
              <img
                className=""
                data-src="/showcase-assets/svarga-room-2.webp"
                alt=""
                width="720"
                height="760"
                loading="lazy"
                decoding="async"
              />
              <span>
                <strong>{'Drawing Room'}</strong>
                <small>{'Stay from'}</small>
                <b>{'$65 / night'}</b>
              </span>
            </a>
            <a className="room-card" href="#book">
              <img
                className=""
                data-src="/showcase-assets/svarga-room-3.webp"
                alt=""
                width="720"
                height="760"
                loading="lazy"
                decoding="async"
              />
              <span>
                <strong>{'Family Room'}</strong>
                <small>{'Stay from'}</small>
                <b>{'$85 / night'}</b>
              </span>
            </a>
            <a className="room-card" href="#book">
              <img
                className=""
                data-src="/showcase-assets/svarga-room-4.webp"
                alt=""
                width="720"
                height="760"
                loading="lazy"
                decoding="async"
              />
              <span>
                <strong>{'Superior Room'}</strong>
                <small>{'Stay from'}</small>
                <b>{'$110 / night'}</b>
              </span>
            </a>
          </div>
          <div className="pager">
            <button type="button" data-room-prev="" aria-label="Previous rooms">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                width="14"
                height="14"
              >
                <path
                  d="M13 8H3M7 4 3 8l4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
            <div className="dots" aria-hidden="true">
              <i className="on" data-room-dot="" />
              <i className="" data-room-dot="" />
              <i className="" data-room-dot="" />
              <i className="" data-room-dot="" />
            </div>
            <button type="button" data-room-next="" aria-label="Next rooms">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                width="14"
                height="14"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SvargaHighlights() {
  return (
    <div
      id="shopify-section-svarga__highlights"
      className="shopify-section svarga-highlights"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="highlights" id="highlights" data-highlights="">
        <div className="wrap">
          <div className="hi-top">
            <div>
              <p className="eyebrow">{'Explore the highlights'}</p>
              <h2>{'Hotel And Natural Resources'}</h2>
            </div>
            <a className="help" href="tel:+62361620418">
              <span className="bubble" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 3h3l2 5-2 1a12 12 0 0 0 5 5l1-2 5 2v3c0 1-1 2-2 2A17 17 0 0 1 5 5c0-1 1-2 2-2Z"
                    stroke="#1c1c1c"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
              <span>
                <small>{'Reservations'}</small>
                <b>{'+62 361 620 418'}</b>
              </span>
            </a>
          </div>
          <div className="hi-grid">
            <div className="tabs" role="tablist">
              <button
                type="button"
                role="tab"
                data-highlight="0"
                aria-selected="true"
                className="active"
              >
                <em>{'01'}</em>
                <span>{'Health Spa'}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-highlight="1"
                aria-selected="false"
                className=""
              >
                <em>{'02'}</em>
                <span>{'Modern Rooms'}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-highlight="2"
                aria-selected="false"
                className=""
              >
                <em>{'03'}</em>
                <span>{'Cuisine'}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-highlight="3"
                aria-selected="false"
                className=""
              >
                <em>{'04'}</em>
                <span>{'Meetings & Incentives'}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-highlight="4"
                aria-selected="false"
                className=""
              >
                <em>{'05'}</em>
                <span>{'Destination'}</span>
              </button>
            </div>
            <div className="hi-visual">
              <article className="panel" data-panel="">
                <div className="num">{'01'}</div>
                <h3>{'Exceptionally elegant meeting rooms'}</h3>
                <ul>
                  <li>{'7 meeting rooms in total, including a boardroom'}</li>
                  <li>{'An experienced meetings and events team'}</li>
                  <li>{'Flexible meeting space options'}</li>
                </ul>
                <a href="#rooms">{'Accommodation →'}</a>
              </article>
              <img
                className=""
                data-src="/showcase-assets/svarga-blog-tub.webp"
                alt="Stone soaking tub with towels and a palm"
                width="800"
                height="467"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        <script
          type="application/json"
          data-svarga-highlights=""
          dangerouslySetInnerHTML={{
            __html: `[
      
        
        {
          "number": "01",
          "label": "Health Spa",
          "title": "Exceptionally elegant meeting rooms",
          "image": "/showcase-assets/svarga-blog-tub.webp",
          "alt": "Stone soaking tub with towels and a palm",
          "link": "#rooms",
          "link_label": "Accommodation →",
          "points": [
            
            
              
              
                
                "7 meeting rooms in total, including a boardroom"
                
              
            
              
              
                ,
                "An experienced meetings and events team"
                
              
            
              
              
                ,
                "Flexible meeting space options"
                
              
            
          ]
        },
      
        
        {
          "number": "02",
          "label": "Modern Rooms",
          "title": "Rooms shaped around the light",
          "image": "/showcase-assets/svarga-room-2.webp",
          "alt": "Bedroom with a low wood bed opening onto a planted courtyard",
          "link": "#rooms",
          "link_label": "Accommodation →",
          "points": [
            
            
              
              
                
                "Suites with floor-to-ceiling glass"
                
              
            
              
              
                ,
                "Quiet floors set back from the shore"
                
              
            
              
              
                ,
                "Linens, stone baths, and a private terrace"
                
              
            
          ]
        },
      
        
        {
          "number": "03",
          "label": "Cuisine",
          "title": "A kitchen that follows the coast",
          "image": "/showcase-assets/svarga-blog-food.webp",
          "alt": "Plated seafood and salad",
          "link": "#rooms",
          "link_label": "Accommodation →",
          "points": [
            
            
              
              
                
                "Morning tables on the terrace"
                
              
            
              
              
                ,
                "A wood oven and a long wine list"
                
              
            
              
              
                ,
                "Menus that change with the boats"
                
              
            
          ]
        },
      
        
        {
          "number": "04",
          "label": "Meetings & Incentives",
          "title": "Exceptionally elegant meeting rooms",
          "image": "/showcase-assets/svarga-blog-lounge.webp",
          "alt": "Sunlit lounge with plants beside a leather sofa",
          "link": "#rooms",
          "link_label": "Accommodation →",
          "points": [
            
            
              
              
                
                "7 meeting rooms in total, including a boardroom"
                
              
            
              
              
                ,
                "An experienced meetings and events team"
                
              
            
              
              
                ,
                "Flexible meeting space options"
                
              
            
          ]
        },
      
        
        {
          "number": "05",
          "label": "Destination",
          "title": "The island, kept close",
          "image": "/showcase-assets/svarga-banner.webp",
          "alt": "Palm-lined resort pool with cabanas",
          "link": "#rooms",
          "link_label": "Accommodation →",
          "points": [
            
            
              
              
                
                "A short walk to the water"
                
              
            
              
              
                ,
                "Boat days arranged from the desk"
                
              
            
              
              
                ,
                "Evenings that stay on the property"
                
              
            
          ]
        }
      
    ]`,
          }}
        />
      </section>
    </div>
  );
}

function SvargaGallery() {
  return (
    <div
      id="shopify-section-svarga__gallery"
      className="shopify-section svarga-gallery"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="follow" aria-label="Instagram">
        <img
          className="ig ig-a"
          data-src="/showcase-assets/svarga-ig-living.webp"
          alt=""
          width="480"
          height="354"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-b"
          data-src="/showcase-assets/svarga-ig-small.webp"
          alt=""
          width="360"
          height="402"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-c"
          data-src="/showcase-assets/svarga-ig-robes.webp"
          alt=""
          width="480"
          height="411"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-d"
          data-src="/showcase-assets/svarga-ig-sofa.webp"
          alt=""
          width="400"
          height="347"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-e"
          data-src="/showcase-assets/svarga-ig-pool.webp"
          alt=""
          width="520"
          height="570"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-f"
          data-src="/showcase-assets/svarga-ig-stairs.webp"
          alt=""
          width="360"
          height="392"
          loading="lazy"
          decoding="async"
        />
        <img
          className="ig ig-g"
          data-src="/showcase-assets/svarga-ig-blue.webp"
          alt=""
          width="400"
          height="321"
          loading="lazy"
          decoding="async"
        />
        <div className="follow-copy">
          <h2>{'Stay by the water'}</h2>
          <p>{'ROOMS, THE POOL, AND THE TABLE'}</p>
        </div>
      </section>
    </div>
  );
}

function SvargaStories() {
  return (
    <div
      id="shopify-section-svarga__stories"
      className="shopify-section svarga-stories"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="stories" id="stories" data-quotes="">
        <div className="stories-photo">
          <img
            className="fill-photo"
            data-src="/showcase-assets/svarga-quote.webp"
            alt=""
            width="1600"
            height="653"
            loading="lazy"
            decoding="async"
          />
          <div className="stories-title wrap">
            <p>{'Testimonial'}</p>
            <h2>
              {'Guest Said About '}
              <span>{'Our Hotel'}</span>
            </h2>
          </div>
        </div>
        <div className="stories-body">
          <div className="wrap">
            <article className="quote" aria-live="polite">
              <div className="stars" data-quote-stars="" aria-label="5 stars">
                {'★★★★★'}
              </div>
              <p data-quote-text="">
                {
                  'We kept the villa an extra night. Breakfast was on the terrace, and the water was a short walk from the door.'
                }
              </p>
              <div className="quote-foot">
                <div>
                  <b data-quote-name="">{'Nina & Gabriel Torres'}</b>
                  <small data-quote-role="">{'Honeymoon'}</small>
                </div>
                <div className="quote-nav">
                  <button
                    className="ghost"
                    type="button"
                    data-quote-prev=""
                    aria-label="Previous testimonial"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      width="14"
                      height="14"
                    >
                      <path
                        d="M13 8H3M7 4 3 8l4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </button>
                  <button
                    className="solid"
                    type="button"
                    data-quote-next=""
                    aria-label="Next testimonial"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      width="14"
                      height="14"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
            <span hidden />
            <span hidden />
            <div className="offers">
              <h2>{'Package Discount Offer'}</h2>
              <div className="pkg">
                <a className="vip" href="#book">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-pkg-vip.webp"
                    alt=""
                    width="900"
                    height="700"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <small>{'Disc 10% Off'}</small>
                    <strong>{'Exclusive VIP Experience'}</strong>
                    <em>
                      {
                        'From private transfers to gourmet dining and spa treatments.'
                      }
                    </em>
                  </span>
                </a>
                <a className="family" href="#book">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-pkg-family.webp"
                    alt=""
                    width="900"
                    height="700"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <small>{'Disc 12% Off'}</small>
                    <strong>{'Family Fun Vacation'}</strong>
                  </span>
                </a>
                <a className="all" href="#book">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-pkg-all.webp"
                    alt=""
                    width="900"
                    height="700"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <small>{'Disc 12% Off'}</small>
                    <strong>{'All-Inclusive Retreat'}</strong>
                  </span>
                </a>
                <a className="escape" href="#book">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-pkg-escape.webp"
                    alt=""
                    width="900"
                    height="700"
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    <small>{'Disc 15% Off'}</small>
                    <strong>{'Luxury Escape Package'}</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <script
          type="application/json"
          data-svarga-quotes=""
          dangerouslySetInnerHTML={{
            __html: `[
      
        {
          "text": "We kept the villa an extra night. Breakfast was on the terrace, and the water was a short walk from the door.",
          "name": "Nina & Gabriel Torres",
          "role": "Honeymoon",
          "stars": "★★★★★",
          "stars_label": "5 stars"
        },
      
        {
          "text": "The rooms stay quiet after dark, and breakfast arrives before we ask. We came for three nights and kept the room for the rest of the week.",
          "name": "Elena Voss",
          "role": "Return guest",
          "stars": "★★★★★",
          "stars_label": "5 stars"
        },
      
        {
          "text": "Our meetings ran long and the team never rushed the room. In the evening the terrace was ours, with the water just below the glass.",
          "name": "Marcus Adeyemi",
          "role": "Offsite",
          "stars": "★★★★★",
          "stars_label": "5 stars"
        }
      
    ]`,
          }}
        />
      </section>
    </div>
  );
}

function SvargaJournal() {
  return (
    <div
      id="shopify-section-svarga__journal"
      className="shopify-section svarga-journal"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <section className="blog" id="journal">
        <div className="wrap">
          <h2>{'Latest Blog'}</h2>
          <div className="blog-top">
            <figure className="blog-feature">
              <div className="blog-pic">
                <img
                  className=""
                  data-src="/showcase-assets/svarga-blog-main.webp"
                  alt="Oceanfront pool with lounge chairs and palms"
                  width="1200"
                  height="507"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                {'The Ultimate Guide to Hotel Amenities You Shouldn’t Miss'}
              </figcaption>
              <p>
                {
                  'The pool faces the water, with lounge chairs under the palms and cabanas left up through the afternoon.'
                }
              </p>
            </figure>
            <div className="blog-side">
              <figure>
                <div className="blog-pic">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-blog-bed.webp"
                    alt="Bed with a wood headboard and a warm bedside lamp"
                    width="800"
                    height="427"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  {'What Makes a 5-Star Hotel Stand Out?'}
                </figcaption>
              </figure>
              <figure>
                <div className="blog-pic">
                  <img
                    className=""
                    data-src="/showcase-assets/svarga-blog-food.webp"
                    alt="Plated seafood and salad"
                    width="800"
                    height="427"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption>
                  {'A Day in the Life of a Boutique Hotel Guest'}
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="blog-bottom">
            <figure>
              <div className="blog-pic">
                <img
                  className=""
                  data-src="/showcase-assets/svarga-blog-spa.webp"
                  alt="Rolled towel, candle, and spa bottle"
                  width="800"
                  height="509"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>{'A Slow Morning at the Spa'}</figcaption>
            </figure>
            <figure>
              <div className="blog-pic">
                <img
                  className=""
                  data-src="/showcase-assets/svarga-blog-lounge.webp"
                  alt="Sunlit lounge with plants beside a leather sofa"
                  width="800"
                  height="509"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>{'Where to Unwind After a Day in Sanur'}</figcaption>
            </figure>
            <figure>
              <div className="blog-pic">
                <img
                  className=""
                  data-src="/showcase-assets/svarga-blog-tub.webp"
                  alt="Stone soaking tub with towels and a palm"
                  width="800"
                  height="509"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                {'What’s Included in an All-Inclusive Hotel?'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}

function SvargaFooterGroupFooter() {
  return (
    <div
      id="shopify-section-svarga-footer-group__footer"
      className="shopify-section svarga-footer"
    >
      <link rel="stylesheet" href="/showcase-assets/svarga.css" />
      <noscript
        dangerouslySetInnerHTML={{
          __html: '<link rel="stylesheet" href="/showcase-assets/svarga.css">',
        }}
      />
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-brand">
            <i />
            <a className="brand" href="#top">
              <strong>{'SVARGA'}</strong>
              <small>{'HOTEL & RESORT'}</small>
            </a>
            <i />
          </div>
          <div className="footer-grid">
            <div>
              <h3>{'About Svarga'}</h3>
              <p>
                {
                  'Villas set into the coast, a short walk from the water. The desk arranges the room, the boat, and the table.'
                }
              </p>
              <div className="socials">
                <a
                  href="https://www.instagram.com/svargahotel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  {' ◎ '}
                </a>
                <a
                  href="https://www.facebook.com/svargahotel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  {' f '}
                </a>
              </div>
            </div>
            <div>
              <h3>{'Stay'}</h3>
              <ul>
                <li>
                  <a href="#rooms">{'Rooms & Suites'}</a>
                </li>
                <li>
                  <a href="#villas">{'Villas'}</a>
                </li>
                <li>
                  <a href="#highlights">{'Spa & Dining'}</a>
                </li>
                <li>
                  <a href="#journal">{'Journal'}</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>{'Contact'}</h3>
              <div className="contact-line">
                <span aria-hidden="true">{'☎'}</span>
                <a href="tel:+62361620418">{'+62 361 620 418'}</a>
              </div>
              <div className="contact-line">
                <span aria-hidden="true">{'✉'}</span>
                <a href="mailto:reservations@svarga.com">
                  {'reservations@svarga.com'}
                </a>
              </div>
              <div className="contact-line">
                <span aria-hidden="true">{'⌖'}</span>
                <span>
                  {'Svarga Hotel & Resort'}
                  <br />
                  {' Pantai Svarga, Sanur'}
                  <br />
                  {' Bali 80228'}
                </span>
              </div>
            </div>
            <div>
              <h3>{'Newsletter'}</h3>
              <p>{'A short note from the desk when the season turns.'}</p>
              <form
                className="news"
                data-newsletter=""
                data-success="You are on the list"
              >
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  aria-label="Email address"
                />
                <button type="submit" aria-label="Subscribe">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    width="14"
                    height="14"
                  >
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </div>
          <div className="legal">
            <span>
              <a href="#">{'Privacy'}</a>
              {' · '}
              <a href="#">{'Terms of stay'}</a>
              {' · '}
              <a href="#">{'Cancellation'}</a>
            </span>
            <span>{'© 2026 Svarga Hotel & Resort'}</span>
          </div>
        </div>
      </footer>
      <script
        dangerouslySetInnerHTML={{
          __html:
            'window.__svargaFontHref = "/showcase-assets/svarga-fonts.css";',
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(function () {
    if (window.__svargaBehavior) return;
    window.__svargaBehavior = true;
    const fontsHref = window.__svargaFontHref;

    function loadImages(root) {
      (root || document).querySelectorAll("img[data-src]").forEach((img) => {
        const src = img.getAttribute("data-src");
        if (!src || img.getAttribute("src")) return;
        img.src = src;
        img.removeAttribute("data-src");
      });
    }

    function loadFonts() {
      if (!fontsHref || document.querySelector("link[data-svarga-font-link]")) return;
      const fonts = document.createElement("link");
      fonts.rel = "stylesheet";
      fonts.href = fontsHref;
      fonts.setAttribute("data-svarga-font-link", "");
      document.head.appendChild(fonts);
    }

    addEventListener("load", () => {
      loadImages(document);
      loadFonts();
    });
    document.addEventListener("shopify:section:load", (event) => loadImages(event.target));

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function replay(node) {
      if (!node || reduceMotion) return;
      node.classList.remove("sv-swap");
      void node.offsetWidth;
      node.classList.add("sv-swap");
    }

    const revealSelector = [
      ".luxury .wrap > div:first-child > *",
      ".luxury-photo img",
      ".booking-bar",
      ".coast-head > *",
      ".villa-list button",
      ".details-link",
      ".villa-stage",
      ".rooms .eyebrow",
      ".rooms h2",
      ".room-card",
      ".pager",
      ".hi-top > *",
      ".tabs button",
      ".hi-visual",
      ".ig",
      ".stories-title > *",
      ".quote",
      ".offers h2",
      ".pkg a",
      ".blog h2",
      ".blog figure",
      ".footer-brand",
      ".footer-grid > *",
      ".legal",
    ].join(", ");

    let revealObserver = null;

    function initReveal(scope) {
      if (reduceMotion || !("IntersectionObserver" in window)) return;
      if (window.Shopify && Shopify.designMode) return;
      revealObserver =
        revealObserver ||
        new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const node = entry.target;
              revealObserver.unobserve(node);
              node.classList.add("is-in");
              node.addEventListener("transitionend", function done(event) {
                if (event.target !== node || event.propertyName !== "transform") return;
                node.removeEventListener("transitionend", done);
                node.classList.remove("sv-reveal", "is-in");
                node.style.removeProperty("--sv-d");
              });
            });
          },
          { threshold: 0.15 }
        );
      scope.querySelectorAll(revealSelector).forEach((node) => {
        if (node.dataset.svRevealed) return;
        node.dataset.svRevealed = "true";
        const siblings = [...node.parentElement.children].filter((child) => child.matches(revealSelector));
        node.style.setProperty("--sv-d", (siblings.indexOf(node) % 6) * 0.08 + "s");
        node.classList.add("sv-reveal");
        revealObserver.observe(node);
      });
    }

    initReveal(document);
    document.addEventListener("shopify:section:load", (event) => initReveal(event.target));

    function setNav(open) {
      const nav = document.getElementById("nav");
      const menuBtn = document.querySelector("[data-open-nav]");
      if (!nav || !menuBtn) return;
      nav.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function filmEl() {
      return document.querySelector("[data-film]");
    }

    function openFilm() {
      const film = filmEl();
      if (!film) return;
      const frame = film.querySelector("iframe");
      if (frame) frame.src = film.getAttribute("data-video") || "";
      film.classList.add("open");
    }

    function closeFilm() {
      const film = filmEl();
      if (!film) return;
      film.classList.remove("open");
      const frame = film.querySelector("iframe");
      if (frame) frame.src = "";
    }

    function showVilla(root, index) {
      const buttons = [...root.querySelectorAll("[data-villa]")];
      if (!buttons.length) return;
      const next = (index + buttons.length) % buttons.length;
      const photo = root.querySelector(".villa-stage img");
      buttons.forEach((button, i) => button.classList.toggle("active", i === next));
      const current = buttons[next];
      if (photo) {
        photo.src = current.getAttribute("data-image") || "";
        photo.alt = current.getAttribute("data-alt") || "";
        replay(photo);
      }
      root.dataset.villaIndex = String(next);
    }

    function readJson(root, selector) {
      const node = root.querySelector(selector);
      if (!node) return [];
      try {
        return JSON.parse(node.textContent);
      } catch (error) {
        return [];
      }
    }

    function showHighlight(root, index) {
      const items = readJson(root, "[data-svarga-highlights]");
      if (!items.length) return;
      const next = (index + items.length) % items.length;
      const item = items[next];
      root.querySelectorAll("[data-highlight]").forEach((button) => {
        const on = Number(button.getAttribute("data-highlight")) === next;
        button.classList.toggle("active", on);
        button.setAttribute("aria-selected", on ? "true" : "false");
      });
      const photo = root.querySelector(".hi-visual img");
      if (photo) {
        photo.src = item.image || "";
        photo.alt = item.alt || "";
        replay(photo);
      }
      const panel = root.querySelector("[data-panel]");
      if (panel) {
        panel.innerHTML = '<div class="num"></div><h3></h3><ul></ul><a></a>';
        panel.querySelector(".num").textContent = item.number || "";
        panel.querySelector("h3").textContent = item.title || "";
        const list = panel.querySelector("ul");
        (item.points || []).forEach((point) => {
          const li = document.createElement("li");
          li.textContent = point;
          list.appendChild(li);
        });
        const link = panel.querySelector("a");
        link.href = item.link || "#";
        link.textContent = item.link_label || "";
        replay(panel);
      }
      root.dataset.highlightIndex = String(next);
    }

    function showQuote(root, index) {
      const items = readJson(root, "[data-svarga-quotes]");
      if (!items.length) return;
      const next = (index + items.length) % items.length;
      const quote = items[next];
      const stars = root.querySelector("[data-quote-stars]");
      const text = root.querySelector("[data-quote-text]");
      const name = root.querySelector("[data-quote-name]");
      const role = root.querySelector("[data-quote-role]");
      if (stars) {
        stars.textContent = quote.stars || "";
        stars.setAttribute("aria-label", quote.stars_label || "");
      }
      if (text) text.textContent = quote.text || "";
      if (name) name.textContent = quote.name || "";
      if (role) role.textContent = quote.role || "";
      [stars, text, name && name.parentElement].forEach(replay);
      root.dataset.quoteIndex = String(next);
    }

    function showRooms(root, index) {
      const dots = [...root.querySelectorAll("[data-room-dot]")];
      if (!dots.length) return;
      const next = (index + dots.length) % dots.length;
      dots.forEach((dot, i) => dot.classList.toggle("on", i === next));
      root.dataset.roomIndex = String(next);
    }

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-open-nav]")) {
        setNav(true);
        return;
      }
      if (event.target.closest("[data-close-nav]")) {
        setNav(false);
        return;
      }
      const nav = document.getElementById("nav");
      if (nav && (event.target === nav || event.target.closest("#nav a"))) {
        setNav(false);
      }
      if (event.target.closest("[data-open-film]")) {
        openFilm();
        return;
      }
      const film = filmEl();
      if (film && (event.target.closest("[data-film-close]") || event.target === film)) {
        closeFilm();
        return;
      }

      const villa = event.target.closest("[data-villa]");
      if (villa) {
        const root = villa.closest("[data-villas]");
        if (!root) return;
        showVilla(root, [...root.querySelectorAll("[data-villa]")].indexOf(villa));
        return;
      }
      const villaStep = event.target.closest("[data-villa-prev], [data-villa-next]");
      if (villaStep) {
        const root = villaStep.closest("[data-villas]");
        if (!root) return;
        const current = Number(root.dataset.villaIndex || 0);
        showVilla(root, villaStep.hasAttribute("data-villa-prev") ? current - 1 : current + 1);
        return;
      }

      const highlight = event.target.closest("[data-highlight]");
      if (highlight) {
        const root = highlight.closest("[data-highlights]");
        if (!root) return;
        showHighlight(root, Number(highlight.getAttribute("data-highlight")));
        return;
      }

      const quoteStep = event.target.closest("[data-quote-prev], [data-quote-next]");
      if (quoteStep) {
        const root = quoteStep.closest("[data-quotes]");
        if (!root) return;
        const current = Number(root.dataset.quoteIndex || 0);
        showQuote(root, quoteStep.hasAttribute("data-quote-prev") ? current - 1 : current + 1);
        return;
      }

      const roomStep = event.target.closest("[data-room-prev], [data-room-next]");
      if (roomStep) {
        const root = roomStep.closest("[data-rooms]");
        if (!root) return;
        const current = Number(root.dataset.roomIndex || 0);
        showRooms(root, roomStep.hasAttribute("data-room-prev") ? current - 1 : current + 1);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      setNav(false);
      closeFilm();
    });

    document.addEventListener("focusin", (event) => {
      if (event.target.matches("[data-stay-date]")) event.target.type = "date";
    });
    document.addEventListener("focusout", (event) => {
      if (event.target.matches("[data-stay-date]") && !event.target.value) event.target.type = "text";
    });
    document.addEventListener("submit", (event) => {
      const form = event.target.closest("[data-newsletter]");
      if (!form) return;
      event.preventDefault();
      const input = form.querySelector("input");
      if (!input) return;
      input.value = "";
      input.placeholder = form.getAttribute("data-success") || "";
    });
  })();`,
        }}
      />
    </div>
  );
}
