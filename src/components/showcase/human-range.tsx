import type { CSSProperties } from 'react';

export const title = 'Human Range – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/human-range" />
      <meta
        name="description"
        content="Human Range builds guided mobility, stretching, and recovery routines that fit your sport, your schedule, and how your body feels."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/human-range" />
      <meta property="og:title" content="Human Range" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Human Range" />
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
        href="/showcase-assets/human-range-hero.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/human-range-roboto-condensed.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/human-range.css" />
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
      <script src="/showcase-assets/human-range.js" defer />
      <main id="MainContent" role="main">
        <HumanRangeMain />
      </main>
    </>
  );
}

function HumanRangeMain() {
  return (
    <div
      id="shopify-section-human-range__main"
      className="shopify-section human-range"
    >
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' } as CSSProperties}
        aria-hidden="true"
      >
        <defs>
          <symbol id="hr-logo" viewBox="0 0 34 42">
            <path
              fill="currentColor"
              fillOpacity=".62"
              d="M0 4.5A4.5 4.5 0 0 1 4.5 0h25A4.5 4.5 0 0 1 34 4.5V14c0 8.2-7.6 13-17 13S0 22.2 0 14Z"
            />
            <path
              fill="currentColor"
              fillOpacity=".62"
              d="M0 37.5A4.5 4.5 0 0 0 4.5 42h25a4.5 4.5 0 0 0 4.5-4.5V28c0-8.2-7.6-13-17-13S0 19.8 0 28Z"
            />
          </symbol>
          <symbol id="hr-phone" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M7.6 3.4c.5-.5 1.3-.5 1.7.1l2 2.6c.4.5.4 1.1 0 1.6l-1.3 1.6c1.1 2.2 2.9 4 5.1 5.1l1.6-1.3c.5-.4 1.1-.4 1.6 0l2.6 2c.6.4.6 1.2.1 1.7l-1.4 1.5c-.8.8-1.9 1.1-3 .8C10.6 17.6 6.4 13.4 4.9 7.4c-.3-1.1 0-2.2.8-3Z"
            />
          </symbol>
          <symbol id="hr-dumbbell" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M3 9.5h2v5H3zM6 7.5h2.5v9H6zM15.5 7.5H18v9h-2.5zM19 9.5h2v5h-2zM8.5 11h7v2h-7z"
            />
          </symbol>
          <symbol id="hr-star" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="m12 2.5 2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5Z"
            />
          </symbol>
          <symbol id="hr-chevron" viewBox="0 0 16 16">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m10 3.5-4.5 4.5 4.5 4.5"
            />
          </symbol>
          <symbol id="hr-bolt" viewBox="0 0 24 24">
            <path fill="currentColor" d="M13.5 2 5 13.5h6L9.8 22 19 10h-6Z" />
          </symbol>
          <symbol id="hr-wave" viewBox="0 0 48 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              d="M2 15c4 0 5-6 9-6s5 9 9 9 5-14 9-14 5 11 9 11 4-4 8-4"
            />
          </symbol>
          <symbol id="hr-walk" viewBox="0 0 24 24">
            <g fill="currentColor">
              <circle cx="13" cy="3.6" r="2" />
              <path d="M11.2 6.7c.7-.4 1.6-.3 2.1.3l1.4 1.6 2.6 1.2c.5.2.7.8.5 1.3s-.8.7-1.3.5l-2.9-1.3-.6-.6-.8 3.6 2.2 2.4c.2.2.3.4.3.7l.5 5.2c.1.6-.4 1.1-1 1.1-.5 0-.9-.4-1-.9l-.4-4.8-2.3-2.4-1.3 6.9c-.1.6-.6 1-1.2.9-.6-.1-1-.6-.9-1.2l2-11.1-1.5.8-.9 2.6c-.2.5-.7.8-1.3.6-.5-.2-.8-.7-.6-1.3l1-3c.1-.3.3-.5.6-.6Z" />
            </g>
          </symbol>
          <symbol id="hr-meditate" viewBox="0 0 24 24">
            <g fill="currentColor">
              <circle cx="12" cy="4.2" r="2.2" />
              <path d="M9.4 8.2c.4-.6 1-1 1.8-1h1.6c.8 0 1.4.4 1.8 1l1.5 2.6 2.9 1.2c.5.2.8.8.6 1.3-.2.6-.8.8-1.3.6l-3.2-1.3c-.2-.1-.4-.3-.5-.5l-.6-1v3.1l2.4 1.3c1.1.6 1.6 1.7 1.2 2.7l-.1.2h1.1c.8 0 1.4.6 1.4 1.3S19.4 21 18.6 21H5.4c-.8 0-1.4-.6-1.4-1.3s.6-1.3 1.4-1.3h1.1l-.1-.2c-.4-1 .1-2.1 1.2-2.7l2.4-1.3v-3.1l-.6 1c-.1.2-.3.4-.5.5l-3.2 1.3c-.5.2-1.1 0-1.3-.6-.2-.5.1-1.1.6-1.3l2.9-1.2Zm2.6 9.5-2.6-1.4c-.4.2-.6.6-.4.9l.3.6c.2.4.6.6 1 .6Zm0 0 1.7.7c.4 0 .8-.2 1-.6l.3-.6c.2-.3 0-.7-.4-.9Z" />
            </g>
          </symbol>
          <symbol id="hr-breathe" viewBox="0 0 24 24">
            <g fill="currentColor">
              <path d="M14.6 2.5c3.7 0 6.7 2.9 6.7 6.6 0 1.9-.8 3.6-2.1 4.8V21H12.7v-2.6h-2c-1 0-1.8-.8-1.8-1.8v-2.3l-1.2-.2c-.6-.1-.9-.7-.6-1.2l1.8-3.1V9.1c0-3.6 2.6-6.6 5.7-6.6Z" />
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                d="M1.2 11.6h4.6c.9 0 1.3-1.1.6-1.6M1.2 13.6h5.3M1.2 15.6h4.6c.9 0 1.3 1.1.6 1.6"
              />
            </g>
          </symbol>
          <symbol id="hr-stretch" viewBox="0 0 24 24">
            <g fill="currentColor">
              <path d="M13.1 1.2c.5 0 .8.4.8.9L12.9 9l1.2.9-1.4 1.5-2.2-1.6c-.4-.3-.6-.8-.5-1.3l2.2-6.6c.2-.4.5-.7.9-.7Z" />
              <circle cx="17.2" cy="8.4" r="2" />
              <path d="M11.8 11.6c.6-.7 1.6-.9 2.4-.4l2.6 1.5c.9.5 1.2 1.6.8 2.5l-.6 1.4 1.7 3.6h1.1c.6 0 1 .4 1 1s-.4 1-1 1h-1.7c-.4 0-.8-.3-1-.6l-2.1-4.2-2.8 1.3-1.7 2.6h.9c.5 0 1 .4 1 1s-.5 1-1 1H8.1c-.7 0-1.2-.7-.9-1.3l2.4-4.4-1-3.2c-.2-.6 0-1.2.4-1.6Z" />
            </g>
          </symbol>
          <symbol id="hr-arm" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M9.8 3.2c1-.5 2.2-.1 2.7.9l2.9 6.2 3.2 1.6c.6.3.8 1 .5 1.6l-3.6 7.2c-.3.6-1 .8-1.6.5L9 18.4c-1.7-.9-2.6-2.8-2.2-4.7l1.4-6.3-.7-1.4c-.4-.9 0-1.9.8-2.4Z"
            />
          </symbol>
          <symbol id="hr-facebook" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21Z"
            />
          </symbol>
          <symbol id="hr-twitter" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M21.5 6.2c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.8.4-1.6.8-2.4.9a3.9 3.9 0 0 0-6.6 3.5A11 11 0 0 1 3.9 5a3.9 3.9 0 0 0 1.2 5.2c-.6 0-1.2-.2-1.8-.5 0 1.9 1.4 3.5 3.1 3.8-.6.2-1.2.2-1.7.1.5 1.5 1.9 2.7 3.6 2.7A7.8 7.8 0 0 1 2.5 18a11 11 0 0 0 6 1.7c7.2 0 11.1-5.9 11.1-11.1v-.5c.8-.5 1.4-1.2 1.9-1.9Z"
            />
          </symbol>
          <symbol id="hr-instagram" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm4.5 4.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Zm0 2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8Zm5-3.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"
            />
          </symbol>
        </defs>
      </svg>
      <section className="hero" id="top" aria-labelledby="hr-hero-title">
        <header className="hero__bar">
          <a className="brand" href="#top" aria-label="Human Range home">
            <svg className="brand__mark" aria-hidden="true">
              <use href="#hr-logo" />
            </svg>
            <span className="brand__name" aria-hidden="true">
              <span>{'Human'}</span> <span>{'Range'}</span>
            </span>
          </a>
          <a className="btn btn--orange hero__cta" href="#sports">
            {'Find Your Routine'}
          </a>
        </header>
        <div className="hero__intro">
          <h1 className="hero__title" id="hr-hero-title" data-reveal="">
            <span>{'Room'}</span> <span>{'for better'}</span>{' '}
            <span className="is-cyan">{'movement'}</span>
          </h1>
          <div className="stat" data-reveal="">
            <p className="stat__label">
              {'Strenght '}
              <svg aria-hidden="true">
                <use href="#hr-dumbbell" />
              </svg>
            </p>
            <p className="stat__value">
              <span className="stat__num" data-hr-count="">
                {'15'}
              </span>{' '}
              <span className="stat__unit">{'Rep'}</span>
            </p>
            <p className="stat__delta">
              <span aria-hidden="true">{'↑'}</span>
              {' 20%'}
            </p>
          </div>
        </div>
        <div className="hero__stage">
          <picture className="hero__photo">
            <img
              src="/showcase-assets/human-range-hero.webp"
              width="1504"
              height="1000"
              alt="An athlete in a grey T-shirt curling a barbell in a warm, hazy gym"
              fetchPriority="high"
            />
          </picture>
          <p className="word" aria-hidden="true">
            {'Dynamic'}
          </p>
          <img
            className="hero__athlete"
            src="/showcase-assets/human-range-athlete.webp"
            width="380"
            height="350"
            alt=""
            fetchPriority="high"
          />
          <p
            className="word word--outline"
            style={
              {
                '--hr-athlete':
                  'url(/showcase-assets/human-range-athlete.webp)',
              } as CSSProperties
            }
            aria-hidden="true"
          >
            {'Dynamic'}
          </p>
        </div>
        <div className="hero__foot">
          <p className="motto" data-reveal="">
            {'Stretch '}
            <svg aria-hidden="true">
              <use href="#hr-star" />
            </svg>
            {' Move '}
            <svg aria-hidden="true">
              <use href="#hr-star" />
            </svg>
            {' Recover'}
          </p>
          <p className="hero__lead" data-reveal="">
            {
              'Guided mobility, stretching, and recovery routines to support your training and help you move better every day.'
            }
          </p>
        </div>
        <nav className="dock" aria-label="Primary navigation">
          <a className="dock__logo" href="#top" aria-label="Human Range home">
            <svg aria-hidden="true">
              <use href="#hr-logo" />
            </svg>
          </a>
          <a href="#sports">{'Exercise'}</a>
          <a href="#mobility">{'Body Test'}</a>
          <a href="#recovery">{'Recovery'}</a>
          <a href="#stories">{'Stories'}</a>
          <a
            className="dock__call"
            href="#contact"
            aria-label="Contact Human Range"
          >
            <svg aria-hidden="true">
              <use href="#hr-phone" />
            </svg>
          </a>
        </nav>
      </section>
      <section
        className="journey"
        id="journey"
        aria-labelledby="hr-journey-title"
      >
        <img
          className="journey__grid"
          src="/showcase-assets/human-range-grid.webp"
          width="1504"
          height="1220"
          alt=""
          loading="lazy"
          fetchPriority="low"
        />
        <h2
          className="display journey__title"
          id="hr-journey-title"
          data-reveal=""
        >
          <span className="l1">{'Move better'}</span>{' '}
          <span className="l2 l2--light">{'Recover stronger'}</span>{' '}
          <span className="l3">{'Go further'}</span>
        </h2>
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track" data-hr-ticker="">
            <span>{'Balance'}</span>
            <i />
            <span>{'Strength'}</span>
            <i />
            <span>{'Mobility'}</span>
            <i />
            <span>{'Endurance'}</span>
            <i />
          </div>
        </div>
        <div className="phone" data-reveal="" data-hr-journey="">
          <h3 className="phone__title">{'Mobility Journey'}</h3>
          <p className="phone__sub">{'Activities Record'}</p>
          <svg
            className="phone__chart"
            viewBox="266 730 220 140"
            aria-hidden="true"
            data-hr-chart=""
          >
            <defs>
              <linearGradient id="hr-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff8a3d" stopOpacity=".55" />
                <stop offset="1" stopColor="#ff8a3d" stopOpacity=".04" />
              </linearGradient>
              <filter id="hr-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g className="phone__axis">
              <text x="479" y="745">
                {'60'}
              </text>
              <text x="479" y="775">
                {'45'}
              </text>
              <text x="479" y="805">
                {'30'}
              </text>
              <text x="479" y="835">
                {'15'}
              </text>
              <text x="482" y="865">
                {'0'}
              </text>
            </g>
            <path
              fill="url(#hr-area)"
              d="M272 862C276 830 284 800 296 778c7-13 22-16 28 2s26 26 33 2c4-17 5-40 18-42s15 20 18 60 7 60 17 60 14-10 18-40 6-46 14-54l27-24v120H272Z"
            />
            <path
              className="phone__line"
              filter="url(#hr-glow)"
              d="M272 862C276 830 284 800 296 778c7-13 22-16 28 2s26 26 33 2c4-17 5-40 18-42s15 20 18 60 7 60 17 60 14-10 18-40 6-46 14-54"
              data-hr-curve=""
            />
            <g
              className="phone__marker"
              data-hr-marker=""
              transform="translate(375 0)"
            >
              <line x1="0" x2="0" y1="746" y2="862" />
              <circle
                className="phone__dot"
                cx="0"
                cy="740"
                r="5"
                data-hr-dot=""
              />
            </g>
          </svg>
          <div className="days" role="group" aria-label="Day of the week">
            <button type="button" aria-pressed="false" aria-label="Sunday">
              {'S'}
            </button>
            <button type="button" aria-pressed="false" aria-label="Monday">
              {'M'}
            </button>
            <button type="button" aria-pressed="false" aria-label="Tuesday">
              {'T'}
            </button>
            <button type="button" aria-pressed="true" aria-label="Wednesday">
              {'W'}
            </button>
            <button type="button" aria-pressed="false" aria-label="Thursday">
              {'T'}
            </button>
            <button type="button" aria-pressed="false" aria-label="Friday">
              {'F'}
            </button>
            <button type="button" aria-pressed="false" aria-label="Saturday">
              {'S'}
            </button>
          </div>
          <p className="week">
            <button type="button" aria-label="Previous week" data-hr-week="-1">
              <svg aria-hidden="true">
                <use href="#hr-chevron" />
              </svg>
            </button>
            <span aria-live="polite" data-hr-range="">
              {'15 Nov - 21 Nov'}
            </span>
            <button type="button" aria-label="Next week" data-hr-week="1">
              <svg aria-hidden="true">
                <use href="#hr-chevron" />
              </svg>
            </button>
          </p>
        </div>
        <div className="journey__foot">
          <div className="journey__copy" data-reveal="">
            <p className="text">
              {
                'Make room for movement before and after every workout. Find focused routines that fit your sport, your schedule, and how your body feels.'
              }
            </p>
            <a className="btn btn--ghost" href="#sports">
              {'Explore Routines'}
            </a>
          </div>
          <ul
            className="chips"
            aria-label="Mobility focus areas"
            data-reveal=""
          >
            <li className="chip chip--on">{'Range of motion'}</li>
            <li className="chip">{'Performance'}</li>
            <li className="chip">{'Daily mobility'}</li>
            <li className="chip">{'Balance'}</li>
            <li className="chip">{'Recovery'}</li>
            <li className="chip">{'Flexibility'}</li>
          </ul>
        </div>
      </section>
      <section className="freedom" aria-labelledby="hr-freedom-title">
        <div className="freedom__panel">
          <h2 className="display" id="hr-freedom-title" data-reveal="">
            <span className="l1">{'Freedom to move'}</span>{' '}
            <span className="l2">{'Potential to perform'}</span>
          </h2>
          <p className="text text--center freedom__lead" data-reveal="">
            {
              'Build a balanced movement routine with daily mobility, active recovery, mindful breathing, and guided stretching.'
            }
          </p>
          <ul className="pillars">
            <li className="pillar" data-reveal="">
              <span className="pillar__tile">
                <svg aria-hidden="true">
                  <use href="#hr-walk" />
                </svg>
              </span>
              <span className="pillar__name">
                <span>{'Daily'}</span> <span>{'Mobility'}</span>
              </span>
            </li>
            <li className="pillar" data-reveal="">
              <span className="pillar__tile">
                <svg aria-hidden="true">
                  <use href="#hr-meditate" />
                </svg>
              </span>
              <span className="pillar__name">
                <span>{'Active'}</span> <span>{'Recovery'}</span>
              </span>
            </li>
            <li className="pillar" data-reveal="">
              <span className="pillar__tile">
                <svg aria-hidden="true">
                  <use href="#hr-breathe" />
                </svg>
              </span>
              <span className="pillar__name">
                <span>{'Mindful'}</span> <span>{'Breathing'}</span>
              </span>
            </li>
            <li className="pillar" data-reveal="">
              <span className="pillar__tile">
                <svg aria-hidden="true">
                  <use href="#hr-stretch" />
                </svg>
              </span>
              <span className="pillar__name">
                <span>{'Guided'}</span> <span>{'Stretching'}</span>
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section className="sports" id="sports" aria-labelledby="hr-sports-title">
        <h2 className="display" id="hr-sports-title" data-reveal="">
          <span className="l1">{'Explore your freedom'}</span>{' '}
          <span className="l2">{'to move in any sport'}</span>
        </h2>
        <p className="text text--center sports__lead" data-reveal="">
          {
            'Whether lifting or running, support your body with tailored mobility and recovery routines for your training and daily life.'
          }
        </p>
        <div
          className="tabs"
          role="group"
          aria-label="Routine type"
          data-reveal=""
          data-hr-tabs=""
        >
          <button type="button" aria-pressed="true">
            {'Exercise'}
          </button>
          <button type="button" aria-pressed="false">
            {'Recovery & Relief'}
          </button>
          <button type="button" aria-pressed="false">
            {'Everyday Movement'}
          </button>
        </div>
        <ul className="rail" tabIndex={0} aria-label="Sports" data-hr-rail="">
          <li className="sport">
            <img
              className="sport__img"
              src="/showcase-assets/human-range-card-lift.webp"
              width="660"
              height="776"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
            <h3 className="sport__title">{'Lifting'}</h3>
            <p className="sport__sub">{'Strength with more range.'}</p>
            <div className="widget widget--lift">
              <p className="widget__title">{'Lift Prep'}</p>
              <p className="widget__sub">{'Shoulders'}</p>
              <p className="widget__big">{'08'}</p>
              <span className="widget__timer" aria-hidden="true">
                <svg>
                  <use href="#hr-bolt" />
                </svg>
                {'Min'}
              </span>
              <span className="widget__steps" aria-hidden="true">
                <i />
                <i />
                <i className="is-on" />
                <i />
              </span>
              <p className="widget__meta">
                <span>{'Exercise 3 of 4'}</span>
                <span>{'02:00 left'}</span>
              </p>
            </div>
          </li>
          <li className="sport" data-hr-start="">
            <img
              className="sport__img"
              src="/showcase-assets/human-range-card-run.webp"
              width="660"
              height="776"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
            <h3 className="sport__title">{'Running'}</h3>
            <p className="sport__sub">{'Find more freedom in every stride.'}</p>
            <div className="widget widget--run">
              <p className="widget__title">{'Run Recovery'}</p>
              <p className="widget__sub">{'Post-run Routine'}</p>
              <span className="widget__bar" aria-hidden="true">
                <i />
              </span>
              <p className="widget__big">
                {'12 '}
                <span>{'Min'}</span>
              </p>
              <p className="widget__pace">
                <svg aria-hidden="true">
                  <use href="#hr-wave" />
                </svg>
                {'Easy Pace'}
              </p>
            </div>
          </li>
          <li className="sport">
            <img
              className="sport__img"
              src="/showcase-assets/human-range-card-hyrox.webp"
              width="660"
              height="776"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
            <h3 className="sport__title">{'Hyrox'}</h3>
            <p className="sport__sub">
              {'Support every station and every stride.'}
            </p>
            <div className="widget widget--hyrox">
              <p className="widget__title">{'Station Prep'}</p>
              <p className="widget__sub">{'Hips & Legs'}</p>
              <p className="widget__big">
                {'04 '}
                <span>{'Rounds'}</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <section
        className="awards"
        id="approach"
        aria-labelledby="hr-awards-title"
      >
        <h2 className="display" id="hr-awards-title" data-reveal="">
          <span className="l1">{'Recognized for helping'}</span>{' '}
          <span className="l2">{'people move better'}</span>
        </h2>
        <div className="awards__grid">
          <ol className="areas" data-reveal="">
            <li>
              <span>{'01'}</span>
              {' Innovation & Technology'}
            </li>
            <li>
              <span>{'02'}</span>
              {' Health & Wellbeing'}
            </li>
            <li>
              <span>{'03'}</span>
              {' Design & Experience'}
            </li>
          </ol>
          <ul className="awards__list">
            <li className="award" data-reveal="">
              <h3 className="award__title">{'Best Mobility App'}</h3>
              <p className="award__text">
                {'Guided movement that makes daily mobility feel simple'}
                <br />
                {' and accessible.'}
              </p>
              <div className="award__badge">
                <img
                  src="/showcase-assets/human-range-trophy-1.webp"
                  width="87"
                  height="150"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
                <p className="award__year">{'2020'}</p>
                <p className="award__name">{'App of the Year'}</p>
              </div>
            </li>
            <li className="award" data-reveal="">
              <h3 className="award__title">{'Excellence in Recovery'}</h3>
              <p className="award__text">
                {
                  'Helping active people make recovery an essential part of their routine.'
                }
              </p>
              <div className="award__badge">
                <img
                  src="/showcase-assets/human-range-trophy-2.webp"
                  width="120"
                  height="84"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
                <p className="award__year">{'2022'}</p>
                <p className="award__name">{'Recovery & Wellness'}</p>
              </div>
            </li>
            <li className="award" data-reveal="">
              <h3 className="award__title">{'Best Fitness Experience'}</h3>
              <p className="award__text">
                {
                  'Thoughtful guidance and intuitive design for every stage of your'
                }
                <br />
                {' movement journey.'}
              </p>
              <div className="award__badge">
                <img
                  src="/showcase-assets/human-range-trophy-3.webp"
                  width="108"
                  height="144"
                  alt=""
                  loading="lazy"
                  fetchPriority="low"
                />
                <p className="award__year">{'2024'}</p>
                <p className="award__name">{'Recovery & Wellness'}</p>
              </div>
            </li>
          </ul>
          <a
            className="btn btn--ghost awards__cta"
            href="#mobility"
            data-reveal=""
          >
            {'Explore Our Approach'}
          </a>
        </div>
      </section>
      <section className="bento" aria-label="Coaching and assessment">
        <article className="coaches" id="coaches" data-reveal="">
          <div className="coaches__faces" aria-hidden="true">
            <img
              src="/showcase-assets/human-range-coach-1.webp"
              width="144"
              height="144"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
            <img
              src="/showcase-assets/human-range-coach-2.webp"
              width="144"
              height="144"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
            <img
              src="/showcase-assets/human-range-coach-3.webp"
              width="144"
              height="144"
              alt=""
              loading="lazy"
              fetchPriority="low"
            />
          </div>
          <a className="btn btn--orange coaches__cta" href="#contact">
            {'Meet Our Coaches'}
          </a>
          <h3 className="coaches__title">{'Guidance for your next step'}</h3>
          <p className="text coaches__text">
            {
              'Get practical support from coaches who help you build a movement routine around your goals'
            }
          </p>
          <ul className="coaches__chips">
            <li className="chip chip--on">{'Personal Guidance'}</li>
            <li className="chip">{'Movement Experts'}</li>
          </ul>
        </article>
        <article className="rating" id="stories" data-reveal="">
          <p className="rating__score">
            <span className="rating__num">{'4,7'}</span>
            <span className="rating__of">{'/5'}</span>
          </p>
          <h2 className="rating__title">
            <span className="l1">{'Small daily sessions'}</span>{' '}
            <span className="l1">{'a difference you can'}</span>{' '}
            <span className="l2">{'feel'}</span>
          </h2>
          <figure className="quote">
            <img
              className="quote__photo"
              src="/showcase-assets/human-range-alex.webp"
              width="330"
              height="366"
              alt="Alex Morgan smiling in a beige T-shirt"
              loading="lazy"
              fetchPriority="low"
            />
            <span className="quote__mark" aria-hidden="true">
              {'“'}
            </span>
            <blockquote className="quote__text">
              <p>
                {
                  'Mobility used to be the part of training I skipped. Now it’s the part I look forward to'
                }
              </p>
            </blockquote>
            <figcaption className="quote__name">{'Alex Morgan'}</figcaption>
            <span className="quote__dots" aria-hidden="true">
              <i />
              <i className="is-on" />
              <i />
            </span>
            <p className="quote__count">
              <span>{'2'}</span>
              {' / 3'}
            </p>
          </figure>
        </article>
        <article className="assess" id="mobility" data-reveal="">
          <div className="score">
            <p className="score__title">{'Mobility Score'}</p>
            <p className="score__sub">{'Latest Assessment'}</p>
            <p className="score__big">
              <span data-hr-count="">{'89'}</span> <span>{'/100'}</span>
            </p>
            <ul className="score__legend" aria-hidden="true">
              <li>{'Current'}</li>
              <li>{'Baseline'}</li>
            </ul>
            <div className="score__plot" aria-hidden="true">
              <div className="score__week">
                <i style={{ '--a': '30%', '--b': '62%' } as CSSProperties} />
                <i style={{ '--a': '38%', '--b': '76%' } as CSSProperties} />
                <i style={{ '--a': '26%', '--b': '58%' } as CSSProperties} />
                <i style={{ '--a': '40%', '--b': '70%' } as CSSProperties} />
                <span>{'Week 1'}</span>
              </div>
              <div className="score__week">
                <i style={{ '--a': '34%', '--b': '72%' } as CSSProperties} />
                <i style={{ '--a': '24%', '--b': '56%' } as CSSProperties} />
                <i style={{ '--a': '30%', '--b': '66%' } as CSSProperties} />
                <i style={{ '--a': '38%', '--b': '60%' } as CSSProperties} />
                <span>{'Week 2'}</span>
              </div>
              <div className="score__week">
                <i style={{ '--a': '28%', '--b': '58%' } as CSSProperties} />
                <i style={{ '--a': '36%', '--b': '78%' } as CSSProperties} />
                <i style={{ '--a': '22%', '--b': '62%' } as CSSProperties} />
                <i style={{ '--a': '34%', '--b': '70%' } as CSSProperties} />
                <span>{'Week 3'}</span>
              </div>
              <div className="score__week">
                <i style={{ '--a': '38%', '--b': '66%' } as CSSProperties} />
                <i style={{ '--a': '26%', '--b': '74%' } as CSSProperties} />
                <i style={{ '--a': '30%', '--b': '56%' } as CSSProperties} />
                <i style={{ '--a': '22%', '--b': '64%' } as CSSProperties} />
                <span>{'Week 4'}</span>
              </div>
              <span className="score__axis">
                <span>{'100'}</span>
                <span>{'50'}</span>
                <span>{'0'}</span>
              </span>
            </div>
            <div className="score__cards">
              <div className="mini">
                <p className="mini__head">
                  <span className="mini__icon">
                    <svg aria-hidden="true">
                      <use href="#hr-arm" />
                    </svg>
                  </span>
                  {'Range of motion'}
                </p>
                <p className="mini__big">
                  {'82 '}
                  <span>{'/100'}</span>
                </p>
                <p className="mini__sub">{'Movement Range'}</p>
              </div>
              <div className="mini">
                <p className="mini__head">
                  <span className="mini__icon">
                    <svg aria-hidden="true">
                      <use href="#hr-meditate" />
                    </svg>
                  </span>
                  {'Movement control'}
                </p>
                <p className="mini__big">
                  {'76 '}
                  <span>{'/100'}</span>
                </p>
                <p className="mini__sub">{'Stability & Control'}</p>
              </div>
            </div>
          </div>
          <div className="assess__copy">
            <h2 className="assess__title">
              <span className="l1">{'Know how you'}</span>{' '}
              <span className="l1">{'move know'}</span>{' '}
              <span className="l2">{'where to start'}</span>
            </h2>
            <p className="text">
              {
                'Explore your current range of motion, find areas that need attention, and choose a routine with a clearer focus.'
              }
            </p>
            <a className="btn btn--ghost" href="#sports">
              {'Check Your Mobility'}
            </a>
          </div>
        </article>
      </section>
      <section className="next" id="recovery" aria-labelledby="hr-next-title">
        <img
          className="next__img"
          src="/showcase-assets/human-range-cta.webp"
          width="1504"
          height="1000"
          alt="Two athletes working battle ropes on an indoor track"
          loading="lazy"
          fetchPriority="low"
        />
        <div className="next__copy">
          <h2 className="display next__title" id="hr-next-title" data-reveal="">
            <span className="l1">{'Your next best'}</span>{' '}
            <span className="l2 l2--warm">{'starts with'}</span>{' '}
            <span className="l3 l3--warm">{'recovery'}</span>
          </h2>
          <a className="btn btn--orange" href="#sports" data-reveal="">
            {'Find Your Routine'}
          </a>
        </div>
      </section>
      <footer className="footer" id="contact">
        <div className="footer__top">
          <p className="footer__say" data-reveal="">
            {'Move with '}
            <span className="is-cyan">{'purpose'}</span>
          </p>
          <svg className="footer__mark" aria-hidden="true">
            <use href="#hr-logo" />
          </svg>
          <p className="footer__say footer__say--end" data-reveal="">
            {'Make time '}
            <span className="is-cyan">{'for yourself'}</span>
          </p>
        </div>
        <ul className="strip" aria-label="What Human Range stands for">
          <li className="strip__pill">{'Move Daily'}</li>
          <li className="strip__stack">
            <span>{'Endurance'}</span> <span>{'Performance'}</span>{' '}
            <span>{'Strengh'}</span>
          </li>
          <li className="strip__dim">{'Mobility & Recovery'}</li>
          <li className="strip__dim">{'Built Around You'}</li>
          <li className="strip__stack">
            <span>{'Endurance'}</span> <span>{'Performance'}</span>{' '}
            <span>{'Strengh'}</span>
          </li>
          <li className="strip__pill">{'2020 - Now'}</li>
        </ul>
        <div className="footer__main">
          <div className="footer__about" data-reveal="">
            <p className="text">
              {
                'What you do between workouts matters. Make mobility and recovery part of your routine with guided sessions that fit your sport, your schedule, and your goals.'
              }
            </p>
            <a className="btn btn--orange" href="#sports">
              {'Get Started'}
            </a>
          </div>
          <nav className="footer__cols" aria-label="Footer navigation">
            <div className="col" data-reveal="">
              <p className="col__title">{'Company'}</p>
              <ul>
                <li>
                  <a href="#approach">{'About Us'}</a>
                </li>
                <li>
                  <a href="#coaches">{'Leadership'}</a>
                </li>
                <li>
                  <a href="#contact">{'Career'}</a>
                </li>
              </ul>
            </div>
            <div className="col" data-reveal="">
              <p className="col__title col__title--bold">{'Explore'}</p>
              <ul>
                <li>
                  <a href="#approach">{'Our Approach'}</a>
                </li>
                <li>
                  <a href="#coaches">{'Coaches'}</a>
                </li>
                <li>
                  <a href="#mobility">{'Assessment'}</a>
                </li>
              </ul>
            </div>
            <div className="col" data-reveal="">
              <p className="col__title col__title--bold">{'Support'}</p>
              <ul>
                <li>
                  <a href="#stories">{'FAQ'}</a>
                </li>
                <li>
                  <a href="#contact">{'Contact'}</a>
                </li>
                <li>
                  <a href="#sports">{'Membership'}</a>
                </li>
              </ul>
            </div>
            <div className="col col--social" data-reveal="">
              <p className="col__title">{'Social Media'}</p>
              <ul className="social">
                <li>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Facebook"
                  >
                    <svg aria-hidden="true">
                      <use href="#hr-facebook" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Twitter"
                  >
                    <svg aria-hidden="true">
                      <use href="#hr-twitter" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Instagram"
                  >
                    <svg aria-hidden="true">
                      <use href="#hr-instagram" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <p className="footer__word" aria-hidden="true">
          {'Human Range'}
        </p>
        <div className="footer__base">
          <p>
            {'Guided mobility, stretching, and recovery for the way you move.'}
            <br />
            {'Build a daily habit. Make room for better movement'}
          </p>
          <p className="footer__legal">
            <span>{'All Rights Reserved'}</span>{' '}
            <span>{'Reserved Human Range © 2026'}</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
