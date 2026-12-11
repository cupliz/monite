const tags = ['Hotel', 'Furniture', 'Education'];

export default function WorksNotFound() {
  return (
    <div className="works-404">
      <div className="works-404__glow" aria-hidden="true" />

      <header className="works-404__header">
        <div className="works-404__bar">
          <a className="works-404__wordmark" href="/" aria-label="Home">
            Monite
          </a>
          <nav className="works-404__menu">
            <a className="works-404__chip" href="/works">
              Works
            </a>
          </nav>
        </div>
      </header>

      <main id="MainContent" className="works-404__main">
        <div className="works-404__numerals" aria-hidden="true">
          <span>4</span>
          <span className="works-404__numerals-alt">0</span>
          <span>4</span>
        </div>

        <div className="works-404__body">
          <div className="works-404__intro">
            <p className="works-404__label">Error 404</p>
            <h1 className="works-404__title">
              Page not found{' '}
              <span className="works-404__title-alt">Lost in the archive</span>
            </h1>
          </div>

          <div className="works-404__aside">
            <p className="works-404__text">
              The link may be incorrect, or the page has been removed.
            </p>
            <div className="works-404__actions">
              <a className="works-404__button" href="/">
                Back to works
              </a>
            </div>
          </div>
        </div>

        <footer className="works-404__footer">
          <div className="works-404__tags">
            {tags.map((tag) => (
              <span className="works-404__tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <p className="works-404__tagline">Websites designed to stand out</p>
        </footer>
      </main>
    </div>
  );
}
