import type { CSSProperties } from 'react';

export const title = 'Nastasia Village – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/nastasia" />
      <meta
        name="description"
        content="Nastasia Village is a boutique hotel in Naxos, Greece, minutes from Chora, with 18 Cycladic rooms, a private garden, and homemade breakfast."
      />
      <link
        rel="preload"
        as="style"
        href="/showcase-assets/nastasia.css"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/showcase-assets/nastasia-hero-800.webp"
        imageSrcSet="/showcase-assets/nastasia-hero-800.webp 800w, /showcase-assets/nastasia-hero-1600.webp 1600w"
        imageSizes="(max-width: 1040px) 100vw, 50vw"
        fetchPriority="high"
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/nastasia" />
      <meta property="og:title" content="Nastasia Village" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Nastasia Village" />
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
      <script
        dangerouslySetInnerHTML={{
          __html: `document.querySelectorAll('script[src*="shopify-perf-kit"]').forEach(function (node) {
          node.remove();
        });`,
        }}
      />
      <NastasiaHeaderGroupHeader />
      <main id="MainContent" role="main">
        <NastasiaHero />
        <NastasiaAbout />
        <NastasiaRooms />
        <NastasiaServices />
        <NastasiaWine />
        <NastasiaNews />
        <NastasiaContact />
      </main>
      <NastasiaFooterGroupFooter />
    </>
  );
}

function NastasiaHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-nastasia-header-group__header"
      className="shopify-section relative"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <svg
        style={{ display: 'none' } as CSSProperties}
        xmlns="http://www.w3.org/2000/svg"
      >
        <symbol viewBox="0 0 221.016 67.579" id="arrow-right">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeMiterlimit="10"
            d="M0 65.079h214.981L151.67 1.768"
          />
        </symbol>
        <symbol viewBox="0 0 221.02 67.58" id="arrow-left">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeMiterlimit="10"
            d="M221.017 65.079H6.035L69.347 1.768"
          />
        </symbol>
        <symbol viewBox="0 0 91.51 91.51" id="close">
          <path d="M91.509 4.009L87.5 0 45.754 41.746 4.009 0 0 4.009l41.746 41.745L0 87.5l4.009 4.009 41.745-41.746L87.5 91.509l4.009-4.009-41.746-41.746z" />
        </symbol>
      </svg>
      <link
        rel="stylesheet"
        id="nv-fonts"
        media="all"
        data-href="/showcase-assets/nastasia-fonts.css"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.addEventListener('load', function () {
    var fonts = document.getElementById('nv-fonts');
    if (!fonts || fonts.getAttribute('href')) return;
    fonts.setAttribute('href', fonts.getAttribute('data-href'));
  });`,
        }}
      />
      <header className="header fixed" role="banner">
        <div className="header__inner relative">
          <a
            href="#"
            className="logo display--block abs-center"
            aria-label="Nastasia Village"
          >
            <svg
              className="logo-main block-100 over"
              xmlns="http://www.w3.org/2000/svg"
              width="787.215"
              viewBox="0 0 787.215 112.014"
              preserveAspectRatio="xMinYMin meet"
            >
              <g className="logo__descr">
                <path d="M280.61 108.395V91.984h4.72c.936 0 1.745.093 2.431.277.685.187 1.249.46 1.698.817.448.36.784.8 1.004 1.318.218.518.33 1.105.33 1.763 0 .434-.075.851-.227 1.251a3.695 3.695 0 0 1-.656 1.113 4.24 4.24 0 0 1-1.048.889 5.017 5.017 0 0 1-1.421.573c1.292.194 2.286.623 2.98 1.287.696.666 1.044 1.543 1.044 2.634 0 .696-.124 1.322-.371 1.881a3.786 3.786 0 0 1-1.079 1.412c-.471.389-1.052.685-1.738.887-.69.207-1.47.309-2.344.309h-5.323zm1.184-8.733h3.561c.757 0 1.405-.097 1.941-.289.539-.192.979-.447 1.324-.768.342-.315.597-.676.759-1.077.162-.4.243-.815.243-1.24 0-1.107-.35-1.943-1.048-2.513-.701-.566-1.782-.852-3.243-.852h-3.536v6.739zm0 .87v6.911h4.117c1.445 0 2.535-.31 3.269-.931.735-.624 1.104-1.498 1.104-2.628 0-.519-.099-.983-.296-1.396a2.914 2.914 0 0 0-.852-1.057c-.373-.292-.828-.513-1.371-.668-.54-.154-1.155-.231-1.844-.231h-4.127zM312.435 100.184c0 1.268-.19 2.417-.569 3.449s-.911 1.915-1.599 2.646a7.093 7.093 0 0 1-2.472 1.694c-.959.396-2.022.596-3.188.596-1.154 0-2.208-.199-3.168-.596a7.104 7.104 0 0 1-2.47-1.694c-.688-.73-1.225-1.613-1.607-2.646-.382-1.032-.573-2.182-.573-3.449 0-1.259.19-2.407.573-3.439.383-1.032.919-1.913 1.607-2.646a7.136 7.136 0 0 1 2.47-1.696c.959-.402 2.014-.604 3.168-.604 1.166 0 2.229.199 3.188.596a7.047 7.047 0 0 1 2.472 1.7c.688.734 1.221 1.617 1.599 2.649s.569 2.181.569 3.44zm-1.228 0c0-1.146-.16-2.174-.476-3.085-.318-.913-.764-1.687-1.34-2.319a5.71 5.71 0 0 0-2.081-1.456c-.814-.338-1.714-.504-2.702-.504-.976 0-1.867.166-2.674.504a5.817 5.817 0 0 0-2.087 1.456c-.585.633-1.036 1.406-1.358 2.319-.32.911-.481 1.939-.481 3.085 0 1.152.162 2.182.481 3.091.322.909.773 1.681 1.358 2.313a5.775 5.775 0 0 0 2.087 1.449c.808.332 1.698.498 2.674.498.988 0 1.888-.166 2.702-.498a5.669 5.669 0 0 0 2.081-1.449c.577-.633 1.022-1.404 1.34-2.313.315-.909.476-1.939.476-3.091zM324.684 107.548c.787 0 1.494-.138 2.115-.411a4.505 4.505 0 0 0 1.585-1.144 5.023 5.023 0 0 0 .99-1.721 6.509 6.509 0 0 0 .342-2.142V91.984h1.184v10.147a7.35 7.35 0 0 1-.429 2.534 6.027 6.027 0 0 1-1.235 2.053 5.705 5.705 0 0 1-1.961 1.377c-.769.331-1.634.497-2.591.497-.96 0-1.824-.166-2.593-.497a5.668 5.668 0 0 1-1.959-1.377 6.012 6.012 0 0 1-1.235-2.053 7.28 7.28 0 0 1-.429-2.534V91.984h1.194v10.138c0 .765.113 1.479.342 2.14.229.659.557 1.234.986 1.72.429.49.955.871 1.577 1.15.623.279 1.328.416 2.117.416zM348.667 91.984v1.01h-5.763v15.401h-1.184V92.994h-5.798v-1.01h12.745zM355.453 108.395h-1.194V91.984h1.194v16.411zM377.722 100.184c0 .826-.083 1.607-.249 2.336a8.827 8.827 0 0 1-.715 2.021 7.36 7.36 0 0 1-1.129 1.651 7.139 7.139 0 0 1-1.502 1.251l4.267 4.571h-.996c-.156 0-.296-.021-.419-.065a.724.724 0 0 1-.324-.225l-3.502-3.781a8.403 8.403 0 0 1-3.259.626c-1.154 0-2.208-.199-3.168-.596a7.1 7.1 0 0 1-2.469-1.694c-.688-.73-1.225-1.613-1.607-2.646s-.573-2.182-.573-3.449c0-1.259.19-2.407.573-3.439s.919-1.913 1.607-2.646a7.141 7.141 0 0 1 2.469-1.696c.959-.402 2.014-.604 3.168-.604 1.166 0 2.229.199 3.188.596a7.047 7.047 0 0 1 2.472 1.7c.688.734 1.22 1.617 1.599 2.649.378 1.033.569 2.181.569 3.44zm-1.229 0c0-1.146-.16-2.174-.476-3.085-.318-.913-.763-1.687-1.34-2.319a5.718 5.718 0 0 0-2.081-1.456c-.814-.338-1.715-.504-2.703-.504-.976 0-1.866.166-2.674.504a5.817 5.817 0 0 0-2.087 1.456c-.585.633-1.037 1.406-1.358 2.319-.32.911-.482 1.939-.482 3.085 0 1.152.162 2.182.482 3.091.322.909.773 1.681 1.358 2.313a5.775 5.775 0 0 0 2.087 1.449c.808.332 1.698.498 2.674.498.988 0 1.889-.166 2.703-.498a5.669 5.669 0 0 0 2.081-1.449c.577-.633 1.022-1.404 1.34-2.313.316-.909.476-1.939.476-3.091zM389.97 107.548c.788 0 1.494-.138 2.116-.411a4.506 4.506 0 0 0 1.583-1.144 4.995 4.995 0 0 0 .992-1.721 6.561 6.561 0 0 0 .342-2.142V91.984h1.185v10.147c0 .907-.146 1.751-.43 2.534-.287.786-.7 1.47-1.236 2.053a5.678 5.678 0 0 1-1.959 1.377c-.771.331-1.635.497-2.592.497-.959 0-1.824-.166-2.593-.497a5.672 5.672 0 0 1-1.96-1.377 6.01 6.01 0 0 1-1.234-2.053 7.28 7.28 0 0 1-.429-2.534V91.984h1.194v10.138c0 .765.113 1.479.342 2.14a5.11 5.11 0 0 0 .985 1.72c.429.49.956.871 1.577 1.15.624.279 1.328.416 2.117.416zM413.072 91.984v.985h-8.641v6.636h7.189v.962h-7.189v6.844h8.641v.984h-9.836V91.984h9.836zM438.726 108.395h-1.194v-7.863h-10.275v7.863h-1.194V91.984h1.194v7.653h10.275v-7.653h1.194v16.411zM460.555 100.184c0 1.268-.19 2.417-.566 3.449-.381 1.032-.915 1.915-1.604 2.646a7.085 7.085 0 0 1-2.47 1.694c-.959.396-2.024.596-3.19.596-1.149 0-2.206-.199-3.166-.596a7.09 7.09 0 0 1-2.469-1.694c-.688-.73-1.223-1.613-1.607-2.646-.381-1.032-.575-2.182-.575-3.449 0-1.259.194-2.407.575-3.439.385-1.032.919-1.913 1.607-2.646a7.122 7.122 0 0 1 2.469-1.696c.96-.402 2.017-.604 3.166-.604 1.166 0 2.231.199 3.19.596a7.03 7.03 0 0 1 2.47 1.7c.688.734 1.223 1.617 1.604 2.649.376 1.033.566 2.181.566 3.44zm-1.23 0c0-1.146-.158-2.174-.474-3.085-.32-.913-.766-1.687-1.34-2.319a5.71 5.71 0 0 0-2.081-1.456c-.814-.338-1.713-.504-2.705-.504-.976 0-1.866.166-2.672.504a5.807 5.807 0 0 0-2.089 1.456c-.583.633-1.036 1.406-1.356 2.319-.319.911-.481 1.939-.481 3.085 0 1.152.162 2.182.481 3.091.32.909.773 1.681 1.356 2.313a5.765 5.765 0 0 0 2.089 1.449c.806.332 1.696.498 2.672.498.992 0 1.891-.166 2.705-.498a5.669 5.669 0 0 0 2.081-1.449c.574-.633 1.02-1.404 1.34-2.313.316-.909.474-1.939.474-3.091zM476.061 91.984v1.01h-5.765v15.401h-1.183V92.994h-5.802v-1.01h12.75zM491.057 91.984v.985h-8.64v6.636h7.189v.962h-7.189v6.844h8.64v.984h-9.834V91.984h9.834zM498.433 107.386h7.781v1.009h-8.963V91.984h1.182v15.402z" />
              </g>
              <g stroke="#000000" strokeMiterlimit="10">
                <path
                  strokeWidth="1.141"
                  d="M324.968 1.159h6.907v58.64h-6.907z"
                />
                <path
                  strokeWidth=".975"
                  d="M42.904 57.157v.44c0 .153.012.3.044.44L1.406 1.494a.648.648 0 0 0-.582-.335H.487v58.68h.838V11.055l35.959 48.771 6.457.013V1.159h-.838v55.998zM84.105 1.159l-24.477 58.68h.668c.308 0 .502-.14.587-.419l6.919-16.604 34.595 17.016 6.271.007h.753L84.944 1.159h-.839zM69.057 39.805l.336-.84 12.162-29.19 20.332 48.682-33.696-16.572.866-2.08zM165.501 2.08h18.818v57.759h7.635V2.08h18.814v-.921h-45.267zM236.937 1.159l-24.477 58.68h.672c.308 0 .502-.14.587-.419l6.919-16.604 34.594 17.016 7.024.007-24.481-58.68h-.838zm-15.044 38.646l.332-.84 12.166-29.188 20.328 48.681-33.691-16.572.865-2.081zM369.826 1.159h-.838l-24.481 58.68h.672c.308 0 .502-.14.587-.419l6.919-16.604 34.594 17.016 7.024.007-24.477-58.68zm-15.887 38.646l.336-.84 12.162-29.188 20.328 48.681-33.692-16.572.866-2.081zM154.938 35.08a14.385 14.385 0 0 0-3.417-2.49c-1.299-.69-2.688-1.309-4.17-1.857s-2.988-1.056-4.526-1.521a68.573 68.573 0 0 1-4.526-1.54 32.67 32.67 0 0 1-4.174-1.922 14.037 14.037 0 0 1-3.413-2.616c-.98-1.026-1.753-2.251-2.328-3.673-.571-1.421-.858-3.104-.858-5.044 0-1.885.348-3.693 1.049-5.424a13.404 13.404 0 0 1 3.057-4.581c1.186-1.167 2.627-2.113 4.299-2.864a20.087 20.087 0 0 1 2.956-.222c1.566 0 2.947.133 4.149.397 1.203.267 2.263.603 3.187 1.007.923.405 1.708.847 2.368 1.321a20.03 20.03 0 0 1 1.656 1.32c.446.405.81.741 1.089 1.006.279.266.518.398.712.398s.336-.084.421-.251l.166-.252c-1.927-2.011-3.988-3.479-6.182-4.401-2.194-.922-4.716-1.384-7.566-1.384-1.939 0-3.708.232-5.316.688a15.012 15.012 0 0 0-3.097.851c-1.858.747-3.413 1.739-4.672 2.977a12.532 12.532 0 0 0-2.87 4.307 13.574 13.574 0 0 0-.988 5.107c0 2.279.441 4.179 1.324 5.699a12.38 12.38 0 0 0 3.457 3.841c.102.076.215.144.32.217a14.375 14.375 0 0 0 2.599 1.819c1.3.713 2.692 1.349 4.174 1.908a67.352 67.352 0 0 0 4.526 1.53 78.17 78.17 0 0 1 4.526 1.509 34.321 34.321 0 0 1 4.17 1.843c.183.095.349.2.522.3.065.047.138.091.203.141a12.695 12.695 0 0 1 3.458 4.011c.882 1.589 1.319 3.58 1.319 5.974 0 2.419-.404 4.678-1.214 6.775a15.871 15.871 0 0 1-3.522 5.486c-1.041 1.061-2.259 1.956-3.62 2.71-.142.062-.271.133-.413.191-2.114.867-4.522 1.3-7.231 1.3-1.846 0-3.49-.175-4.927-.524-1.441-.349-2.716-.796-3.834-1.341-1.117-.545-2.068-1.125-2.85-1.74a24.45 24.45 0 0 1-2.013-1.739c-.562-.545-1-.992-1.324-1.341-.32-.35-.562-.524-.729-.524-.142 0-.239.02-.295.062a1.972 1.972 0 0 0-.211.189l-.166.166a27.338 27.338 0 0 0 3.142 3.208 17.778 17.778 0 0 0 3.587 2.388c1.295.657 2.729 1.16 4.295 1.51 1.562.349 3.336.523 5.324.523 2.332 0 4.449-.317 6.369-.917 1.955-.158 3.736-.566 5.344-1.23 2.109-.872 3.895-2.048 5.364-3.525a15.012 15.012 0 0 0 3.352-5.172c.77-1.968 1.154-4.066 1.154-6.289 0-1.857-.287-3.461-.858-4.812-.575-1.351-1.352-2.511-2.328-3.483zM306.551 35.255a14.419 14.419 0 0 0-3.417-2.473 34.511 34.511 0 0 0-4.17-1.843 77.044 77.044 0 0 0-4.53-1.509 69.51 69.51 0 0 1-4.526-1.53 32.322 32.322 0 0 1-4.17-1.908 14.031 14.031 0 0 1-3.417-2.598c-.976-1.02-1.753-2.235-2.324-3.647-.575-1.41-.858-3.081-.858-5.008 0-1.873.348-3.668 1.044-5.387a13.351 13.351 0 0 1 3.061-4.547c1.34-1.312 2.996-2.361 4.968-3.145.133-.053.275-.099.417-.147a20.348 20.348 0 0 1 2.684-.188c1.567 0 2.947.133 4.149.397 1.203.267 2.264.603 3.187 1.007.919.405 1.708.847 2.368 1.321a20.03 20.03 0 0 1 1.656 1.32c.445.405.81.741 1.089 1.006.279.266.518.398.712.398s.336-.084.417-.251l.17-.252c-1.927-2.011-3.992-3.479-6.183-4.401-2.194-.922-4.716-1.384-7.566-1.384-2.542 0-4.802.392-6.769 1.173-.097.039-.182.086-.28.125-.757.172-1.494.377-2.178.651-1.858.74-3.417 1.726-4.676 2.954a12.5 12.5 0 0 0-2.87 4.275 13.398 13.398 0 0 0-.984 5.073c0 2.263.441 4.149 1.32 5.658a12.321 12.321 0 0 0 3.458 3.814c1.425 1.034 3.061 1.893 4.907 2.577.696.259 1.417.494 2.122.746.295.119.579.251.878.365a68.914 68.914 0 0 0 4.526 1.53c.199.059.389.124.583.183 1.049.37 2.089.746 3.122 1.137 1.846.7 3.478 1.586 4.907 2.662a12.628 12.628 0 0 1 3.454 3.981c.882 1.579 1.324 3.556 1.324 5.93 0 2.404-.405 4.646-1.219 6.728a15.79 15.79 0 0 1-3.518 5.449c-1.494 1.505-3.32 2.694-5.469 3.58-1.53.382-3.187.591-4.984.591-1.842 0-3.486-.175-4.923-.524-1.441-.349-2.72-.796-3.833-1.341-1.122-.545-2.069-1.125-2.854-1.74a25.284 25.284 0 0 1-2.012-1.739 37.717 37.717 0 0 1-1.319-1.341c-.32-.35-.567-.524-.733-.524-.142 0-.239.02-.292.062a2.074 2.074 0 0 0-.211.189l-.166.166a27.26 27.26 0 0 0 3.142 3.208 17.722 17.722 0 0 0 3.583 2.388c1.3.657 2.733 1.16 4.296 1.51 1.566.349 3.34.523 5.324.523 2.53 0 4.801-.374 6.846-1.077 1.453-.21 2.81-.551 4.052-1.061 2.109-.865 3.899-2.033 5.364-3.5a14.839 14.839 0 0 0 3.356-5.134c.765-1.957 1.15-4.038 1.15-6.246 0-1.844-.288-3.436-.858-4.777a10.77 10.77 0 0 0-2.327-3.455z"
                />
                <g strokeWidth=".975">
                  <path d="M493.644 1.153h7.076v60.125h-7.076zM640.544 1.153h-.858l-25.097 60.168h.685c.315 0 .518-.146.603-.433l7.094-17.024 35.473 17.447 7.198.009-25.098-60.167zm-16.287 39.626l.344-.864 12.47-29.927 20.846 49.913-34.546-16.99.886-2.132zM552.72 60.395h-24.247V1.228H521.032V61.34h38.096v-.945zM600.804 60.395h-24.246V1.228h-7.441V61.34h38.096v-.945zM780.275 60.395H752.51V31.283h28.939v-.943H752.51V2.171h34.093v-.943h-41.538V61.34h41.538l.081-.945zM730.34 35.49h-16.748v.429c0 .087.052.181.166.28a.593.593 0 0 0 .417.149h15.185v18.681a62.1 62.1 0 0 1-5.178 2.595 41.173 41.173 0 0 1-5.296 1.933l-5.753 1.203c-1.591.214-3.3.341-5.121.387-4.102-.106-7.813-.789-11.121-2.061-3.607-1.39-6.66-3.37-9.166-5.95-2.506-2.573-4.417-5.705-5.732-9.399-1.316-3.694-1.977-7.841-1.977-12.453 0-4.664.673-8.844 2.021-12.539 1.345-3.691 3.259-6.826 5.753-9.403 2.49-2.576 5.494-4.542 9.017-5.901 3.194-1.236 6.732-1.9 10.603-2.018.203-.007.405-.007.604-.012.202-.003.4-.009.599-.009 2.32 0 4.389.163 6.207.489 1.817.332 3.429.731 4.83 1.206 1.404.471 2.603.994 3.606 1.568a30.17 30.17 0 0 1 2.49 1.563c.66.475 1.166.876 1.522 1.206.287.263.502.417.651.469.041.012.073.024.102.024.202 0 .344-.085.429-.257l.175-.257a31.098 31.098 0 0 0-4.146-3.069 23.19 23.19 0 0 0-4.53-2.151c-1.603-.558-3.336-.969-5.194-1.244-1.862-.268-3.906-.408-6.142-.408-.202 0-.396.006-.599.012-.162.006-.328.006-.49.012a67.462 67.462 0 0 0-1.57-.024c-5.13 0-9.749.716-13.858 2.148-4.113 1.432-7.619 3.477-10.522 6.141-2.902 2.661-5.129 5.889-6.676 9.681-1.547 3.793-2.319 8.052-2.319 12.773 0 4.751.781 9.025 2.344 12.818 1.562 3.792 3.806 7.02 6.725 9.681 2.919 2.661 6.474 4.703 10.664 6.119 4.194 1.417 8.931 2.124 14.222 2.124.475 0 .939-.009 1.405-.021h.077c.368.012.74.021 1.117.021 2.174 0 4.23-.157 6.162-.471a35.868 35.868 0 0 0 5.494-1.33 33.912 33.912 0 0 0 4.959-2.084 46.664 46.664 0 0 0 3.931-2.308c.247-.142.503-.271.745-.417V35.49h-.084zM478.956 1.175c-.315 0-.514.142-.603.429l-21.194 50.901-21.372-51.321-8.077-.009 25.097 60.165h1.737l25.101-60.165h-.689z" />
                </g>
              </g>
            </svg>
            <svg
              className="logo-mobile hidden"
              xmlns="http://www.w3.org/2000/svg"
              width="395.61"
              viewBox="0.945 0 395.61 143.781"
              preserveAspectRatio="xMinYMin meet"
            >
              <path
                className="path"
                d="M65.488 83.278h8.055v59.858h-8.055zM209.836 83.362h-1.486l-24.916 59.73h1.404c.525 0 .909-.281 1.037-.723l6.728-16.143 34.174 16.809 7.978.057-24.792-59.43-.127-.3zm-16.469 41.03l12.754-30.646 19.406 46.462-32.16-15.816zM100.561 83.436h-8.245v59.676h38.181v-1.902h-29.936zM147.519 83.436h-8.248v59.676h38.184v-1.902h-29.936zM319.336 141.21v-27.451h28.258v-1.897h-28.258V85.333h33.288v-1.897h-41.532v59.676h41.492l.173-1.902zM280.359 116.892v.907c0 .162.057.407.32.636.197.181.445.271.73.271h14.346v17.469a61.405 61.405 0 0 1-4.766 2.377 40.144 40.144 0 0 1-5.074 1.853l-5.585 1.17a46.534 46.534 0 0 1-4.922.373c-3.947-.103-7.546-.769-10.699-1.979-3.438-1.324-6.39-3.241-8.777-5.696-2.387-2.453-4.231-5.482-5.487-9.002-1.26-3.535-1.898-7.572-1.898-11.997 0-4.479.654-8.543 1.942-12.076 1.284-3.526 3.137-6.558 5.508-9.011 2.37-2.451 5.275-4.351 8.633-5.647 3.028-1.171 6.458-1.823 10.193-1.938l1.159-.02c2.227 0 4.236.158 5.97.47 1.765.322 3.329.712 4.649 1.158 1.332.446 2.486.949 3.438 1.492.987.566 1.77 1.057 2.387 1.501.627.45 1.111.833 1.445 1.142.34.311.589.481.83.564l.232.044c.377 0 .689-.19.826-.468l.405-.606-.321-.283a30.937 30.937 0 0 0-4.111-3.045 23.239 23.239 0 0 0-4.521-2.145c-1.568-.547-3.305-.963-5.162-1.239-2.03-.291-4.232-.474-6.668-.39l-.453.012a64.983 64.983 0 0 0-1.545-.024c-5.042 0-9.647.715-13.691 2.125-4.063 1.414-7.578 3.465-10.445 6.097-2.873 2.636-5.107 5.876-6.64 9.628-1.528 3.743-2.303 8.004-2.303 12.659 0 4.684.782 8.96 2.327 12.704 1.548 3.756 3.799 6.995 6.687 9.628 2.893 2.636 6.455 4.68 10.587 6.076 4.124 1.394 8.85 2.102 14.045 2.102.469 0 .926-.012 1.432-.023.365.012.73.023 1.104.023 2.146 0 4.195-.158 6.098-.469 1.901-.31 3.73-.751 5.443-1.316a34.167 34.167 0 0 0 4.91-2.063 45.046 45.046 0 0 0 3.859-2.265l.312-.173c.141-.076.281-.156.422-.236l.236-.143v-19.735l-.08-.489h-17.327zM50.681 84.103l-20.249 48.623-20.416-49.033-.125-.301-8.945-.01 24.914 59.729h2.348l24.916-59.729h-1.405c-.526 0-.908.28-1.038.721z"
              />
              <path
                className="path"
                d="M325.814.589h8.063v59.869h-8.063zM43.422 56.567L2.766 1.228C2.53.865 2.186.672 1.77.672H.945v59.741h1.816V12.562l35.127 47.641.146.197 7.207.014V.672h-1.82v55.895zM84.851.672L59.93 60.413h1.402c.521 0 .906-.278 1.039-.72L69.1 43.546l34.177 16.811 7.984.057L86.336.672h-1.485zM69.863 41.709L82.62 11.056l19.405 46.476-32.162-15.823zM166.201 2.573h18.841v57.84h8.628V2.573h18.842V.672h-46.311zM239.393.672h-1.49l-24.918 59.741h1.4c.527 0 .912-.28 1.039-.72l6.731-16.147 34.183 16.811 7.979.057L239.522.974l-.129-.302zm-3.715 10.387l19.408 46.473-32.164-15.824 12.756-30.649zM371.76.973l-.128-.301h-1.489l-24.639 59.064-.281.677h1.408c.521 0 .906-.28 1.035-.72l6.728-16.147 34.179 16.811 7.983.057L371.76.973zm-3.843 10.086l19.408 46.473-32.165-15.823 12.757-30.65zM156.455 34.784a15.065 15.065 0 0 0-3.536-2.577 35.196 35.196 0 0 0-4.235-1.887 81.186 81.186 0 0 0-4.564-1.533 67.668 67.668 0 0 1-4.498-1.531 32.047 32.047 0 0 1-4.119-1.894 13.545 13.545 0 0 1-3.3-2.532c-.935-.98-1.687-2.164-2.23-3.52-.55-1.369-.827-3.007-.827-4.871 0-1.818.342-3.585 1.016-5.251a13.029 13.029 0 0 1 2.953-4.422c1.093-1.08 2.473-2.003 4.101-2.744 2.513-.363 4.97-.236 6.87.18 1.182.263 2.225.593 3.101.979.89.393 1.657.821 2.282 1.275.635.454 1.178.888 1.618 1.292.442.396.802.725 1.081.993.809.768 1.627.582 1.872.066l.393-.58-.272-.285c-1.969-2.054-4.108-3.573-6.357-4.515C145.554.481 142.941 0 140.035 0c-1.962 0-3.799.238-5.407.694-1.144.196-2.22.493-3.198.884-1.908.765-3.537 1.802-4.844 3.085a13.085 13.085 0 0 0-2.981 4.476 14.027 14.027 0 0 0-1.022 5.301c0 2.364.468 4.367 1.387 5.953a13.014 13.014 0 0 0 3.592 3.989c.066.051.139.098.211.146l.079.046a14.631 14.631 0 0 0 2.694 1.885 32.282 32.282 0 0 0 4.24 1.937 65.515 65.515 0 0 0 4.563 1.545c1.501.449 3.017.954 4.505 1.5a35.113 35.113 0 0 1 4.117 1.819c.112.06.225.126.336.192l.325.208a12.291 12.291 0 0 1 3.331 3.866c.836 1.51 1.26 3.442 1.26 5.745 0 2.346-.396 4.569-1.182 6.608-.794 2.042-1.944 3.835-3.42 5.332-.981.997-2.164 1.881-3.47 2.606-.073.03-.144.063-.214.098a2.316 2.316 0 0 1-.198.091c-2.036.84-4.411 1.266-7.058 1.266-1.79 0-3.41-.172-4.815-.511-1.397-.338-2.657-.778-3.743-1.31-1.064-.516-1.994-1.082-2.765-1.684a24.174 24.174 0 0 1-1.974-1.708c-.554-.538-.989-.98-1.309-1.326-.44-.479-.768-.682-1.09-.682-.164 0-.404.018-.58.158a1.823 1.823 0 0 0-.262.234l-.498.483.292.348a28.286 28.286 0 0 0 3.206 3.264c1.1.95 2.34 1.777 3.688 2.461 1.329.673 2.815 1.194 4.413 1.548 1.564.357 3.394.539 5.437.539 6.824 0 9.742-1.252 11.483-1.999l.438-.186c2.158-.894 4.019-2.119 5.529-3.642a15.616 15.616 0 0 0 3.47-5.344c.787-2.024 1.187-4.204 1.187-6.477 0-1.915-.303-3.601-.898-5.011-.601-1.409-1.419-2.635-2.435-3.643zM308.284 34.784a14.964 14.964 0 0 0-3.534-2.577 34.866 34.866 0 0 0-4.236-1.887 80.053 80.053 0 0 0-4.565-1.533 68.484 68.484 0 0 1-4.497-1.531 32.156 32.156 0 0 1-4.115-1.894 13.491 13.491 0 0 1-3.302-2.532c-.935-.977-1.685-2.161-2.23-3.521-.55-1.363-.827-3.001-.827-4.87 0-1.811.342-3.578 1.012-5.25a13.16 13.16 0 0 1 2.957-4.423c1.095-1.081 2.475-2.003 4.104-2.744 2.499-.36 4.966-.237 6.867.18 1.18.263 2.223.592 3.102.979.887.392 1.656.82 2.282 1.275.626.447 1.167.88 1.616 1.292.445.396.803.725 1.084.993.818.77 1.625.58 1.873.064l.389-.58-.272-.284c-1.97-2.054-4.107-3.573-6.358-4.515C297.385.481 294.773 0 291.869 0c-1.967 0-3.804.238-5.408.694a15.752 15.752 0 0 0-3.197.884c-1.909.763-3.538 1.801-4.846 3.084a13.073 13.073 0 0 0-2.984 4.477 14.082 14.082 0 0 0-1.016 5.301c0 2.367.466 4.37 1.385 5.952a12.964 12.964 0 0 0 3.594 3.994c.064.048.133.092.201.136l.084.053a14.72 14.72 0 0 0 2.695 1.884 32.331 32.331 0 0 0 4.24 1.937 65.739 65.739 0 0 0 4.562 1.545c1.492.446 3.009.951 4.509 1.5a35.079 35.079 0 0 1 4.116 1.82c.112.058.216.12.321.184l.34.215a12.38 12.38 0 0 1 3.33 3.866c.834 1.507 1.26 3.44 1.26 5.745 0 2.344-.396 4.567-1.184 6.608-.79 2.04-1.941 3.833-3.418 5.331a15.301 15.301 0 0 1-3.47 2.608 2.638 2.638 0 0 0-.208.096c-.064.03-.129.062-.205.092-2.038.84-4.413 1.266-7.057 1.266-1.789 0-3.41-.172-4.814-.511-1.399-.337-2.659-.778-3.746-1.31-1.059-.515-1.99-1.082-2.764-1.685a23.596 23.596 0 0 1-1.975-1.706 33.438 33.438 0 0 1-1.303-1.329c-.445-.477-.775-.68-1.096-.68-.16 0-.393.017-.59.165-.072.053-.16.13-.248.228l-.502.484.293.347a28.456 28.456 0 0 0 3.205 3.264c1.1.947 2.339 1.775 3.687 2.461 1.332.673 2.82 1.194 4.413 1.548 1.564.357 3.397.539 5.439.539 6.828 0 9.74-1.252 11.485-2l.433-.185c2.163-.895 4.024-2.119 5.533-3.642a15.529 15.529 0 0 0 3.469-5.344c.787-2.023 1.184-4.203 1.184-6.477 0-1.919-.301-3.605-.895-5.01-.6-1.41-1.418-2.636-2.437-3.645z"
              />
            </svg>
          </a>
          <nav
            className="header__menu abs-tl responsive-hide"
            id="header__menu"
          >
            <ul className="menu-ul over">
              <li className="menu-item main-item">
                <a href="#" className="menu-a">
                  {'ACCOMMODATION'}
                </a>
              </li>
              <li className="menu-item main-item">
                <a href="#" className="menu-a">
                  {'FACILITIES & SERVICES'}
                </a>
              </li>
              <li className="menu-item main-item">
                <a href="#" className="menu-a">
                  {'CONTACT'}
                </a>
              </li>
            </ul>
          </nav>
          <div className="header__right a-right font title-xs lh-1">
            <span className="header__item display--inline tab-hide">
              <span className="weather-icon-holder relative display--inline">
                <img
                  src="/showcase-assets/nastasia-sunny.png"
                  title="Weather in Naxos: Clear"
                  alt="Clear"
                  className="weather-icon abs-rc"
                  width="51"
                  height="51"
                />
              </span>
              <span className="display--inline">
                {'16.9'}
                <sup>{'o'}</sup>
                {'C'}
              </span>
            </span>
            <a
              href="#"
              className="book-now relative display--inline header__item"
            >
              {'BOOK ONLINE'}
            </a>
            <span
              className="menu-burger display--inline relative clickable trans overflow"
              id="menu-burger-handler"
            >
              <span className="burger__line line--top abs-tl trans-slow delay-1" />
              <span className="burger__line line--mid abs-tl trans-slow" />
              <span className="burger__line line--bottom abs-tl trans-slow delay-1" />
            </span>
          </div>
        </div>
      </header>
      <nav className="burger-menu block-100 fixed" id="burger-menu">
        <div
          className="burger-menu__bg1 abs-tl z-1 to-tl fixed"
          id="burger-menu__bg1"
        />
        <div
          className="burger-menu__bg2 abs-tr z-1 to-tl fixed mobw-hide"
          id="burger-menu__bg2"
        />
        <div className="burger-menu__inner grid max-6cols-g over">
          <ul className="menu-ul over">
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'HOME'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'THE HOTEL'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'ACCOMMODATION'}
              </a>
              <ul className="submenu-list trans-slower">
                <li className="submenu-item">
                  <a href="#" className="submenu-a">
                    {'DELUXE ROOM'}
                  </a>
                </li>
                <li className="submenu-item">
                  <a href="#" className="submenu-a">
                    {'ELEGANT STUDIO ROOMS'}
                  </a>
                </li>
                <li className="submenu-item">
                  <a href="#" className="submenu-a">
                    {'EXCLUSIVE DOUBLE ROOMS'}
                  </a>
                </li>
              </ul>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'FACILITIES & SERVICES'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'GASTRONOMY'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'GALLERY'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'DISCOVER'}
              </a>
            </li>
            <li className="menu-item main-item">
              <a href="#" className="menu-a">
                {'CONTACT'}
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <aside
        style={
          {
            width: '160px',
            height: '81px',
            position: 'absolute',
            top: 'calc(100vh - 90px)',
            right: '0',
            zIndex: '400',
          } as CSSProperties
        }
      >
        <a href="#">
          <img
            className="block-100"
            src="/showcase-assets/nastasia-espa.jpg"
            alt="espa"
            width="181"
            height="91"
            loading="lazy"
            decoding="async"
          />
        </a>
      </aside>
    </div>
  );
}

function NastasiaHero() {
  return (
    <div
      id="shopify-section-nastasia__hero"
      className="shopify-section site-container"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="home-intro-section bg--grey relative">
        <div className="block-50 height-100 abs-tr z-10 overflow tablet-img-ratio">
          <div
            className="fill-dimensions z-1 cover-img onload--img-travel"
            id="onload--img-travel"
          >
            <img
              className=""
              src="/showcase-assets/nastasia-hero-1600.webp"
              srcSet="/showcase-assets/nastasia-hero-800.webp 800w, /showcase-assets/nastasia-hero-1600.webp 1600w"
              sizes="(max-width: 1040px) 100vw, 50vw"
              alt="White Cycladic rooms and courtyard at Nastasia Village in Naxos"
              width="1600"
              height="1080"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <div className="booknow-box box-sizing abs-center font-light title-xs a-center tablet-hide">
            <div className="fill-dimensions bg--white scale-y to-tl onload--scaleY" />
            <div className="onload--fadeup over">
              <a
                href="#"
                className="booking-link-round over m-auto js-magnet-link"
              >
                <span className="border-dark fill-dimensions box-sizing z-1 br-50 js-magnet-link-border" />
                <span className="booking-link-round__inner abs-center">
                  {'BOOK ONLINE'}
                </span>
              </a>
            </div>
            <div className="pt-gap over onload--fadeup">
              {'Book your room now and take benefit of our special prices'}
            </div>
          </div>
        </div>
        <div className="home-intro grid abs-center responsive-relative">
          <div className="block-50 max-5cols-g tablet-100">
            <header className="gutter">
              <h1 className="font-light title-big">
                <div className="home-intro__line">
                  {'WELCOME '}
                  <span className="spacer-header display--inline-top mobile-sm-hide" />
                  {'TO'}
                </div>
                <span className="spacer-header display--inline-top mobile-sm-hide" />
                {'NASTASIA VILLAGE '}
                <div className="home-intro__line">
                  {'BOUTIQUE '}
                  <span className="spacer-header-p display--inline-top mobile-sm-hide" />
                  {'HOTEL'}
                </div>
              </h1>
              <div className="pl-spacer-header pr-40">
                {
                  'Serenity, Privacy and Luxury during your stay in our Hotel just a stone’s throw away from Chora of Naxos island, Greece.'
                }
                <br />
                {
                  ' Enjoy your stay in one of our unique rooms and savour our homemade breakfast.'
                }
              </div>
            </header>
          </div>
        </div>
      </section>
    </div>
  );
}

function NastasiaAbout() {
  return (
    <div
      id="shopify-section-nastasia__about"
      className="shopify-section nastasia-about"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="grid pt-section pb-section relative">
        <div className="block-50 float-left tab-100">
          <div className="home-about-img float-right tab-widthfix">
            <div
              className="home-about-img__p overflow relative trans-slowest to-tl anim-offview anim--scale-fadeup"
              data-nv-reveal="scale"
            >
              <img
                className="block-image abs-tl"
                src="/showcase-assets/nastasia-about.webp"
                alt="Nastasia Village Hotel Naxos-Unique Cycladic architecture"
                width="800"
                height="726"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="clear" />
        </div>
        <div className="block-50 float-left pt-p tab-100">
          <div className="gutter pl-gap mobw-pl0">
            <h2 className="font-light title-35">
              {'UNIQUE CYCLADIC '}
              <span className="pl-spacer-h display--block">
                {'ARCHITECTURE'}
              </span>
            </h2>
            <div className="style-bolds style-headings pl-spacer-h">
              <div className="max-4cols ml-auto">
                <p>
                  {
                    'Nastasia Village is a Hotel in the Heart of Naxos. Consisting of 18 newly renovated minimalistic and elegant in ambience rooms sharing our private stone tiled garden. The Aegean Architecture blends past with present with a contemporary luxury depicting the uniqueness of this place and the spectacular beauty.'
                  }
                </p>
                <p>
                  {
                    'Our unique stone tiled herbal garden is the right place to let your senses light up with the smell of Lavender, Thyme, Spearmint and the flowers of Aegean while enjoying your breakfast or a selection of wines from our Cellar.'
                  }
                </p>
                <p>
                  {
                    'Our Hotel is wisely situated minutes away from Naxos bustling center and surrounded by some of the island’s best restaurants, most vibrant cafes and night venues, shops, banks, bus and taxi stations, all on your doorstep.'
                  }
                </p>
                <p>
                  {
                    'Kindly note that Nastasia is a pet friendly Hotel and we are always happy to offer hospitality to our four paws special guests.'
                  }
                </p>
                <a href="#" className="more-link pt-gap">
                  {'MORE ABOUT THE HOTEL'}
                  <svg className="icon icon--arrow-right abs-br">
                    <use xlinkHref="#arrow-right" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="clear" />
        <div className="trail-holder-br abs-br z-1 tablet-hide" id="js-trail">
          <img
            className="img-max over trail-img trans-slow"
            src="/showcase-assets/nastasia-detail.webp"
            alt="Nastasia Village Hotel Naxos"
            width="220"
            height="357"
            loading="lazy"
            decoding="async"
          />
          <img
            className="img-max abs-tl z-1 trail-img under-1 trans-slow delay-1"
            src="/showcase-assets/nastasia-detail.webp"
            alt="Nastasia Village Hotel Naxos"
            width="220"
            height="357"
            loading="lazy"
            decoding="async"
          />
          <img
            className="img-max abs-tl z-1 trail-img under-2 trans-slow delay-2"
            src="/showcase-assets/nastasia-detail.webp"
            alt="Nastasia Village Hotel Naxos"
            width="220"
            height="357"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
    </div>
  );
}

function NastasiaRooms() {
  return (
    <div
      id="shopify-section-nastasia__rooms"
      className="shopify-section nastasia-rooms"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="pt-section over">
        <header className="grid">
          <div className="max-6cols-g">
            <div className="gutter pb-sm">
              <h2 className="font-light title-35">
                {'PLEASANT AND RELAXING '}
                <span className="pl-spacer-h display--block">
                  {'ACCOMMODATION'}
                </span>
              </h2>
              <h3 className="pl-spacer-h font-thin title-25">
                {
                  '18 ROOMS DESIGNED TO SATISFY THE HIGHEST STANDARDS AND IN COMPLETE HARMONY WITH THE CYCLADIC COLOR PALETTE,'
                }
                <br />
                {
                  ' EACH OF OUR SPACIOUS ROOMS LEADS TO OFFERING YOU THE IDEAL ATMOSPHERE TO UNWIND AND ENJOY THE BEAUTY OF NAXOS ISLAND.'
                }
              </h3>
            </div>
          </div>
        </header>
        <div className="relative pt-sec">
          <div className="grey-bg-box abs-tc z-1" />
          <div className="grid over">
            <article className="block-50 ml-auto mobw-100">
              <header className="gutter">
                <a href="#" className="room-link display--block no-underline">
                  <h3 className="font-light title-25 mb-title2">
                    {'EXCLUSIVE DOUBLE ROOMS'}
                  </h3>
                  <span className="p-56 display--block relative overflow">
                    <span
                      className="fill-dimensions trans-slowest to-tl anim-offview anim--scale-fadeup"
                      data-nv-reveal="scale"
                    >
                      <span
                        style={
                          {
                            backgroundImage:
                              'url(/showcase-assets/nastasia-room-exclusive.webp)',
                          } as CSSProperties
                        }
                        className="fill-dimensions cover-img hover-zoom trans-slower"
                      />
                    </span>
                  </span>
                </a>
              </header>
              <div className="room-list-text gutter relative">
                <a
                  href="#"
                  className="booking-link-round-sm abs-tl js-magnet-link tablet-hide"
                >
                  <span className="border-dark fill-dimensions box-sizing z-1 br-50 js-magnet-link-border" />
                  <span className="book-link-round-sm__inner abs-center">
                    {'BOOK NOW'}
                  </span>
                </a>
                <div className="max-3cols-g ml-auto tablet-nomaxw">
                  <p>
                    {
                      "Nastasia Village's spacious Exclusive Double rooms are located on the ground floor of the hotel and offer views of our blossomed garden."
                    }
                  </p>
                  <a href="#" className="more-link">
                    {'SEE MORE'}
                    <svg className="icon icon--arrow-right abs-br">
                      <use xlinkHref="#arrow-right" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="block-50  mobw-100">
              <header className="gutter">
                <a href="#" className="room-link display--block no-underline">
                  <h3 className="font-light title-25 mb-title2">
                    {'ELEGANT STUDIO ROOMS'}
                  </h3>
                  <span className="p-56 display--block relative overflow">
                    <span
                      className="fill-dimensions trans-slowest to-tl anim-offview anim--scale-fadeup"
                      data-nv-reveal="scale"
                    >
                      <span
                        style={
                          {
                            backgroundImage:
                              'url(/showcase-assets/nastasia-room-studio.webp)',
                          } as CSSProperties
                        }
                        className="fill-dimensions cover-img hover-zoom trans-slower"
                      />
                    </span>
                  </span>
                </a>
              </header>
              <div className="room-list-text gutter relative">
                <a
                  href="#"
                  className="booking-link-round-sm abs-tl js-magnet-link tablet-hide"
                >
                  <span className="border-dark fill-dimensions box-sizing z-1 br-50 js-magnet-link-border" />
                  <span className="book-link-round-sm__inner abs-center">
                    {'BOOK NOW'}
                  </span>
                </a>
                <div className="max-3cols-g ml-auto tablet-nomaxw">
                  <p>
                    {
                      'Elegant Studio on the ground floor with a kitchenette and views of the garden'
                    }
                  </p>
                  <a href="#" className="more-link">
                    {'SEE MORE'}
                    <svg className="icon icon--arrow-right abs-br">
                      <use xlinkHref="#arrow-right" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="block-50 ml-auto mobw-100">
              <header className="gutter">
                <a href="#" className="room-link display--block no-underline">
                  <h3 className="font-light title-25 mb-title2">
                    {'DELUXE ROOM'}
                  </h3>
                  <span className="p-56 display--block relative overflow">
                    <span
                      className="fill-dimensions trans-slowest to-tl anim-offview anim--scale-fadeup"
                      data-nv-reveal="scale"
                    >
                      <span
                        style={
                          {
                            backgroundImage:
                              'url(/showcase-assets/nastasia-room-deluxe.webp)',
                          } as CSSProperties
                        }
                        className="fill-dimensions cover-img hover-zoom trans-slower"
                      />
                    </span>
                  </span>
                </a>
              </header>
              <div className="room-list-text gutter relative">
                <a
                  href="#"
                  className="booking-link-round-sm abs-tl js-magnet-link tablet-hide"
                >
                  <span className="border-dark fill-dimensions box-sizing z-1 br-50 js-magnet-link-border" />
                  <span className="book-link-round-sm__inner abs-center">
                    {'BOOK NOW'}
                  </span>
                </a>
                <div className="max-3cols-g ml-auto tablet-nomaxw">
                  <p>
                    {
                      "Nastasia Village's spacious Deluxe rooms are located on the first floor of the hotel, offering unobstructed city & sea views."
                    }
                  </p>
                  <a href="#" className="more-link">
                    {'SEE MORE'}
                    <svg className="icon icon--arrow-right abs-br">
                      <use xlinkHref="#arrow-right" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <div className="pt-sec pb-gap a-right">
              <a href="#" className="more-link big">
                {'SEE ALL '}
                <span className="pl-spacer-h display--block">{'ROOMS'}</span>
                <svg className="icon icon--arrow-right big abs-br">
                  <use xlinkHref="#arrow-right" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function NastasiaServices() {
  return (
    <div
      id="shopify-section-nastasia__services"
      className="shopify-section nastasia-services"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="grid pt-section pb-g" id="highlights-section">
        <header className="max-6cols-g">
          <h2 className="font-light title-35 gutter">
            {'UNIQUE FACILITIES & '}
            <span className="pl-spacer-h display--block">{'SERVICES'}</span>
          </h2>
        </header>
        <div className="pl-spacer-h font-thin title-25">
          <div className="max-5cols-g m-auto">
            <div className="gutter">
              {
                'IN NASTASIA VILLAGE HOTEL, WE ARE PLEASED TO OFFER TAILOR MADE SERVICES AND FEATURES, ALL WRAPPED UP TO COVER YOUR NEEDS.'
              }
              <br />
              {
                ' OUR EXCELLENT TRAINED STAFF WILL ALWAYS BE AT YOUR DISPOSAL FOR YOUR CONVENIENCE AND BY YOUR SIDE TO MAKE YOUR VACATIONS IN NAXOS AN UNFORGETTABLE EXPERIENCE.'
              }
            </div>
          </div>
        </div>
        <div className="gutter">
          <article
            className="highlight-block img--0 block-33 float-left relative tablet-50 mobile-sm-100"
            style={{ maxWidth: '401px', left: '0px' } as CSSProperties}
          >
            <div
              className="relative"
              data-nv-anchor="#highlights-section"
              data-nv-y="80"
            >
              <div
                className="relative"
                style={{ paddingTop: '112.71820448878%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-breakfast.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos-Traditional Greek breakfast"
                  width="568"
                  height="405"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <header className="pt-gap pr-40">
                <h4 className="font-thin title-25">
                  {'TRADITIONAL'}
                  <br />
                  {' GREEK BREAKFAST'}
                </h4>
              </header>
            </div>
          </article>
          <article
            className="highlight-block img--1 block-33 float-left relative tablet-50 mobile-sm-100"
            style={{ maxWidth: '438px', left: '-34px' } as CSSProperties}
          >
            <div
              className="relative"
              data-nv-anchor="#highlights-section"
              data-nv-y="-80"
            >
              <div
                className="relative"
                style={{ paddingTop: '129.6803652968%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-concierge.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos-Concierge services"
                  width="568"
                  height="405"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <header className="pt-gap pr-40">
                <h4 className="font-thin title-25">
                  {'CONCIERGE'}
                  <br />
                  {' SERVICES'}
                </h4>
              </header>
            </div>
          </article>
          <article
            className="highlight-block img--2 block-33 float-left relative tablet-50 mobile-sm-100"
            style={{ maxWidth: '568px', left: '-68px' } as CSSProperties}
          >
            <div
              className="relative"
              data-nv-anchor="#highlights-section"
              data-nv-y="480"
            >
              <div
                className="relative"
                style={{ paddingTop: '71.302816901408%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-cocomat.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos-Mattresses and pillows by Cocomat"
                  width="568"
                  height="405"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <header className="pt-gap pl-txt">
                <h4 className="font-thin title-25">
                  {'MATTRESSES AND PILLOWS'}
                  <br />
                  {' BY COCOMAT'}
                </h4>
              </header>
            </div>
          </article>
          <div className="clear" />
          <div className="pt-sec pb-gap a-right">
            <a href="#" className="more-link big">
              {'SEE OUR '}
              <span className="pl-spacer-h display--block">{'SERVICES'}</span>
              <svg className="icon icon--arrow-right big abs-br">
                <use xlinkHref="#arrow-right" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function NastasiaWine() {
  return (
    <div
      id="shopify-section-nastasia__wine"
      className="shopify-section nastasia-wine"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="grid pt-section pb-gap over" id="gastronomy-section">
        <header className="max-6cols-g">
          <h2 className="font-light title-35 gutter">
            {"NASTASIA'S "}
            <span className="pl-spacer-h display--block">
              {'WINE SELECTION'}
            </span>
          </h2>
        </header>
        <div className="pl-spacer-h">
          <div className="gastronomy-section-img pt-big relative gutter tablet-pt0 tablet-pb0">
            <div className="max-8cols-g m-auto relative z-1 font-thin title-big">
              {
                'WE ARE PROUD TO PRESENT YOU A WIDE VARIETY FROM GREEK CAREFULLY SELECTED WINES FROM CYCLADES AND ALL AROUND GREECE.'
              }
              <br />
              {
                ' ENJOY YOUR WINE IN OUR GARDEN AND INDULGE YOUR SENSES IN THE SUMMER EVENINGS.'
              }
            </div>
            <div className="text-overlay block-100 max-8cols-g abs-tc z-10 font-thin title-big pt-big tablet-hide">
              {
                'WE ARE PROUD TO PRESENT YOU A WIDE VARIETY FROM GREEK CAREFULLY SELECTED WINES FROM CYCLADES AND ALL AROUND GREECE.'
              }
              <br />
              {
                ' ENJOY YOUR WINE IN OUR GARDEN AND INDULGE YOUR SENSES IN THE SUMMER EVENINGS.'
              }
            </div>
            <article
              className="block-33 abs-tl tablet-static tablet-inline tablet-cancel-skrollr tab-50 mobile-sm-100"
              style={{ maxWidth: '1150px' } as CSSProperties}
              data-nv-anchor="#gastronomy-section"
              data-nv-y="280"
            >
              <div
                className="relative"
                style={{ paddingTop: '56.086956521739%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-wine.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos"
                  width="1150"
                  height="645"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
            <article
              className="block-33 abs-bl left-25 tablet-static tablet-inline tablet-cancel-skrollr tab-50 mobile-sm-hide"
              style={{ maxWidth: '460px' } as CSSProperties}
              data-nv-anchor="#gastronomy-section"
              data-nv-y="-320"
            >
              <div
                className="relative"
                style={{ paddingTop: '66.95652173913%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-winery.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos"
                  width="460"
                  height="308"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
            <article
              className="block-33 abs-br bottom-6 tablet-static tablet-inline tablet-cancel-skrollr tab-hide mobile-sm-hide"
              style={{ maxWidth: '460px' } as CSSProperties}
            >
              <div
                className="relative"
                style={{ paddingTop: '76.086956521739%' } as CSSProperties}
              >
                <img
                  src="/showcase-assets/nastasia-garden.webp"
                  className="block-100 abs-tl"
                  alt="Nastasia Village Hotel Naxos"
                  width="460"
                  height="350"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
            <div className="pt-sec a-right over">
              <a href="#" className="more-link big">
                {'READ '}
                <span className="pl-spacer-h display--block">{'MORE'}</span>
                <svg className="icon icon--arrow-right big abs-br">
                  <use xlinkHref="#arrow-right" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function NastasiaNews() {
  return (
    <div
      id="shopify-section-nastasia__news"
      className="shopify-section nastasia-news"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="grid pt-section">
        <header className="max-6cols-g">
          <h2 className="font-light title-35 gutter">
            {'DISCOVER OUR NEWS AND '}
            <span className="pl-spacer-h display--block">{'PROPOSALS'}</span>
          </h2>
        </header>
        <div className="pt-med a-center">
          <article
            className="block-33 post-block anim-offview anim--fadeup trans-slowest display--inline-top tab-50 mobw-100"
            data-nv-reveal="fade"
          >
            <a
              href="#"
              className="post-link gutter relative a-left no-underline"
            >
              <span className="font-light title-xs display--block mb-t">
                {'AUG 29, 2019'}
              </span>
              <span className="p-56 display--block relative overflow">
                <span
                  style={
                    {
                      backgroundImage:
                        'url(/showcase-assets/nastasia-post-wine.webp)',
                    } as CSSProperties
                  }
                  className="fill-dimensions z-1 cover-img hover-zoom trans-slower to-c"
                />
                <span className="fill-dimensions img-overlay trans-slow" />
              </span>
              <header className="post-link__content">
                <span className="font-light title-xs display--block mb-tt">
                  {'EXPERIENCES'}
                </span>
                <h3 className="post-link__title font-light title-20 trans">
                  {'Wine tasting experiences in Nastasia Village, Naxos'}
                </h3>
              </header>
            </a>
          </article>
          <article
            className="block-33 post-block anim-offview anim--fadeup trans-slowest display--inline-top tab-50 mobw-100"
            data-nv-reveal="fade"
          >
            <a
              href="#"
              className="post-link gutter relative a-left no-underline"
            >
              <span className="font-light title-xs display--block mb-t">
                {'AUG 29, 2019'}
              </span>
              <span className="p-56 display--block relative overflow">
                <span
                  style={
                    {
                      backgroundImage:
                        'url(/showcase-assets/nastasia-post-cooking.webp)',
                    } as CSSProperties
                  }
                  className="fill-dimensions z-1 cover-img hover-zoom trans-slower to-c"
                />
                <span className="fill-dimensions img-overlay trans-slow" />
              </span>
              <header className="post-link__content">
                <span className="font-light title-xs display--block mb-tt">
                  {'EXPERIENCES'}
                </span>
                <h3 className="post-link__title font-light title-20 trans">
                  {'Cooking lessons in Naxos'}
                </h3>
              </header>
            </a>
          </article>
          <article
            className="block-33 post-block anim-offview anim--fadeup trans-slowest display--inline-top tab-50 mobw-100"
            data-nv-reveal="fade"
          >
            <a
              href="#"
              className="post-link gutter relative a-left no-underline"
            >
              <span className="font-light title-xs display--block mb-t">
                {'FEB 18, 2019'}
              </span>
              <span className="p-56 display--block relative overflow">
                <span
                  style={
                    {
                      backgroundImage:
                        'url(/showcase-assets/nastasia-post-beach.webp)',
                    } as CSSProperties
                  }
                  className="fill-dimensions z-1 cover-img hover-zoom trans-slower to-c"
                />
                <span className="fill-dimensions img-overlay trans-slow" />
              </span>
              <header className="post-link__content">
                <span className="font-light title-xs display--block mb-tt">
                  {'NAXOS GUIDE'}
                </span>
                <h3 className="post-link__title font-light title-20 trans">
                  {'Naxos beach guide'}
                </h3>
              </header>
            </a>
          </article>
        </div>
        <div className="gutter pt-sec a-right">
          <a href="#" className="more-link big">
            {'SEE '}
            <span className="pl-spacer-h display--block">{'ALL POSTS'}</span>
            <svg className="icon icon--arrow-right big abs-br">
              <use xlinkHref="#arrow-right" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}

function NastasiaContact() {
  return (
    <div
      id="shopify-section-nastasia__contact"
      className="shopify-section main-content"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <section className="pt-big relative">
        <div className="cta-logo m-auto relative">
          <svg
            className="logo-main block-100 over"
            xmlns="http://www.w3.org/2000/svg"
            width="787.215"
            viewBox="0 0 787.215 112.014"
            preserveAspectRatio="xMinYMin meet"
          >
            <g className="logo__descr">
              <path d="M280.61 108.395V91.984h4.72c.936 0 1.745.093 2.431.277.685.187 1.249.46 1.698.817.448.36.784.8 1.004 1.318.218.518.33 1.105.33 1.763 0 .434-.075.851-.227 1.251a3.695 3.695 0 0 1-.656 1.113 4.24 4.24 0 0 1-1.048.889 5.017 5.017 0 0 1-1.421.573c1.292.194 2.286.623 2.98 1.287.696.666 1.044 1.543 1.044 2.634 0 .696-.124 1.322-.371 1.881a3.786 3.786 0 0 1-1.079 1.412c-.471.389-1.052.685-1.738.887-.69.207-1.47.309-2.344.309h-5.323zm1.184-8.733h3.561c.757 0 1.405-.097 1.941-.289.539-.192.979-.447 1.324-.768.342-.315.597-.676.759-1.077.162-.4.243-.815.243-1.24 0-1.107-.35-1.943-1.048-2.513-.701-.566-1.782-.852-3.243-.852h-3.536v6.739zm0 .87v6.911h4.117c1.445 0 2.535-.31 3.269-.931.735-.624 1.104-1.498 1.104-2.628 0-.519-.099-.983-.296-1.396a2.914 2.914 0 0 0-.852-1.057c-.373-.292-.828-.513-1.371-.668-.54-.154-1.155-.231-1.844-.231h-4.127zM312.435 100.184c0 1.268-.19 2.417-.569 3.449s-.911 1.915-1.599 2.646a7.093 7.093 0 0 1-2.472 1.694c-.959.396-2.022.596-3.188.596-1.154 0-2.208-.199-3.168-.596a7.104 7.104 0 0 1-2.47-1.694c-.688-.73-1.225-1.613-1.607-2.646-.382-1.032-.573-2.182-.573-3.449 0-1.259.19-2.407.573-3.439.383-1.032.919-1.913 1.607-2.646a7.136 7.136 0 0 1 2.47-1.696c.959-.402 2.014-.604 3.168-.604 1.166 0 2.229.199 3.188.596a7.047 7.047 0 0 1 2.472 1.7c.688.734 1.221 1.617 1.599 2.649s.569 2.181.569 3.44zm-1.228 0c0-1.146-.16-2.174-.476-3.085-.318-.913-.764-1.687-1.34-2.319a5.71 5.71 0 0 0-2.081-1.456c-.814-.338-1.714-.504-2.702-.504-.976 0-1.867.166-2.674.504a5.817 5.817 0 0 0-2.087 1.456c-.585.633-1.036 1.406-1.358 2.319-.32.911-.481 1.939-.481 3.085 0 1.152.162 2.182.481 3.091.322.909.773 1.681 1.358 2.313a5.775 5.775 0 0 0 2.087 1.449c.808.332 1.698.498 2.674.498.988 0 1.888-.166 2.702-.498a5.669 5.669 0 0 0 2.081-1.449c.577-.633 1.022-1.404 1.34-2.313.315-.909.476-1.939.476-3.091zM324.684 107.548c.787 0 1.494-.138 2.115-.411a4.505 4.505 0 0 0 1.585-1.144 5.023 5.023 0 0 0 .99-1.721 6.509 6.509 0 0 0 .342-2.142V91.984h1.184v10.147a7.35 7.35 0 0 1-.429 2.534 6.027 6.027 0 0 1-1.235 2.053 5.705 5.705 0 0 1-1.961 1.377c-.769.331-1.634.497-2.591.497-.96 0-1.824-.166-2.593-.497a5.668 5.668 0 0 1-1.959-1.377 6.012 6.012 0 0 1-1.235-2.053 7.28 7.28 0 0 1-.429-2.534V91.984h1.194v10.138c0 .765.113 1.479.342 2.14.229.659.557 1.234.986 1.72.429.49.955.871 1.577 1.15.623.279 1.328.416 2.117.416zM348.667 91.984v1.01h-5.763v15.401h-1.184V92.994h-5.798v-1.01h12.745zM355.453 108.395h-1.194V91.984h1.194v16.411zM377.722 100.184c0 .826-.083 1.607-.249 2.336a8.827 8.827 0 0 1-.715 2.021 7.36 7.36 0 0 1-1.129 1.651 7.139 7.139 0 0 1-1.502 1.251l4.267 4.571h-.996c-.156 0-.296-.021-.419-.065a.724.724 0 0 1-.324-.225l-3.502-3.781a8.403 8.403 0 0 1-3.259.626c-1.154 0-2.208-.199-3.168-.596a7.1 7.1 0 0 1-2.469-1.694c-.688-.73-1.225-1.613-1.607-2.646s-.573-2.182-.573-3.449c0-1.259.19-2.407.573-3.439s.919-1.913 1.607-2.646a7.141 7.141 0 0 1 2.469-1.696c.959-.402 2.014-.604 3.168-.604 1.166 0 2.229.199 3.188.596a7.047 7.047 0 0 1 2.472 1.7c.688.734 1.22 1.617 1.599 2.649.378 1.033.569 2.181.569 3.44zm-1.229 0c0-1.146-.16-2.174-.476-3.085-.318-.913-.763-1.687-1.34-2.319a5.718 5.718 0 0 0-2.081-1.456c-.814-.338-1.715-.504-2.703-.504-.976 0-1.866.166-2.674.504a5.817 5.817 0 0 0-2.087 1.456c-.585.633-1.037 1.406-1.358 2.319-.32.911-.482 1.939-.482 3.085 0 1.152.162 2.182.482 3.091.322.909.773 1.681 1.358 2.313a5.775 5.775 0 0 0 2.087 1.449c.808.332 1.698.498 2.674.498.988 0 1.889-.166 2.703-.498a5.669 5.669 0 0 0 2.081-1.449c.577-.633 1.022-1.404 1.34-2.313.316-.909.476-1.939.476-3.091zM389.97 107.548c.788 0 1.494-.138 2.116-.411a4.506 4.506 0 0 0 1.583-1.144 4.995 4.995 0 0 0 .992-1.721 6.561 6.561 0 0 0 .342-2.142V91.984h1.185v10.147c0 .907-.146 1.751-.43 2.534-.287.786-.7 1.47-1.236 2.053a5.678 5.678 0 0 1-1.959 1.377c-.771.331-1.635.497-2.592.497-.959 0-1.824-.166-2.593-.497a5.672 5.672 0 0 1-1.96-1.377 6.01 6.01 0 0 1-1.234-2.053 7.28 7.28 0 0 1-.429-2.534V91.984h1.194v10.138c0 .765.113 1.479.342 2.14a5.11 5.11 0 0 0 .985 1.72c.429.49.956.871 1.577 1.15.624.279 1.328.416 2.117.416zM413.072 91.984v.985h-8.641v6.636h7.189v.962h-7.189v6.844h8.641v.984h-9.836V91.984h9.836zM438.726 108.395h-1.194v-7.863h-10.275v7.863h-1.194V91.984h1.194v7.653h10.275v-7.653h1.194v16.411zM460.555 100.184c0 1.268-.19 2.417-.566 3.449-.381 1.032-.915 1.915-1.604 2.646a7.085 7.085 0 0 1-2.47 1.694c-.959.396-2.024.596-3.19.596-1.149 0-2.206-.199-3.166-.596a7.09 7.09 0 0 1-2.469-1.694c-.688-.73-1.223-1.613-1.607-2.646-.381-1.032-.575-2.182-.575-3.449 0-1.259.194-2.407.575-3.439.385-1.032.919-1.913 1.607-2.646a7.122 7.122 0 0 1 2.469-1.696c.96-.402 2.017-.604 3.166-.604 1.166 0 2.231.199 3.19.596a7.03 7.03 0 0 1 2.47 1.7c.688.734 1.223 1.617 1.604 2.649.376 1.033.566 2.181.566 3.44zm-1.23 0c0-1.146-.158-2.174-.474-3.085-.32-.913-.766-1.687-1.34-2.319a5.71 5.71 0 0 0-2.081-1.456c-.814-.338-1.713-.504-2.705-.504-.976 0-1.866.166-2.672.504a5.807 5.807 0 0 0-2.089 1.456c-.583.633-1.036 1.406-1.356 2.319-.319.911-.481 1.939-.481 3.085 0 1.152.162 2.182.481 3.091.32.909.773 1.681 1.356 2.313a5.765 5.765 0 0 0 2.089 1.449c.806.332 1.696.498 2.672.498.992 0 1.891-.166 2.705-.498a5.669 5.669 0 0 0 2.081-1.449c.574-.633 1.02-1.404 1.34-2.313.316-.909.474-1.939.474-3.091zM476.061 91.984v1.01h-5.765v15.401h-1.183V92.994h-5.802v-1.01h12.75zM491.057 91.984v.985h-8.64v6.636h7.189v.962h-7.189v6.844h8.64v.984h-9.834V91.984h9.834zM498.433 107.386h7.781v1.009h-8.963V91.984h1.182v15.402z" />
            </g>
            <g stroke="#000000" strokeMiterlimit="10">
              <path
                strokeWidth="1.141"
                d="M324.968 1.159h6.907v58.64h-6.907z"
              />
              <path
                strokeWidth=".975"
                d="M42.904 57.157v.44c0 .153.012.3.044.44L1.406 1.494a.648.648 0 0 0-.582-.335H.487v58.68h.838V11.055l35.959 48.771 6.457.013V1.159h-.838v55.998zM84.105 1.159l-24.477 58.68h.668c.308 0 .502-.14.587-.419l6.919-16.604 34.595 17.016 6.271.007h.753L84.944 1.159h-.839zM69.057 39.805l.336-.84 12.162-29.19 20.332 48.682-33.696-16.572.866-2.08zM165.501 2.08h18.818v57.759h7.635V2.08h18.814v-.921h-45.267zM236.937 1.159l-24.477 58.68h.672c.308 0 .502-.14.587-.419l6.919-16.604 34.594 17.016 7.024.007-24.481-58.68h-.838zm-15.044 38.646l.332-.84 12.166-29.188 20.328 48.681-33.691-16.572.865-2.081zM369.826 1.159h-.838l-24.481 58.68h.672c.308 0 .502-.14.587-.419l6.919-16.604 34.594 17.016 7.024.007-24.477-58.68zm-15.887 38.646l.336-.84 12.162-29.188 20.328 48.681-33.692-16.572.866-2.081zM154.938 35.08a14.385 14.385 0 0 0-3.417-2.49c-1.299-.69-2.688-1.309-4.17-1.857s-2.988-1.056-4.526-1.521a68.573 68.573 0 0 1-4.526-1.54 32.67 32.67 0 0 1-4.174-1.922 14.037 14.037 0 0 1-3.413-2.616c-.98-1.026-1.753-2.251-2.328-3.673-.571-1.421-.858-3.104-.858-5.044 0-1.885.348-3.693 1.049-5.424a13.404 13.404 0 0 1 3.057-4.581c1.186-1.167 2.627-2.113 4.299-2.864a20.087 20.087 0 0 1 2.956-.222c1.566 0 2.947.133 4.149.397 1.203.267 2.263.603 3.187 1.007.923.405 1.708.847 2.368 1.321a20.03 20.03 0 0 1 1.656 1.32c.446.405.81.741 1.089 1.006.279.266.518.398.712.398s.336-.084.421-.251l.166-.252c-1.927-2.011-3.988-3.479-6.182-4.401-2.194-.922-4.716-1.384-7.566-1.384-1.939 0-3.708.232-5.316.688a15.012 15.012 0 0 0-3.097.851c-1.858.747-3.413 1.739-4.672 2.977a12.532 12.532 0 0 0-2.87 4.307 13.574 13.574 0 0 0-.988 5.107c0 2.279.441 4.179 1.324 5.699a12.38 12.38 0 0 0 3.457 3.841c.102.076.215.144.32.217a14.375 14.375 0 0 0 2.599 1.819c1.3.713 2.692 1.349 4.174 1.908a67.352 67.352 0 0 0 4.526 1.53 78.17 78.17 0 0 1 4.526 1.509 34.321 34.321 0 0 1 4.17 1.843c.183.095.349.2.522.3.065.047.138.091.203.141a12.695 12.695 0 0 1 3.458 4.011c.882 1.589 1.319 3.58 1.319 5.974 0 2.419-.404 4.678-1.214 6.775a15.871 15.871 0 0 1-3.522 5.486c-1.041 1.061-2.259 1.956-3.62 2.71-.142.062-.271.133-.413.191-2.114.867-4.522 1.3-7.231 1.3-1.846 0-3.49-.175-4.927-.524-1.441-.349-2.716-.796-3.834-1.341-1.117-.545-2.068-1.125-2.85-1.74a24.45 24.45 0 0 1-2.013-1.739c-.562-.545-1-.992-1.324-1.341-.32-.35-.562-.524-.729-.524-.142 0-.239.02-.295.062a1.972 1.972 0 0 0-.211.189l-.166.166a27.338 27.338 0 0 0 3.142 3.208 17.778 17.778 0 0 0 3.587 2.388c1.295.657 2.729 1.16 4.295 1.51 1.562.349 3.336.523 5.324.523 2.332 0 4.449-.317 6.369-.917 1.955-.158 3.736-.566 5.344-1.23 2.109-.872 3.895-2.048 5.364-3.525a15.012 15.012 0 0 0 3.352-5.172c.77-1.968 1.154-4.066 1.154-6.289 0-1.857-.287-3.461-.858-4.812-.575-1.351-1.352-2.511-2.328-3.483zM306.551 35.255a14.419 14.419 0 0 0-3.417-2.473 34.511 34.511 0 0 0-4.17-1.843 77.044 77.044 0 0 0-4.53-1.509 69.51 69.51 0 0 1-4.526-1.53 32.322 32.322 0 0 1-4.17-1.908 14.031 14.031 0 0 1-3.417-2.598c-.976-1.02-1.753-2.235-2.324-3.647-.575-1.41-.858-3.081-.858-5.008 0-1.873.348-3.668 1.044-5.387a13.351 13.351 0 0 1 3.061-4.547c1.34-1.312 2.996-2.361 4.968-3.145.133-.053.275-.099.417-.147a20.348 20.348 0 0 1 2.684-.188c1.567 0 2.947.133 4.149.397 1.203.267 2.264.603 3.187 1.007.919.405 1.708.847 2.368 1.321a20.03 20.03 0 0 1 1.656 1.32c.445.405.81.741 1.089 1.006.279.266.518.398.712.398s.336-.084.417-.251l.17-.252c-1.927-2.011-3.992-3.479-6.183-4.401-2.194-.922-4.716-1.384-7.566-1.384-2.542 0-4.802.392-6.769 1.173-.097.039-.182.086-.28.125-.757.172-1.494.377-2.178.651-1.858.74-3.417 1.726-4.676 2.954a12.5 12.5 0 0 0-2.87 4.275 13.398 13.398 0 0 0-.984 5.073c0 2.263.441 4.149 1.32 5.658a12.321 12.321 0 0 0 3.458 3.814c1.425 1.034 3.061 1.893 4.907 2.577.696.259 1.417.494 2.122.746.295.119.579.251.878.365a68.914 68.914 0 0 0 4.526 1.53c.199.059.389.124.583.183 1.049.37 2.089.746 3.122 1.137 1.846.7 3.478 1.586 4.907 2.662a12.628 12.628 0 0 1 3.454 3.981c.882 1.579 1.324 3.556 1.324 5.93 0 2.404-.405 4.646-1.219 6.728a15.79 15.79 0 0 1-3.518 5.449c-1.494 1.505-3.32 2.694-5.469 3.58-1.53.382-3.187.591-4.984.591-1.842 0-3.486-.175-4.923-.524-1.441-.349-2.72-.796-3.833-1.341-1.122-.545-2.069-1.125-2.854-1.74a25.284 25.284 0 0 1-2.012-1.739 37.717 37.717 0 0 1-1.319-1.341c-.32-.35-.567-.524-.733-.524-.142 0-.239.02-.292.062a2.074 2.074 0 0 0-.211.189l-.166.166a27.26 27.26 0 0 0 3.142 3.208 17.722 17.722 0 0 0 3.583 2.388c1.3.657 2.733 1.16 4.296 1.51 1.566.349 3.34.523 5.324.523 2.53 0 4.801-.374 6.846-1.077 1.453-.21 2.81-.551 4.052-1.061 2.109-.865 3.899-2.033 5.364-3.5a14.839 14.839 0 0 0 3.356-5.134c.765-1.957 1.15-4.038 1.15-6.246 0-1.844-.288-3.436-.858-4.777a10.77 10.77 0 0 0-2.327-3.455z"
              />
              <g strokeWidth=".975">
                <path d="M493.644 1.153h7.076v60.125h-7.076zM640.544 1.153h-.858l-25.097 60.168h.685c.315 0 .518-.146.603-.433l7.094-17.024 35.473 17.447 7.198.009-25.098-60.167zm-16.287 39.626l.344-.864 12.47-29.927 20.846 49.913-34.546-16.99.886-2.132zM552.72 60.395h-24.247V1.228H521.032V61.34h38.096v-.945zM600.804 60.395h-24.246V1.228h-7.441V61.34h38.096v-.945zM780.275 60.395H752.51V31.283h28.939v-.943H752.51V2.171h34.093v-.943h-41.538V61.34h41.538l.081-.945zM730.34 35.49h-16.748v.429c0 .087.052.181.166.28a.593.593 0 0 0 .417.149h15.185v18.681a62.1 62.1 0 0 1-5.178 2.595 41.173 41.173 0 0 1-5.296 1.933l-5.753 1.203c-1.591.214-3.3.341-5.121.387-4.102-.106-7.813-.789-11.121-2.061-3.607-1.39-6.66-3.37-9.166-5.95-2.506-2.573-4.417-5.705-5.732-9.399-1.316-3.694-1.977-7.841-1.977-12.453 0-4.664.673-8.844 2.021-12.539 1.345-3.691 3.259-6.826 5.753-9.403 2.49-2.576 5.494-4.542 9.017-5.901 3.194-1.236 6.732-1.9 10.603-2.018.203-.007.405-.007.604-.012.202-.003.4-.009.599-.009 2.32 0 4.389.163 6.207.489 1.817.332 3.429.731 4.83 1.206 1.404.471 2.603.994 3.606 1.568a30.17 30.17 0 0 1 2.49 1.563c.66.475 1.166.876 1.522 1.206.287.263.502.417.651.469.041.012.073.024.102.024.202 0 .344-.085.429-.257l.175-.257a31.098 31.098 0 0 0-4.146-3.069 23.19 23.19 0 0 0-4.53-2.151c-1.603-.558-3.336-.969-5.194-1.244-1.862-.268-3.906-.408-6.142-.408-.202 0-.396.006-.599.012-.162.006-.328.006-.49.012a67.462 67.462 0 0 0-1.57-.024c-5.13 0-9.749.716-13.858 2.148-4.113 1.432-7.619 3.477-10.522 6.141-2.902 2.661-5.129 5.889-6.676 9.681-1.547 3.793-2.319 8.052-2.319 12.773 0 4.751.781 9.025 2.344 12.818 1.562 3.792 3.806 7.02 6.725 9.681 2.919 2.661 6.474 4.703 10.664 6.119 4.194 1.417 8.931 2.124 14.222 2.124.475 0 .939-.009 1.405-.021h.077c.368.012.74.021 1.117.021 2.174 0 4.23-.157 6.162-.471a35.868 35.868 0 0 0 5.494-1.33 33.912 33.912 0 0 0 4.959-2.084 46.664 46.664 0 0 0 3.931-2.308c.247-.142.503-.271.745-.417V35.49h-.084zM478.956 1.175c-.315 0-.514.142-.603.429l-21.194 50.901-21.372-51.321-8.077-.009 25.097 60.165h1.737l25.101-60.165h-.689z" />
              </g>
            </g>
          </svg>
        </div>
        <a
          href="#"
          className="booking-link-round big relative m-auto js-magnet-link"
        >
          <span className="border-dark fill-dimensions box-sizing z-1 br-50 js-magnet-link-border" />
          <span className="booking-link-round__inner abs-center">
            {'CONTACT US'}
          </span>
        </a>
      </section>
    </div>
  );
}

function NastasiaFooterGroupFooter() {
  return (
    <div
      id="shopify-section-nastasia-footer-group__footer"
      className="shopify-section nastasia-footer"
    >
      <link rel="stylesheet" href="/showcase-assets/nastasia.css" />
      <footer className="footer relative">
        <div className="grey-bg-box abs-tc z-1" />
        <div className="grid over font-light title-xs">
          <span className="footer__scrollup vertical-writing abs-tr z-20 clickable trans scroll-to">
            <span className="footer__scrollup-inner display--inline-top relative ls-60">
              {'BACK TO TOP'}
              <svg className="icon icon--arrow-right abs-br">
                <use xlinkHref="#arrow-right" />
              </svg>
            </span>
          </span>
          <div className="block-66 float-left footer__col tablet-50 mobw-100">
            <div className="block-40 float-left tablet-100">
              <div className="gutter pb-m">
                {'FOR RESERVATIONS & ENQUIRIES'}
                <br />
                {' TEL. +30 22850 24202'}
              </div>
            </div>
            <div className="block-60 float-left tablet-100">
              <div className="gutter">
                <div className="mb-tt">
                  {'NASTASIA VILLAGE HOTEL, NAXOS'}
                  <br />
                  {' ZIP 84300, CYCLADES, GREECE'}
                </div>
                <a
                  href="mailto:info@nastasiavillage.gr"
                  className="hover-underline"
                >
                  {'INFO@NASTASIAVILLAGE.GR'}
                </a>
              </div>
            </div>
            <div className="clear" />
          </div>
          <div className="block-33 float-right footer__col tablet-50 mobw-100">
            <div className="gutter">
              <a href="#" className="footer__logo-link display--inline">
                <img
                  src="/showcase-assets/nastasia-mark-tripadvisor.png"
                  className="footer__logo"
                  alt="Trip Advisor"
                  width="87"
                  height="57"
                  loading="lazy"
                  decoding="async"
                />
              </a>
              <span className="footer__logo-link display--inline">
                <img
                  src="/showcase-assets/nastasia-mark-expedia.png"
                  className="footer__logo"
                  alt="Expedia"
                  width="100"
                  height="28"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="footer__logo-link display--inline">
                <img
                  src="/showcase-assets/nastasia-mark-booking.png"
                  className="footer__logo"
                  alt="Booking.com"
                  width="115"
                  height="20"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="footer__logo-link display--inline">
                <img
                  src="/showcase-assets/nastasia-mark-holiday.png"
                  className="footer__logo"
                  alt="Holiday Check"
                  width="137"
                  height="26"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </div>
          </div>
          <div className="clear" />
          <div className="max-10cols-g ml-auto">
            <div className="block-20 float-left footer__col tablet-33 mobw-50 mobile-sm-100">
              <div className="gutter footer__menu">
                <ul className="menu-ul">
                  <li className="menu-item main-item">
                    <a href="#" className="menu-a">
                      {'PRIVACY POLICY'}
                    </a>
                  </li>
                  <li className="menu-item main-item">
                    <a href="#" className="menu-a">
                      {'TERMS & CONDITIONS'}
                    </a>
                  </li>
                  <li className="menu-item main-item">
                    <a href="#" className="menu-a">
                      {'PAYMENT AUTHORIZATION FORM'}
                    </a>
                  </li>
                  <li className="menu-item main-item">
                    <a href="#" className="menu-a">
                      {'SITEMAP'}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="block-20 float-left footer__col tablet-33 mobw-50 mobile-sm-100">
              <div className="gutter">
                <a href="#" className="display--block mb-l hover-underline">
                  {'FACEBOOK'}
                </a>
                <a href="#" className="display--block mb-l hover-underline">
                  {'INSTAGRAM'}
                </a>
                <a href="#" className="display--block mb-l hover-underline">
                  {'TRIPADVISOR'}
                </a>
                <a href="#" className="display--block mb-l hover-underline">
                  {'TWITTER'}
                </a>
              </div>
            </div>
            <div className="block-20 float-left footer__col tablet-33 mobw-hide">
              <div className="gutter">
                {'MHTE:'}
                <br />
                {' 1174K012A0910100'}
              </div>
            </div>
            <div className="block-33 float-right footer__col tablet-100">
              <div className="gutter">
                <div className="mb-tt">
                  {' DESIGN: '}
                  <a href="#" className="hover-underline">
                    {'LOONATIKS'}
                  </a>
                  {' & '}
                  <a href="#" className="hover-underline">
                    {'LAB21'}
                  </a>
                  <br />
                  {' DEVELOPMENT: '}
                  <a href="#" className="hover-underline">
                    {'LAB21'}
                  </a>
                </div>
                {' FOR NASTASIA VILLAGE HOTEL NAXOS © 2019-2026 '}
              </div>
            </div>
            <div className="clear" />
          </div>
        </div>
      </footer>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function () {
    if (window.__nastasiaBound) return;
    window.__nastasiaBound = true;

    function nudgeMagnet(border, x, y) {
      var max = 10;
      if (x > max) x = max + 0.1 * x;
      else if (x < -max) x = -(max - 0.1 * x);
      if (y > max) y = max + 0.1 * y;
      else if (y < -max) y = -(max - 0.1 * y);
      border.style.transform = "translate(" + x + "px," + y + "px)";
    }

    var magnetBound = new WeakSet();
    function bindMagnets(root) {
      var magnets = (root || document).querySelectorAll(".js-magnet-link");
      for (var m = 0; m < magnets.length; m++) {
        var link = magnets[m];
        if (magnetBound.has(link)) continue;
        var border = link.querySelector(".js-magnet-link-border");
        if (!border) continue;
        magnetBound.add(link);
        (function (link, border) {
          link.addEventListener("mousemove", function (event) {
            if (window.innerWidth <= 1000) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            link.classList.remove("is-out");
            var rect = link.getBoundingClientRect();
            nudgeMagnet(
              border,
              event.clientX - rect.left - rect.width / 2,
              event.clientY - rect.top - rect.height / 2
            );
          });
          link.addEventListener("mouseleave", function () {
            link.classList.add("is-out");
            border.style.transform = "translate(0,0)";
          });
        })(link, border);
      }
    }

    function placeShift() {
      var shifted = document.querySelectorAll("[data-nv-y]");
      var vh = window.innerHeight;
      var scroll = window.scrollY || window.pageYOffset;
      for (var i = 0; i < shifted.length; i++) {
        var el = shifted[i];
        var anchor = document.querySelector(el.getAttribute("data-nv-anchor"));
        if (!anchor) continue;
        var top = anchor.getBoundingClientRect().top + scroll;
        var height = anchor.offsetHeight;
        var early = top - vh;
        var late = top + height - vh / 2;
        var span = late - early;
        var p = span ? (scroll - early) / span : 1;
        if (p < 0) p = 0;
        if (p > 1) p = 1;
        var y = parseFloat(el.getAttribute("data-nv-y")) * p;
        el.style.transform = "translateY(" + y + "px)";
      }
    }

    function revealImages() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var reveals = document.querySelectorAll("[data-nv-reveal]");
      var line = window.innerHeight * 0.85;
      for (var r = 0; r < reveals.length; r++) {
        var item = reveals[r];
        var shown = item.getBoundingClientRect().top <= line;
        item.classList.toggle("anim-offview", !shown);
        item.classList.toggle("anim--scale-fadeup", !shown && item.getAttribute("data-nv-reveal") === "scale");
        item.classList.toggle("anim--fadeup", !shown && item.getAttribute("data-nv-reveal") === "fade");
      }
    }

    document.addEventListener("click", function (event) {
      var burger = event.target.closest("#menu-burger-handler");
      var menu = document.getElementById("burger-menu");
      if (burger && menu) {
        var open = menu.classList.toggle("loc");
        burger.classList.toggle("loc", open);
        return;
      }
      if (event.target.closest(".footer__scrollup")) {
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      var menu = document.getElementById("burger-menu");
      var burger = document.getElementById("menu-burger-handler");
      if (!menu || !burger || !menu.classList.contains("loc")) return;
      menu.classList.remove("loc");
      burger.classList.remove("loc");
    });

    var trailCount = 0;
    var trailLast = window.scrollY || window.pageYOffset;
    window.addEventListener("scroll", function () {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (window.innerWidth <= 1000) return;
      var trail = document.getElementById("js-trail");
      if (!trail) return;
      var scrollTop = window.scrollY || window.pageYOffset;
      var parent = trail.offsetParent || document.documentElement;
      var posTop = trail.getBoundingClientRect().top - parent.getBoundingClientRect().top;
      if (scrollTop >= posTop && scrollTop <= posTop + window.innerHeight) {
        trailCount += scrollTop > trailLast ? 2 : scrollTop < trailLast ? -2 : 0;
        var trailImgs = trail.querySelectorAll(".trail-img");
        for (var i = 0; i < trailImgs.length; i++) {
          trailImgs[i].style.transform = "translateX(" + trailCount + "px)";
        }
      }
      trailLast = scrollTop;
    }, { passive: true });

    bindMagnets(document);
    placeShift();
    revealImages();
    window.addEventListener("scroll", placeShift, { passive: true });
    window.addEventListener("resize", placeShift);
    window.addEventListener("scroll", revealImages, { passive: true });
    window.addEventListener("resize", revealImages);
    document.addEventListener("shopify:section:load", function (event) {
      bindMagnets(event.target);
      placeShift();
      revealImages();
    });
  })();`,
        }}
      />
    </div>
  );
}
