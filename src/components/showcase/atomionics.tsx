export const title = 'Atomionics – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/atomionics" />
      <meta
        name="description"
        content="Atomionics measures gravity with quantum sensors from a moving vehicle, then turns the readings into a 3D map of what is underground."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/atomionics" />
      <meta property="og:title" content="Atomionics" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Atomionics" />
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
          'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap'
        }
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `*,
      *::before,
      *::after {
        box-sizing: border-box;
      }

      body {
        margin: 0;
      }

      
        html,
        body {
          overflow-x: clip;
        }

        body {
          background: #0b0b0b;
        }`,
        }}
      />
    </>
  );
}

export default function Page() {
  return (
    <>
      <script src="/showcase-assets/atomionics.js" defer />
      <main id="MainContent" role="main">
        <AtomionicsMain />
      </main>
    </>
  );
}

function AtomionicsMain() {
  return (
    <div
      id="shopify-section-atomionics__main"
      className="shopify-section atomionics-section"
    >
      <section
        className="atom-scan"
        id="atom-scan-atomionics__main"
        aria-labelledby="atom-scan-title-atomionics__main"
        data-scan=""
        data-labels={
          '{    "layers": [      "Transported cover",      "Sedimentary rock",      "Metamorphic rock",      "Mineralized zone"    ],    "vehicle": "GRAVIO survey vehicle",    "log": "Density log",    "density": "Density",    "densityUnit": "g/cm³"  }'
        }
      >
        <div className="atom-scan__track" data-scan-track="">
          <div className="atom-scan__stage">
            <div className="atom-scan__intro">
              <h1
                className="atom-scan__title"
                id="atom-scan-title-atomionics__main"
              >
                {'What is quantum gravimetry?'}
              </h1>
              <p>
                {
                  'Dense rock pulls slightly harder than the rock around it. GRAVIO measures that pull from the surface using laser-cooled atoms in free fall, so a buried orebody shows up as a rise in gravity before anyone drills.'
                }
              </p>
            </div>
            <figure className="atom-scan__fig">
              <div
                className="atom-scan__plot"
                role="img"
                aria-label="Cross-section of the ground. Thin rings beam down into the ground from a survey vehicle on the surface, and the air above stays clear. A scan line moves down from the vehicle, through transported cover, sedimentary rock, metamorphic rock and a mineralized zone, and stops at a dense orebody, with the rings passing behind it. Density rises with each layer and peaks at the orebody."
              >
                <i className="atom-crop" />
                <i className="atom-crop" />
                <i className="atom-crop" />
                <i className="atom-crop" />
                <canvas
                  className="atom-scan__canvas"
                  data-scan-canvas=""
                  aria-hidden="true"
                />
                <div
                  className="atom-scan__state"
                  data-scan-state=""
                  aria-hidden="true"
                >
                  <i>
                    <span>{'Surface'}</span>
                    <span>{'Cover'}</span>
                    <span>{'Sedimentary'}</span>
                    <span>{'Metamorphic'}</span>
                    <span>{'Mineralized'}</span>
                    <span>{'Orebody'}</span>
                  </i>
                </div>
                <span
                  className="atom-scan__tag"
                  data-scan-density=""
                  aria-hidden="true"
                >
                  {'Density 1.9 g/cm³'}
                </span>
                <div className="atom-gauge" aria-hidden="true">
                  <svg viewBox="-50 -50 100 100">
                    <circle
                      r="49"
                      fill="#0b0b0b"
                      stroke="#fff"
                      strokeWidth="1"
                    />
                    <g data-gauge-ticks="" stroke="#fff" />
                    <line
                      data-gauge-needle=""
                      y1="6"
                      y2="-37"
                      stroke="#5a9df0"
                      strokeWidth="1.75"
                    />
                    <circle r="2.5" fill="#5a9df0" />
                    <text
                      className="atom-gauge__value"
                      y="24"
                      data-gauge-value=""
                    >
                      {'0'}
                    </text>
                    <text className="atom-gauge__unit" y="35">
                      {'m depth'}
                    </text>
                  </svg>
                </div>
              </div>
              <figcaption className="atom-scan__foot">
                <span className="atom-scan__cap">
                  <b>{'Fig. 01'}</b>
                  {'Layers of the subsurface, illustrative values'}
                </span>
                <span
                  className="atom-scan__cue"
                  data-scan-cue=""
                  aria-hidden="true"
                >
                  {'Scroll to descend '}
                  <svg width="12" height="16" viewBox="0 0 12 16" fill="none">
                    <path
                      d="M6 0v14M1 9l5 5 5-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <style
        dangerouslySetInnerHTML={{
          __html: `.atom-scan {
  --atom-ink: #0b0b0b;
  --atom-sans: "Instrument Sans", system-ui, sans-serif;
  --atom-mono: "Geist Mono", ui-monospace, monospace;
  --atom-gutter: clamp(16px, 4.4vw, 64px);
  --atom-ease: cubic-bezier(.2, .7, .1, 1);

  font-family: var(--atom-sans);
  font-size: 17px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  background: var(--atom-ink);
  color: #fff;
}
.atom-scan h1,
.atom-scan p,
.atom-scan figure { margin: 0; padding: 0; }
.atom-scan canvas,
.atom-scan svg { display: block; }
.atom-scan__stage {
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2vw, 28px);
  padding: clamp(24px, 3vw, 40px) var(--atom-gutter) 24px;
}
.atom-scan__intro {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 12px var(--atom-gutter);
  align-items: start;
}
.atom-scan__title {
  font-size: clamp(1.875rem, 3.5vw, 3.25rem);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -.032em;
  text-wrap: balance;
}
.atom-scan__intro p { max-width: 33em; font-size: clamp(1rem, 1.25vw, 1.125rem); line-height: 1.42; color: #c9c8bf; }
.atom-scan__fig { display: none; flex: 1 1 auto; flex-direction: column; min-height: 0; gap: 10px; }
.js .atom-scan__fig { display: flex; }
.atom-scan__plot { position: relative; flex: 1 1 auto; min-height: 0; height: clamp(380px, 52vw, 700px); overflow: hidden; }
.atom-scan__canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.atom-crop { position: absolute; z-index: 2; width: 12px; height: 12px; border: 0 solid #fff; pointer-events: none; }
.atom-crop:nth-of-type(1) { top: 0; left: 0; border-width: 1px 0 0 1px; }
.atom-crop:nth-of-type(2) { top: 0; right: 0; border-width: 1px 1px 0 0; }
.atom-crop:nth-of-type(3) { bottom: 0; left: 0; border-width: 0 0 1px 1px; }
.atom-crop:nth-of-type(4) { right: 0; bottom: 0; border-width: 0 1px 1px 0; }
.atom-scan__tag {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  font-family: var(--atom-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: .03em;
  line-height: 1.2;
  padding: 2px 5px;
  background: var(--atom-ink);
  white-space: nowrap;
  color: #5a9df0;
  pointer-events: none;
}
.atom-scan__state {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  height: calc(1.3em + 4px);
  overflow: hidden;
  font-family: var(--atom-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: .04em;
  line-height: 1.3;
  text-transform: uppercase;
  pointer-events: none;
}
.atom-scan__state i {
  display: block;
  font-style: normal;
  transform: translateY(calc(var(--s, 0) * (-1.3em - 4px)));
  transition: transform .5s var(--atom-ease);
}
.atom-scan__state span { display: block; width: fit-content; height: calc(1.3em + 4px); padding: 2px 5px; background: var(--atom-ink); }
.atom-gauge {
  position: absolute;
  right: 14px;
  bottom: 16px;
  z-index: 3;
  width: clamp(70px, 7vw, 92px);
}
.atom-gauge svg { width: 100%; height: auto; overflow: visible; }
.atom-gauge text { fill: #fff; font-family: var(--atom-mono); text-anchor: middle; }
.atom-gauge__value { font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
.atom-gauge__unit { font-size: 8px; letter-spacing: .05em; }
.atom-scan__foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 44px; }
.atom-scan__cap { font-family: var(--atom-mono); font-size: 11px; letter-spacing: .03em; line-height: 1.35; text-transform: uppercase; color: #c9c8bf; }
.atom-scan__cap b { margin-right: 10px; font-weight: 500; color: #5a9df0; }
.atom-scan__cue {
  display: flex;
  flex: none;
  align-items: center;
  gap: 10px;
  font-family: var(--atom-mono);
  font-size: 11px;
  letter-spacing: .03em;
  text-transform: uppercase;
  transition: opacity .4s;
}
.atom-scan__cue.is-off { opacity: 0; }

.atom-scan--pinned .atom-scan__track { height: 560vh; }
.atom-scan--pinned .atom-scan__stage { position: sticky; top: 0; height: 100svh; padding-block: clamp(20px, 2.6vw, 36px) 14px; }
.atom-scan--pinned .atom-scan__plot { height: auto; }

@media (max-width: 760px) {
  .atom-scan__intro { grid-template-columns: minmax(0, 1fr); }
  .atom-scan__state { font-size: 11px; }
  .atom-scan__tag { font-size: 10px; }
  .atom-gauge { right: 8px; bottom: 8px; }
  .atom-scan__intro p { font-size: 15px; line-height: 1.38; }
}

@media (prefers-reduced-motion: reduce) {
  .atom-scan *,
  .atom-scan *::before,
  .atom-scan *::after { transition-duration: .01ms !important; }
}`,
        }}
      />
    </div>
  );
}
