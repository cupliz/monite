import type { CSSProperties } from 'react';

export const title = 'Vitaloka – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/vitaloka" />
      <meta
        name="description"
        content="Vitaloka Hotels and Resorts, a luxury retreat on the Abu Dhabi coast with signature rooms, wellness, dining and curated experiences."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/vitaloka" />
      <meta property="og:title" content="Vitaloka" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Vitaloka" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <link
        rel="preload"
        as="image"
        media="(max-width: 760px)"
        href="/showcase-assets/vitaloka-hero-mobile.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media="(min-width: 761px)"
        href="/showcase-assets/vitaloka-hero.webp"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/showcase-assets/vitaloka-plus-jakarta-sans.woff2"
        crossOrigin=""
      />
      <link rel="stylesheet" href="/showcase-assets/vitaloka.css" />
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
      <script src="/showcase-assets/vitaloka.js" defer />
      <main id="MainContent" role="main">
        <VitalokaMain />
      </main>
    </>
  );
}

function VitalokaMain() {
  return (
    <div
      id="shopify-section-vitaloka__main"
      className="shopify-section vitaloka"
    >
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' } as CSSProperties}
        aria-hidden="true"
      >
        <defs>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </symbol>
          <symbol id="i-arrow-up" viewBox="0 0 24 24">
            <path d="M7 17 17 7M8 7h9v9" />
          </symbol>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </symbol>
          <symbol id="i-heart" viewBox="0 0 24 24">
            <path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.4 4.5c2 0 3.6 1.1 4.6 2.7 1-1.6 2.6-2.7 4.6-2.7 3.2 0 5.4 2.9 4.4 6.2C19.5 15.4 12 20 12 20Z" />
          </symbol>
          <symbol id="i-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
          <symbol id="i-instagram" viewBox="0 0 24 24">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
          </symbol>
          <symbol id="i-facebook" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              stroke="none"
              d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"
            />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect x="3" y="5.5" width="18" height="13" rx="2" />
            <path d="m3.5 7 8.5 6 8.5-6" />
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
          <symbol id="i-guest" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 19.5c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5Z" />
            <path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.1.7 3.5 2.6 3.5 5.1H18" />
          </symbol>
          <symbol id="i-door" viewBox="0 0 24 24">
            <path d="M4 3.5h16v17H4zM12 3.5v17M9.5 11v2M14.5 11v2" />
          </symbol>
          <symbol id="i-calendar" viewBox="0 0 24 24">
            <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
            <path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h1M11.5 14h1M15.5 14h1M7.5 17h1M11.5 17h1" />
          </symbol>
        </defs>
      </svg>
      <header className="header wrap" id="top">
        <div className="header__bar">
          <a
            className="logo"
            href="#top"
            aria-label="Vitaloka Hotels and Resorts home"
          >
            <img
              src="/showcase-assets/vitaloka-logo.svg"
              alt=""
              width="571"
              height="290"
            />
          </a>
          <nav className="nav" aria-label="Primary navigation">
            <a href="#top" aria-current="page">
              {'Home'}
            </a>
            <a href="#about">{'About'}</a>
            <a href="#rooms">{'The Resort'}</a>
            <a href="#faq">{'FAQ'}</a>
            <a href="#contact">{'Contact Us'}</a>
          </nav>
          <div className="header__tools">
            <form
              className="search"
              role="search"
              action="/search"
              method="get"
            >
              <label className="sr-only" htmlFor="vitaloka-search">
                {'Search'}
              </label>
              <input
                id="vitaloka-search"
                type="search"
                name="q"
                placeholder="Search here"
              />
              <button className="circle-btn" type="submit" aria-label="Search">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-search" />
                </svg>
              </button>
            </form>
            <a className="circle-btn wish" href="#" aria-label="Wishlist">
              <svg className="icon" aria-hidden="true">
                <use href="#i-heart" />
              </svg>
            </a>
            <a className="user" href="#" aria-label="Eugene Mendes, 353 points">
              <img
                src="/showcase-assets/vitaloka-avatar.webp"
                width="96"
                height="96"
                alt=""
                fetchPriority="low"
              />
              <span className="user__meta" aria-hidden="true">
                <span className="user__name">{'Eugene Mendes'}</span>
                <br />
                <span className="user__pts">{'353 Points'}</span>
              </span>
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded="false"
              aria-controls="vitaloka-menu"
              aria-label="Open menu"
              data-vitaloka-menu-open=""
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-menu" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <dialog
        className="menu"
        id="vitaloka-menu"
        aria-label="Mobile navigation"
        data-vitaloka-menu=""
      >
        <nav>
          <a href="#top" aria-current="page">
            {'Home'}
          </a>
          <a href="#about">{'About'}</a>
          <a href="#rooms">{'The Resort'}</a>
          <a href="#faq">{'FAQ'}</a>
          <a href="#contact">{'Contact Us'}</a>
        </nav>
      </dialog>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero__main media">
          <picture>
            <source
              media="(max-width: 760px)"
              srcSet="/showcase-assets/vitaloka-hero-mobile.webp"
              width="660"
              height="1100"
            />
            <img
              src="/showcase-assets/vitaloka-hero.webp"
              width="1200"
              height="1200"
              alt="A couple walking on a sunlit seaside terrace under a white shade sail"
              fetchPriority="high"
            />
          </picture>
          <div className="hero__copy">
            <h1 id="hero-title">{'Luxury Retreat on the Abu Dhabi Coast'}</h1>
            <p>
              {
                'Step into a world where luxury meets the serene beauty of the Arabian Gulf. Your perfect escape awaits in an oasis.'
              }
            </p>
          </div>
          <article className="escape">
            <img
              src="/showcase-assets/vitaloka-stairs.webp"
              width="700"
              height="518"
              alt="Whitewashed stairs and a wall niche in a Greek village"
              fetchPriority="low"
            />
            <div className="escape__body">
              <h2>{'Abu Dhabi Escape Awaits'}</h2>
              <p>
                {
                  'Celebrate the festive season in grand style on the serene shores of Abu Dhabi.'
                }
              </p>
              <a
                className="ring-btn"
                href="#book"
                aria-label="Explore the Abu Dhabi escape"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
        </div>
        <div className="side media">
          <img
            src="/showcase-assets/vitaloka-side-menu.webp"
            width="830"
            height="768"
            alt=""
            fetchPriority="low"
          />
          <span className="dot" aria-hidden="true" />
          <nav className="side__menu" aria-label="Resort">
            <a href="#rooms">
              {'The Resort'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a href="#">
              {'Loyalty'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a href="#">
              {'Affiliate'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a href="#">
              {'Careers'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </nav>
          <div className="side__social">
            <span>{'Social Media'}</span>
            <ul>
              <li>
                <a href="#" aria-label="Instagram">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-instagram" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#" aria-label="Facebook">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-facebook" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#" aria-label="Email">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-mail" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="side media">
          <img
            src="/showcase-assets/vitaloka-side-resort.webp"
            width="830"
            height="769"
            alt=""
            fetchPriority="low"
          />
          <span className="dot" aria-hidden="true" />
          <div className="side__resort">
            <h2>{'VITALOKA Resort'}</h2>
            <p>{'Every journey should live long in the memory.'}</p>
          </div>
          <a className="pill" href="#about">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
      </section>
      <section className="about wrap" id="about" aria-labelledby="about-title">
        <div className="about__intro" data-reveal="">
          <div>
            <h2 id="about-title">{'About Us'}</h2>
            <div className="about__cols">
              <p>
                {
                  'At Vitaloka, we create more than just a stay we craft memories. Our Abu Dhabi retreat offers a harmonious blend of Greek-inspired architecture and Middle Eastern opulence.'
                }
              </p>
              <p>
                {
                  'Every corner is designed to immerse you in the local culture, ensuring an experience that lingers long after you’ve left.'
                }
              </p>
            </div>
          </div>
          <div className="about__video media" data-reveal="">
            <img
              src="/showcase-assets/vitaloka-paddle.webp"
              width="1100"
              height="602"
              alt="A paddleboarder gliding over a clear turquoise lagoon"
              loading="lazy"
            />
            <span className="play" aria-hidden="true">
              <svg viewBox="0 0 12 14">
                <path d="M0 0l12 7-12 7z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="features">
          <article data-reveal="" className="feature">
            <h3>{'A Sanctuary Of Serenity'}</h3>
            <p>{'Escape to pure tranquility'}</p>
            <a className="round" href="#" aria-label="A Sanctuary Of Serenity">
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
          <article data-reveal="" className="feature feature--accent">
            <h3>{'Authentic Arabian Experience'}</h3>
            <p>{'Immerse yourself in local culture'}</p>
            <img
              src="/showcase-assets/vitaloka-stairs.webp"
              width="700"
              height="518"
              alt=""
              loading="lazy"
            />
            <a
              className="round"
              href="#"
              aria-label="Authentic Arabian Experience"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
          <article data-reveal="" className="feature">
            <h3>{'Tailored Luxury For Every Guest'}</h3>
            <p>{'Personalized service at its finest'}</p>
            <a
              className="round"
              href="#"
              aria-label="Tailored Luxury For Every Guest"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
        </div>
      </section>
      <section className="rooms wrap" id="rooms" aria-labelledby="rooms-title">
        <h2 className="section-title" id="rooms-title" data-reveal="">
          {'Our Signature Rooms'}
        </h2>
        <div className="rooms__grid">
          <article data-reveal="" className="room media">
            <img
              src="/showcase-assets/vitaloka-room-1.webp"
              width="700"
              height="1346"
              alt="Warm wood-panelled hotel room with a garden view"
              loading="lazy"
            />
            <button className="plus" type="button" aria-label="Add Deluxe room">
              <svg className="icon" aria-hidden="true">
                <use href="#i-plus" />
              </svg>
            </button>
            <div className="room__body">
              <h3>{'Deluxe room'}</h3>
              <p>
                {
                  'Unwind in warm, earthy tones and rustic elegance - your tranquil escape begins here.'
                }
              </p>
              <a className="pill" href="#">
                {'Read More'}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
          <article data-reveal="" className="room room--wide media">
            <img
              src="/showcase-assets/vitaloka-room-2.webp"
              width="1300"
              height="1262"
              alt="Bright hotel bedroom with floor-to-ceiling windows and a seating corner"
              loading="lazy"
            />
            <div className="chips">
              <button className="chip" type="button">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-guest" />
                </svg>
                {'GUEST'}
              </button>
              <button className="chip" type="button">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-door" />
                </svg>
                {'Type'}
              </button>
              <button className="chip" type="button">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-calendar" />
                </svg>
                {'Date'}
              </button>
            </div>
            <div className="room__body">
              <h3>{'Premium Room'}</h3>
              <p>
                {
                  'Bask in bright, minimalist serenity with elegant arches and soft coastal light.'
                }
              </p>
              <a className="pill" href="#">
                {'Read More'}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
          <article data-reveal="" className="room media">
            <img
              src="/showcase-assets/vitaloka-room-3.webp"
              width="700"
              height="1346"
              alt="Lounge with a curved cream sofa and a marble floor"
              loading="lazy"
            />
            <button
              className="plus"
              type="button"
              aria-label="Add Supreme Room"
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-plus" />
              </svg>
            </button>
            <div className="room__body">
              <h3>{'Supreme Room'}</h3>
              <p>
                {
                  'Soak up the sun with panoramic sea views and breezy, luxurious interiors.'
                }
              </p>
              <a className="pill" href="#">
                {'Read More'}
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="hosp wrap" aria-labelledby="hosp-title">
        <h2 className="hosp__title" id="hosp-title" data-reveal="">
          {'Enjoy the'}
          <br />
          {'Hospitality'}
        </h2>
        <article data-reveal="" className="perk perk--grey">
          <img
            src="/showcase-assets/vitaloka-icon-1.webp"
            width="140"
            height="140"
            alt=""
            loading="lazy"
          />
          <h3>
            {'Personalized'}
            <br />
            {'Service'}
          </h3>
          <p>{'Our comfort, our priority'}</p>
          <a href="#">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
        <article data-reveal="" className="perk">
          <img
            src="/showcase-assets/vitaloka-icon-2.webp"
            width="140"
            height="140"
            alt=""
            loading="lazy"
          />
          <h3>
            {'Adventure &'}
            <br />
            {'Exploration'}
          </h3>
          <p>{'Discover the unseen'}</p>
          <a href="#">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
        <article data-reveal="" className="perk">
          <img
            src="/showcase-assets/vitaloka-icon-3.webp"
            width="140"
            height="140"
            alt=""
            loading="lazy"
          />
          <h3>
            {'Luxurious'}
            <br />
            {'Accommodations'}
          </h3>
          <p>{'Indulge in elegance'}</p>
          <a href="#">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
        <article data-reveal="" className="perk">
          <img
            src="/showcase-assets/vitaloka-icon-4.webp"
            width="140"
            height="140"
            alt=""
            loading="lazy"
          />
          <h3>
            {'Exquisite Dining'}
            <br />
            {'Experiences'}
          </h3>
          <p>{'A culinary journey'}</p>
          <a href="#">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
        <article data-reveal="" className="perk perk--grey">
          <img
            src="/showcase-assets/vitaloka-icon-5.webp"
            width="140"
            height="140"
            alt=""
            loading="lazy"
          />
          <h3>
            {'Cozy Private'}
            <br />
            {'Wellness & Spa'}
          </h3>
          <p>{'Revitalize your senses'}</p>
          <a href="#">
            {'Read More'}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
      </section>
      <section className="book wrap" id="book" aria-labelledby="book-title">
        <h2 className="section-title" id="book-title" data-reveal="">
          {'Book the Experience'}
        </h2>
        <div className="book__grid">
          <article data-reveal="" className="exp exp--tall media">
            <img
              src="/showcase-assets/vitaloka-book-1.webp"
              width="1040"
              height="1333"
              alt="Spa treatment bed beside a bright window"
              loading="lazy"
            />
            <h3>{'Private Wellness & Spa'}</h3>
            <a className="pill" href="#">
              {'Book Now'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
          <article data-reveal="" className="exp exp--tall media">
            <img
              src="/showcase-assets/vitaloka-book-2.webp"
              width="1040"
              height="1333"
              alt="Whitewashed villa reflected in a still pool"
              loading="lazy"
            />
            <h3>{'Infinity Pool by the Ocean'}</h3>
            <a className="pill" href="#">
              {'Book Now'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
          <article data-reveal="" className="exp media">
            <img
              src="/showcase-assets/vitaloka-book-3.webp"
              width="700"
              height="648"
              alt="Two guests in a clear kayak on turquoise water"
              loading="lazy"
            />
            <h3>{'Glass Kayaking'}</h3>
            <a className="pill" href="#">
              {'Book Now'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
          <article data-reveal="" className="exp media">
            <img
              src="/showcase-assets/vitaloka-book-4.webp"
              width="700"
              height="648"
              alt="Hot stone massage with white orchids"
              loading="lazy"
            />
            <h3>{'Lava Shell Massage'}</h3>
            <a className="pill" href="#">
              {'Book Now'}
              <svg className="icon" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </article>
        </div>
      </section>
      <section className="faq wrap" id="faq" aria-labelledby="faq-title">
        <div className="faq__intro" data-reveal="">
          <h2 id="faq-title">{'Frequently Asked Questions'}</h2>
          <p>
            {
              'Contact us if you still have any questions to make your experience smoother.'
            }
          </p>
          <div className="faq__thumbs">
            <img
              src="/showcase-assets/vitaloka-faq-1.webp"
              width="300"
              height="300"
              alt=""
              loading="lazy"
            />
            <img
              src="/showcase-assets/vitaloka-faq-2.webp"
              width="300"
              height="300"
              alt=""
              loading="lazy"
            />
            <img
              src="/showcase-assets/vitaloka-faq-3.webp"
              width="300"
              height="300"
              alt=""
              loading="lazy"
            />
          </div>
        </div>
        <div className="faq__list" data-reveal="">
          <div className="faq__item faq__item--open">
            <button
              className="faq__q"
              type="button"
              id="faq-q1"
              aria-expanded="true"
              aria-controls="faq-a1"
            >
              <span className="faq__num">{'01'}</span>
              <span className="faq__text">
                {'Is an irport shuttle available?'}
              </span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id="faq-a1"
              role="region"
              aria-labelledby="faq-q1"
            >
              <p>
                {
                  'Yes, we provide complimentary shuttle services to ensure a seamless journey.'
                }
              </p>
            </div>
          </div>
          <div className="faq__item">
            <button
              className="faq__q"
              type="button"
              id="faq-q2"
              aria-expanded="false"
              aria-controls="faq-a2"
            >
              <span className="faq__num">{'02'}</span>
              <span className="faq__text">
                {
                  'How far is VITALOKA Santorini Abu Dhabi retreat from the airport?'
                }
              </span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id="faq-a2"
              role="region"
              aria-labelledby="faq-q2"
              hidden
            >
              <p>
                {
                  'Our concierge can arrange a private transfer from the airport straight to the retreat.'
                }
              </p>
            </div>
          </div>
          <div className="faq__item">
            <button
              className="faq__q"
              type="button"
              id="faq-q3"
              aria-expanded="false"
              aria-controls="faq-a3"
            >
              <span className="faq__num">{'03'}</span>
              <span className="faq__text">
                {'Are there fitness facilities at the resort?'}
              </span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id="faq-a3"
              role="region"
              aria-labelledby="faq-q3"
              hidden
            >
              <p>
                {
                  'Yes, guests have access to a fully equipped fitness center and daily wellness classes.'
                }
              </p>
            </div>
          </div>
          <div className="faq__item">
            <button
              className="faq__q"
              type="button"
              id="faq-q4"
              aria-expanded="false"
              aria-controls="faq-a4"
            >
              <span className="faq__num">{'04'}</span>
              <span className="faq__text">
                {'How can I book my experience?'}
              </span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id="faq-a4"
              role="region"
              aria-labelledby="faq-q4"
              hidden
            >
              <p>
                {
                  'Choose an experience above and select Book Now, or contact our concierge team.'
                }
              </p>
            </div>
          </div>
          <div className="faq__item">
            <button
              className="faq__q"
              type="button"
              id="faq-q5"
              aria-expanded="false"
              aria-controls="faq-a5"
            >
              <span className="faq__num">{'05'}</span>
              <span className="faq__text">
                {'Is there free parking onsite?'}
              </span>
              <span className="faq__icon" aria-hidden="true" />
            </button>
            <div
              className="faq__a"
              id="faq-a5"
              role="region"
              aria-labelledby="faq-q5"
              hidden
            >
              <p>
                {
                  'Yes, complimentary parking and valet service are available for all guests.'
                }
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta" aria-labelledby="cta-title" data-reveal="">
        <img
          src="/showcase-assets/vitaloka-cta.webp"
          width="1500"
          height="625"
          alt=""
          loading="lazy"
        />
        <h2 id="cta-title">
          {'Your Abu Dhabi Escape Awaits'}
          <br />
          {'Book Your Experience Right Now'}
        </h2>
        <p>
          {
            'Whether you wish to relax by the pool, embark on a desert adventure, or explore the rich cultural heritage of Abu Dhabi, our resort offers a range of activities to suit your every mood.'
          }
        </p>
        <a className="pill" href="#book">
          {'Book Now'}
          <svg className="icon" aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>
      </section>
      <footer className="footer wrap" id="contact">
        <div className="footer__top" data-reveal="">
          <a
            className="logo"
            href="#top"
            aria-label="Vitaloka Hotels and Resorts home"
          >
            <img
              src="/showcase-assets/vitaloka-logo.svg"
              alt=""
              width="571"
              height="290"
              loading="lazy"
            />
          </a>
          <nav className="footer__links" aria-label="Footer navigation">
            <a href="#">{'Home'}</a>
            <a href="#about">{'About'}</a>
            <a href="#rooms">{'The Resort'}</a>
            <a href="#faq">{'FAQ'}</a>
            <a href="#contact">{'Contact'}</a>
          </nav>
          <nav className="footer__links" aria-label="Booking">
            <a href="#book">{'How to Book?'}</a>
            <a href="#">{'Explore Itinerary'}</a>
            <a href="#">{'Terms and Conditions'}</a>
          </nav>
          <nav className="footer__links" aria-label="Legal">
            <a href="#">{'Refund Policy'}</a>
            <a href="#">{'Privacy Policy'}</a>
            <a href="#">{'Cookie Policy'}</a>
            <a href="#">{'Terms and Conditions'}</a>
          </nav>
        </div>
        <div className="footer__bottom" data-reveal="">
          <div className="news">
            <h2>{'Join Our Newsletter'}</h2>
            <p>
              {
                'Connect, share, and get exclusive tips - be part of the future of music creation!'
              }
            </p>
            <form
              method="post"
              action="#vitaloka-newsletter"
              data-preview-form="customer"
              id="vitaloka-newsletter"
            >
              <input
                type="hidden"
                name="contact[tags]"
                defaultValue="newsletter,vitaloka-demo"
              />
              <svg className="icon" aria-hidden="true">
                <use href="#i-mail" />
              </svg>
              <label className="sr-only" htmlFor="vitaloka-email">
                {'Email address'}
              </label>
              <input
                id="vitaloka-email"
                type="email"
                name="contact[email]"
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
              <button type="submit" aria-label="Subscribe">
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow-up" />
                </svg>
              </button>
            </form>
          </div>
          <ul className="socials">
            <li>
              <a href="#">{'Facebook'}</a>
            </li>
            <li>
              <a href="#">{'Instagram'}</a>
            </li>
            <li>
              <a href="#">{'Twitter'}</a>
            </li>
            <li>
              <a href="#">{'LinkedIn'}</a>
            </li>
          </ul>
        </div>
        <p className="news__status" id="vitaloka-news-status" role="status" />
        <p className="copyright">{'© 2024 VITALOKA / All Rights Reserved'}</p>
      </footer>
    </div>
  );
}
