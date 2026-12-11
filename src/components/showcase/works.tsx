import type { CSSProperties } from 'react';
import { archiveWorks, homepageWorks, type Work } from '../works-catalog';

export const title = 'Works – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead({ homepage = false } = {}) {
  const url = homepage ? 'https://monite.id/' : 'https://monite.id/works';
  return (
    <>
      <link rel="canonical" href={url} />
      <meta
        name="description"
        content="A showcase of website designs for hotels, furniture and education brands. Browse the work, get inspired, and redesign your own site."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content="Works" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Works" />
      <meta name="twitter:description" content="Website design showcase" />
      <link rel="stylesheet" href="/showcase-assets/works.css" />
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

export default function Page({ homepage = false } = {}) {
  return (
    <>
      <div className="mobile-wrapper is-mobile:absolute is-mobile:left-0 is-mobile:top-0 is-mobile:w-full is-mobile:h-full is-mobile:overflow-x-hidden">
        <WorksHeaderGroupHeader />
        <main id="MainContent" className="content" data-taxi="">
          <WorksWorks homepage={homepage} />
        </main>
      </div>
      <script src="/showcase-assets/works.js" defer />
    </>
  );
}

function WorksHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-works-header-group__header"
      className="shopify-section"
    >
      <div className="loader fixed top-0 left-0 w-screen h-[100svh] flex items-center justify-center px-container monospace-10 bg-black select-none z-loader">
        <div className="loader__overlay absolute-full bg-blue/50 opacity-0" />
        <div className="flex flex-col gap-container">
          <div className="flex max-md:flex-col gap-container">
            <div className="md:w-305">
              <span className="works-wordmark works-wordmark--loader">
                {'Monite'}
              </span>
            </div>
            <div className="flex gap-container items-start justify-between md:mt-3">
              <div className="w-175 md:w-110 flex flex-wrap gap-grid items-center justfiy-start">
                <span className="works-tag monospace-10 leading-none">
                  {'Hotel'}
                </span>
                <span className="works-tag monospace-10 leading-none">
                  {'Furniture'}
                </span>
                <span className="works-tag monospace-10 leading-none">
                  {'Education'}
                </span>
              </div>
              <div className="h-full flex flex-col items-end justify-between text-right">
                <div className={'max-xl:[&_br]:hidden'}>
                  {'Websites'}
                  <br />
                  {' designed to'}
                  <br />
                  {' stand out'}
                </div>
                <div />
              </div>
            </div>
          </div>
          <div className="flex gap-container items-center">
            <div className="relative h-px bg-white/30 flex-1">
              <div className="loader__timeline absolute top-0 left-0 w-full h-full bg-white origin-left" />
            </div>
            <div className="flex gap-3 items-center">
              <div className="loader__counter">{'000'}</div>
              <div className="opacity-30">{'100'}</div>
            </div>
          </div>
        </div>
      </div>
      <header className="header fixed admin:top-[32px] not-admin:top-0 w-screen max-md:flex max-md:justify-center px-container pt-container pointer-events-none will-change-transform z-header">
        <div className="header__inner flex items-center justify-center md:justify-between max-md:bg-white/30 max-md:backdrop-blur-[2rem] max-md:rounded-[0.5rem]">
          <div className="flex items-center md:bg-white/30 md:backdrop-blur-[2rem] pointer-events-auto rounded-[0.5rem]">
            <div className="flex items-center justify-center px-10">
              <a
                aria-label="Home"
                className="works-wordmark works-wordmark--header inline-block"
                href="/"
                data-taxi-ignore=""
              >
                {'Monite'}
              </a>
            </div>
            <div className="button-group menu flex items-center gap-3 p-3">
              <a
                className="button h-30 flex items-center justify-center px-15 monospace-10 leading-none bg-white text-black cursor-pointer rounded-[0.4rem]"
                href="/works"
                data-taxi-ignore=""
              >
                {'Works'}
              </a>
            </div>
          </div>
        </div>
      </header>
      <div className="popup fixed top-0 left-0 w-screen h-[100svh] pointer-events-none z-popup">
        <div className="popup__inner w-full h-full">
          <div
            className="player relative w-full h-full bg-black"
            data-cursor-text-play="Play"
            data-cursor-text-pause="Pause"
          >
            <video
              className="player__video absolute-full cursor-pointer object-contain select-none"
              data-cursor-show=""
              data-cursor-text="Pause"
              playsInline
            />
            <div className="relative w-full h-full flex items-end lg:items-center p-container pointer-events-none">
              <div
                className="player__controls w-full flex max-lg:flex-col gap-grid lg:gap-20 lg:items-center max-lg:justify-end pointer-events-auto"
                data-cursor-hide=""
              >
                <div className="flex gap-grid items-center uppercase">
                  <div className="player__client heading-16" />
                  <div className="player__display-name heading-16-alt" />
                </div>
                <div className="player__timeline h-10 flex items-center cursor-pointer lg:flex-1">
                  <div className="relative w-full h-px bg-white/30">
                    <div className="player__timeline-current absolute top-0 left-0 w-full h-full bg-white origin-left" />
                  </div>
                </div>
                <div className="flex gap-grid justify-between monospace-10">
                  <div className="player__play relative lg:hidden cursor-pointer">
                    <div className="player__play-on link absolute top-1/2 left-0 -translate-y-1/2">
                      {'Play'}
                    </div>
                    <div className="player__play-off link">{'Pause'}</div>
                  </div>
                  <div className="flex gap-grid items-center">
                    <div className="player__sound relative cursor-pointer">
                      <div className="player__sound-on link absolute top-1/2 left-0 -translate-y-1/2">
                        {'Sound on'}
                      </div>
                      <div className="player__sound-off link">
                        {'Sound off'}
                      </div>
                    </div>
                    <div className="player__fullscreen link cursor-pointer z-1">
                      {'Fullscreen'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="popup__close link absolute admin:top-[calc(var(--padding-container)_+_32px)] not-admin:top-container left-1/2 h-14 flex items-center justify-center px-3 monospace-10 leading-none bg-white/30 backdrop-blur-[2rem] cursor-pointer rounded-[0.2rem] -translate-x-1/2">
            {'Close'}
          </div>
        </div>
      </div>
      <div className="cursor fixed top-10 left-10 monospace-10 opacity-0 pointer-events-none select-none z-cursor" />
      <div className="fade fixed top-0 left-0 w-screen h-[100svh] bg-black pointer-events-none z-transition" />
      <div id="tarteaucitronServices" hidden />
      <style
        dangerouslySetInnerHTML={{
          __html: `.works-wordmark {
    font-family: 'PP Editorial New', serif;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    white-space: nowrap;
    color: #fff;
    text-decoration: none;
  }

  .works-wordmark--loader {
    display: block;
    font-size: 8rem;
  }

  .works-wordmark--header {
    font-size: 2.2rem;
  }

  .works-tag {
    display: inline-flex;
    align-items: center;
    height: 1.4rem;
    padding-inline: 0.5rem;
    border: 1px solid #fff;
    border-radius: 999px;
    text-transform: uppercase;
    white-space: nowrap;
  }`,
        }}
      />
    </div>
  );
}

function WorksWorks({ homepage }: { homepage: boolean }) {
  const works = homepage ? homepageWorks : archiveWorks;
  const orderedWorks = [
    ...works.filter((work) => work.featured),
    ...works.filter((work) => !work.featured),
  ];
  const categories = [...new Set(works.map((work) => work.category))];
  const tags = [...new Set(works.flatMap((work) => work.tags))];

  return (
    <div id="shopify-section-works__works" className="shopify-section">
      <div
        className="relative w-screen pt-150 lg:pt-200 pb-[calc(var(--padding-container)_*_2_+_3rem_+_0.6rem)] bg-black"
        data-taxi-view="archive-work"
      >
        <div className="absolute-full pointer-events-none z-1">
          <div className="overlay sticky top-0 left-0 w-screen h-[100svh] bg-blue/50 opacity-0" />
        </div>
        <h1 className="invisible">
          {homepage ? 'Website design portfolio and redesign studio' : 'Works'}
        </h1>
        <div className="filters absolute-full pointer-events-none select-none z-header">
          <div className="sticky top-0 left-0 w-screen h-[100svh] admin:pt-[calc(var(--padding-container)_+_var(--header-height)_+_0.3rem_+_32px)] md:admin:pt-[calc(var(--padding-container)_+_32px)] not-admin:pt-[calc(var(--padding-container)_+_var(--header-height)_+_0.3rem)] md:not-admin:pt-container">
            <div className="flex items-center justify-center">
              <div className="filters__overlay absolute-full md:hidden bg-black/75 cursor-pointer pointer-events-none -z-1" />
              <div className="max-md:w-(--header-width) p-3 bg-white/30 backdrop-blur-[2rem] pointer-events-auto rounded-[0.5rem]">
                <div className="filters__toggle h-30 flex items-center justify-between md:hidden px-15 monospace-10 leading-none bg-white text-black cursor-pointer rounded-[0.4rem]">
                  <div className="filters__toggle-text">{'Filters'}</div>
                  <div className="filters__toggle-cross relative w-6 h-6 origin-center">
                    <div className="absolute-center w-full h-px bg-black" />
                    <div className="absolute-center w-full h-px bg-black rotate-90" />
                  </div>
                </div>
                <div className="filters__panel overflow-hidden">
                  <div className="button-group flex max-md:flex-col gap-3 md:items-center max-md:mt-3 overflow-hidden">
                    <WorkFilter label="All" />
                    {categories.map((category) => (
                      <WorkFilter key={category} label={category} />
                    ))}
                    {tags
                      .filter((tag) => !categories.includes(tag))
                      .map((tag) => (
                        <WorkFilter key={tag} label={tag} tag />
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute-full pointer-events-none select-none">
          <div className="sticky top-0 left-0 w-screen h-[100svh]">
            {orderedWorks.map((work) => (
              <div
                className="archive-work__media absolute-full opacity-0"
                key={work.route}
              >
                <div className="archive-work__media-image absolute-full">
                  <WorkImage
                    file={work.images[0]}
                    alt={work.client + ' ' + work.title}
                    sizes="100vw"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="work-items will-change-transform">
          {orderedWorks.map((work) => (
            <WorkRow key={work.route} work={work} />
          ))}
        </div>
        <div className="absolute-full pointer-events-none select-none">
          <div className="sticky top-0 left-0 w-screen h-[100svh] flex items-end justify-center pb-container">
            <div className="flex items-center justify-center">
              <div
                className="archive-work__view-toggle grid grid-cols-[repeat(var(--view-count),_minmax(0,_1fr))] gap-3 items-center p-3 bg-white/30 backdrop-blur-[2rem] pointer-events-auto rounded-[0.5rem]"
                aria-label="View mode"
                data-view="grid"
                data-view-toggle=""
                role="tablist"
                style={
                  {
                    '--active-index': '0',
                    '--indicator-index': '0',
                    '--view-count': '2',
                  } as CSSProperties
                }
              >
                <div
                  className="archive-work__view-toggle-indicator absolute top-3 left-3 w-[calc((100%_-_0.6rem_-_((var(--view-count)_-_1)_*_0.3rem))_/_var(--view-count))] h-[calc(100%_-_0.6rem)] bg-white pointer-events-none rounded-[0.4rem] -z-1"
                  aria-hidden="true"
                />
                <button
                  className="archive-work__view-toggle-button link a flex h-30 items-center justify-center px-15 monospace-10 cursor-pointer"
                  aria-pressed="true"
                  data-view="grid"
                  data-view-index="0"
                  data-view-option=""
                  role="tab"
                  type="button"
                >
                  {'Grid view'}
                </button>
                <button
                  className="archive-work__view-toggle-button link flex h-30 items-center justify-center px-15 monospace-10 cursor-pointer"
                  aria-pressed="false"
                  data-view="list"
                  data-view-index="1"
                  data-view-option=""
                  role="tab"
                  type="button"
                >
                  {'List view'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `.work-item__tag {
    display: inline-flex;
    align-items: center;
    height: 1.4rem;
    padding-inline: 0.5rem;
    border: 1px solid #fff;
    border-radius: 999px;
    background: transparent;
    color: #fff;
    cursor: pointer;
    text-transform: uppercase;
    white-space: nowrap;
    transition: background-color 0.2s, color 0.2s;
  }

  .work-item__tag:hover,
  .work-item__tag:focus-visible {
    background: #fff;
    color: #000;
  }

  .work-item__tag:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  /* Tag filters without a category button only show while they are the active filter. */
  .button[data-filter-tag]:not(.a) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .work-item__tag {
      transition: none;
    }
  }`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `(() => {
    if (window.__worksTagFilter) return;
    window.__worksTagFilter = true;

    // Tag buttons reuse the archive filter: clicking one activates the matching filter option.
    document.addEventListener('click', (event) => {
      const tag = event.target instanceof Element ? event.target.closest('[data-tag-filter]') : null;
      if (!tag) return;

      const option = document.querySelector(
        \`[data-filter-option][data-filter-value="\${CSS.escape(tag.dataset.tagFilter)}"]\`
      );
      if (option && !option.classList.contains('a')) option.click();
    });
  })();`,
        }}
      />
    </div>
  );
}

function filterKey(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function WorkFilter({ label, tag }: { label: string; tag?: boolean }) {
  return (
    <div
      className="button h-30 flex items-center justify-center px-15 monospace-10 leading-none bg-white text-black cursor-pointer rounded-[0.4rem]"
      data-filter-option=""
      data-filter-tag={tag ? '' : undefined}
      data-filter-value={filterKey(label)}
    >
      {label}
    </div>
  );
}

function WorkImage({
  file,
  alt,
  sizes,
}: {
  file: string;
  alt: string;
  sizes: string;
}) {
  return (
    <div className="image w-full h-full">
      <figure className="w-full h-full">
        <img
          className="lazy opacity-0 w-full h-full object-cover"
          width="1280"
          height="720"
          alt={alt}
          data-src={'/showcase-assets/' + file}
          data-sizes={sizes}
        />
      </figure>
    </div>
  );
}

function WorkRow({ work }: { work: Work }) {
  const { category, client, title, route, metadata, tags, images } = work;
  const alt = client + ' ' + title;
  const filters = [category, ...tags].map(filterKey).join(',');

  return (
    <div>
      <div className="work-item" data-work-categories={filters}>
        <div className="work-item__row relative grid-w gap-y-5 items-end py-20 lg:py-10">
          <a
            className="absolute-full"
            href={route}
            aria-label={alt}
            data-taxi-ignore=""
          />
          <div className="col-span-full xl:col-start-1 xl:col-end-7 flex flex-col gap-5 items-start xl:-mb-5">
            <div className="flex gap-grid items-center monospace-10">
              <div>{category}</div>
              <div className="xl:hidden">{metadata[0]}</div>
              <div className="xl:hidden">{metadata[1]}</div>
            </div>
            <div className="flex flex-wrap gap-x-grid items-center uppercase">
              <div className="heading-24 shrink-0">{client}</div>
              <div className="work-item__name heading-24-alt opacity-30 shrink-0">
                {title}
              </div>
            </div>
          </div>
          <div className="max-xl:hidden xl:col-start-7 xl:col-end-8 monospace-10">
            {metadata[0]}
          </div>
          <div className="max-xl:hidden xl:col-start-8 xl:col-end-9 monospace-10">
            {metadata[1]}
          </div>
          <div className="col-span-full xl:col-start-10 xl:col-end-13">
            <div className="relative z-1 flex flex-wrap gap-grid items-center">
              {tags.map((tag) => (
                <button
                  className="work-item__tag monospace-10 leading-none"
                  type="button"
                  data-tag-filter={filterKey(tag)}
                  key={tag}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="max-xl:px-container">
          <div className="border-t border-white/10">
            <a
              className="work-item__medias grid grid-cols-4 max-lg:border-x border-b border-white/10 overflow-hidden"
              data-cursor-show=""
              data-cursor-text="Discover"
              href={route}
              data-taxi-ignore=""
            >
              {images.map((file, index) => (
                <div
                  className={[
                    'work-item__media relative max-lg:col-span-full h-0 pb-[55.14%]',
                    index > 0 && 'max-lg:hidden',
                    index < images.length - 1 && 'lg:border-r border-white/10',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  key={file}
                >
                  <div className="absolute-full overflow-hidden">
                    <div className="work-item__media-image absolute-full pointer-events-none select-none">
                      <WorkImage
                        file={file}
                        alt={alt}
                        sizes="(max-width: 1023px) 100vw, 25vw"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </a>
          </div>
        </div>
      </div>
      <div className="archive-work__spacing h-50" />
    </div>
  );
}
