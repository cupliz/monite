import type { CSSProperties } from 'react';

export const title = 'Papumba – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <>
      <link rel="canonical" href="https://monite.id/papumba" />
      <meta
        name="description"
        content="Where your little ones can foster their curiosity anytime, anywhere! and the best of all it’s 100% safe."
      />
      <meta property="og:site_name" content="monite.id" />
      <meta property="og:url" content="https://monite.id/papumba" />
      <meta property="og:title" content="Papumba" />
      <meta property="og:type" content="website" />
      <meta property="og:description" content="Website design showcase" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Papumba" />
      <meta name="twitter:description" content="Website design showcase" />
      <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html:
            '!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);',
        }}
      />
      <script
        async
        src="/showcase-assets/papumba-cookie.js"
        {...{ 'fs-cc-mode': 'opt-out' }}
      />
      <script src="/showcase-assets/papumba-scrolldisable.js" defer />
      <script src="/showcase-assets/papumba-autovideo.js" defer />
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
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
      <div className="c-cursor-wrapper">
        <div className="c-cursor" />
      </div>
      <div id="top" className="c-page-wrapper">
        <PapumbaHeaderGroupAnnounce />
        <PapumbaHeaderGroupHeader />
        <main id="MainContent" className="c-main" role="main">
          <PapumbaHero />
          <PapumbaStats />
          <PapumbaVideo />
          <PapumbaAwards />
          <PapumbaIpad />
          <PapumbaFeatures />
          <PapumbaTestimonials />
          <PapumbaCoco />
          <PapumbaResources />
          <PapumbaReleases />
          <PapumbaCta />
        </main>
        <PapumbaFooterGroupFooter />
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function () {
  if (document.querySelector('.c-home-background')) return;
  function section(selector) {
    var node = document.querySelector(selector);
    var wrap = node && node.closest('.shopify-section');
    return wrap || node;
  }
  var nodes = ['.c-section.cc-ipad-animation', '.c-section.cc-ipads', '.c-section.cc-testimonials', '.c-section.cc-coco-running', '.c-section.cc-resources', '.c-section.cc-home-tabs', '.c-section.cc-get-papumba'].map(section).filter(Boolean);
  if (!nodes.length) return;
  var band = document.createElement('div');
  band.className = 'c-home-background';
  band.setAttribute('data-w-id', '8ed225c2-3938-37a7-c207-d4c94830d04e');
  nodes[0].parentNode.insertBefore(band, nodes[0]);
  nodes.forEach(function (node) { band.appendChild(node); });
  var coco = section('.c-section.cc-coco-running');
  var resources = section('.c-section.cc-resources');
  if (coco && resources) {
    var rev = document.createElement('div');
    rev.className = 'c-mobile-display-reverse';
    coco.parentNode.insertBefore(rev, coco);
    rev.appendChild(coco);
    rev.appendChild(resources);
  }
})();`,
        }}
      />
      <script
        src="/showcase-assets/papumba-jquery.js"
        integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0="
        crossOrigin="anonymous"
      />
      <script
        src="/showcase-assets/papumba-webflow-1.js"
        integrity="sha384-VK02VJvMib7ytrF5M2joPWNtDQs366FZgEQ5B+Iwnjx0WBnwQXfootyziSYxdrmS"
        crossOrigin="anonymous"
      />
      <script
        src="/showcase-assets/papumba-webflow-2.js"
        integrity="sha384-W45MP93dxKM6dnT2gaS43adJS35MaLhjhasRuGU3HDe1SE82309c2Zh1iAsikM2Q"
        crossOrigin="anonymous"
      />
      <script
        src="/showcase-assets/papumba-webflow-3.js"
        integrity="sha384-xmxYNW5cjPqRkOstIN2AtIcrlQOgIF4k5PmI7WPxkrTXkUGtbSKaezRTaxUTpIEs"
        crossOrigin="anonymous"
      />
      <script
        src="/showcase-assets/papumba-webflow.js"
        integrity="sha384-jBvo/rkEBUFYsGM1gql1uN3k9b5m/XbBJ6iQgiQsJ7gi2WBD62eJUellN3UqGoHK"
        crossOrigin="anonymous"
      />
      <script src="/showcase-assets/papumba-lenis.js" />
      <script src="/showcase-assets/papumba-slick.js" />
      <script src="/showcase-assets/papumba-split-type.js" />
      <script src="/showcase-assets/papumba-gsap.js" />
      <script src="/showcase-assets/papumba-scrolltrigger.js" />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.addEventListener('DOMContentLoaded', function() {
   let vh = window.innerHeight * 0.01;
   document.documentElement.style.setProperty('--vh', \`\${vh}px\`);
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `$(document).ready(function () {
  $(".c-animated-link_wrapper").each(function () {
    var cNavLink = $(this).find(".c-nav-link");
    if (cNavLink.css("color") === "rgb(248, 143, 2)") {
      $(this)
       .find(".c-animated-link_underline")
       .css("background-color", "#f88f02");
    }
  });
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `$(document).ready(function() {
  const localeItems = $('.c-locale-item');

  localeItems.each(function() {
    const linkElement = $(this).find('a');
    const globeIconElement = $(this).find('.c-globe-icon');
    const circleElement = $(this).find('.c-locale-item_circle');
    if(linkElement.hasClass('w--current')) {
     globeIconElement.css('color', '#000000');
     $(this).css('background-color', '#D7D7D7');
     circleElement.css('display', 'block');
    }
  });
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `$('.c-releases-slider').slick({
  slidesToShow: 1,
  infinite: true,
  dots: true,
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `$(function () {
  // Set duration of tab cycle in milliseconds
  let tabDuration = 5000;

  // Starts the tab cycle
  let tabTimeout;
  clearTimeout(tabTimeout);
  tabLoop($(".c-tab-link.w--current"));

  // Define cycle through all tabs
  function tabLoop(trigger) {
    // If pause btn is set to playing, loop to next tab
    if ($(".c-tabs-trigger").attr("auto-tabs") == "playing") {
      // Reset all timer bars and animate the current one for tabDuration
      $(".c-tabs_timer-bar").stop(true, true).css("width", "0%");
      trigger.find(".c-tabs_timer-bar").animate({ width: "100%" }, tabDuration);

      // Loop to next/first tab after tabDuration
      tabTimeout = setTimeout(function () {
        let $next = trigger.next();

        if ($next.length) {
         if ($(".c-nav_menu-button").hasClass("w--open")) {  
            tabLoop(); 
         }else{
          	$next.removeAttr("href").click();//--
         }
        } else {
         if ($(".c-nav_menu-button").hasClass("w--open")) {  
            tabLoop(); 
         }else{
            $(".c-tab-link:first").removeAttr("href").click();//--
         }
        }
      }, tabDuration);
    }
  }
  
   $(".c-nav_menu-button").click(function () {
    if ($(".c-nav_menu-button").hasClass("w--open")) { 
    	tabLoop($(".c-tab-link.w--current"));
    }
   });
    
  // Reset timeout if a tab is clicked
  $(".c-tab-link").click(function () {
    clearTimeout(tabTimeout);
    tabLoop($(this));
  });

  $(".c-tabs-trigger").click(function () {
    let clicks = $(this).data("clicks");
    if (clicks) {
      $(".c-tabs-trigger").attr("auto-tabs", "playing");
      tabLoop($(".c-tab-link.w--current"));
    } else {
      clearTimeout(tabTimeout);
      $(".c-tabs-trigger").attr("auto-tabs", "paused");
      $(".c-tabs_timer-bar").stop(true, true).css("width", "0%");
    }
    $(this).data("clicks", !clicks);
  });
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.addEventListener("DOMContentLoaded", function () {
  let wt = document.querySelector(".c-span-highlight");
  let observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        wt.style.setProperty("--bg-width", "102%");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 }); 
  observer.observe(wt);
});`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `const lenis = new Lenis({
   lerp: 0.1,
   wheelMultiplier: 0.8,
   gestureOrientation: "vertical",
   normalizeWheel: false,
   smoothTouch: false 
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);`,
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.addEventListener("DOMContentLoaded", (event) => {
  // Split text into spans
  let typeSplit = new SplitType("[text-split]", {
    types: "words, chars",
    tagName: "span"
  });

  // Link timelines to scroll position
  function createScrollTrigger(triggerElement, timeline) {
    // Reset tl when scroll out of view past bottom of screen
    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top bottom",
      onLeaveBack: () => {
        timeline.progress(0);
        timeline.pause();
      }
    });
    // Play tl when scrolled into view (60% from top of screen)
    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 70%",
      onEnter: () => timeline.play()
    });
  }

  $("[words-slide-up]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".word"), { opacity: 0, yPercent: 100, duration: 0.5, ease: "back.out(2)", stagger: { amount: 0.5 } });
    createScrollTrigger($(this), tl);
  });

  $("[words-rotate-in]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.set($(this).find(".word"), { transformPerspective: 1000 });
    tl.from($(this).find(".word"), { rotationX: -90, duration: 0.6, ease: "power2.out", stagger: { amount: 0.6 } });
    createScrollTrigger($(this), tl);
  });

  $("[words-slide-from-right]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".word"), { opacity: 0, x: "1em", duration: 0.6, ease: "power2.out", stagger: { amount: 0.2 } });
    createScrollTrigger($(this), tl);
  });

  $("[letters-slide-up]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), { yPercent: 100, duration: 0.5, ease: "power1.out", stagger: { amount: 0.6 } });
    createScrollTrigger($(this), tl);
  });

  $("[letters-slide-down]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), { yPercent: -120, duration: 0.3, ease: "power1.out", stagger: { amount: 0.7 } });
    createScrollTrigger($(this), tl);
  });

  $("[letters-fade-in]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), { opacity: 0, duration: 0.2, ease: "power1.out", stagger: { amount: 0.8 } });
    createScrollTrigger($(this), tl);
  });

  $("[letters-fade-in-random]").each(function (index) {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), { opacity: 0, duration: 0.05, ease: "power1.out", stagger: { amount: 0.4, from: "random" } });
    createScrollTrigger($(this), tl);
  });

  $("[scrub-each-word]").each(function (index) {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: $(this),
        start: "top 90%",
        end: "top center",
        scrub: true
      }
    });
    tl.from($(this).find(".word"), { opacity: 0.2, duration: 0.2, ease: "power1.out", stagger: { each: 0.4 } });
  });

  gsap.set("[text-split]", { opacity: 1 });
});`,
        }}
      />
    </>
  );
}

function PapumbaHeaderGroupAnnounce() {
  return (
    <div
      id="shopify-section-papumba-header-group__announce"
      className="shopify-section papumba-announce"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <div className="c-top-bar-wrapper">
        <a
          data-w-id="e0f3a2f6-8c70-41ec-0138-029207d4c965"
          href="https://get.papumba.com/ice?couponId=WEB125"
          target="_blank"
          className="c-top-bar w-inline-block"
        >
          <div className="c-top-bar_content">
            {'New website! 🎉 Limited time offer '}
          </div>
          <img
            src="/showcase-assets/papumba-660b0d18d72c81681a39154d_group.png"
            loading="lazy"
            width="20.5"
            height="20.5"
            alt="arrow"
            className="c-top-bar_content_arrow"
          />
        </a>
      </div>
    </div>
  );
}

function PapumbaHeaderGroupHeader() {
  return (
    <div
      id="shopify-section-papumba-header-group__header"
      className="shopify-section papumba-header"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <div className="c-nav-wrapper">
        <div
          data-animation="default"
          className="c-nav w-nav"
          data-easing2="ease"
          data-easing="ease"
          data-collapse="medium"
          data-w-id="97239e0f-5274-d3a1-4742-c067e1bb21e3"
          role="banner"
          data-duration="400"
          {...{ 'fs-scrolldisable-element': 'smart-nav' }}
        >
          <div className="c-container">
            <div className="c-nav_block">
              <div className="c-brand_wrapper cc-tablet">
                <a
                  href="#top"
                  aria-current="page"
                  className="c-brand w-nav-brand w--current"
                >
                  <img
                    src="/showcase-assets/papumba-658c9e5262cc519051da1d47_full.png"
                    loading="lazy"
                    width="160"
                    height="160"
                    alt="Logo"
                    className="c-nav_logo"
                  />
                  <div className="c-nav-logo_mobile w-embed">
                    <svg
                      width="35"
                      height="35"
                      viewBox="0 0 35 35"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M11.186 32.3831L4.81508 6.50137C4.28039 3.97317 5.9253 3.17773 7.00507 2.91778C10.5887 2.05505 17.8754 0.289743 18.3532 0.130488C19.2341 -0.16311 20.5432 0.130488 20.5432 0.130488C23.065 0.395942 28.5068 2.43993 30.0995 8.49227C32.0904 16.0577 27.7104 20.2386 24.3259 21.6322C21.9713 22.6017 18.6432 21.6843 16.8552 20.9486C16.5582 20.8263 16.3328 21.0432 16.5639 21.2664C17.4242 22.0972 19.4681 23.0342 20.8795 23.6498C21.2012 23.7901 21.1983 24.2461 20.8743 24.3811L19.3486 25.0167C19.4431 25.4262 19.6176 26.3012 19.826 27.3461L19.826 27.3461L19.826 27.3462C20.0567 28.503 20.3289 29.8678 20.5799 31.0394C20.9324 32.6843 19.5332 33.5815 18.5523 33.7767C18.1463 33.8575 17.6376 34.0003 17.0397 34.1682L17.0395 34.1683C16.1928 34.406 15.1671 34.694 14.0003 34.9273C12.3554 35.2563 11.6077 34.4787 11.186 32.3831ZM19.7469 17.4514C19.7469 18.1111 19.2121 18.646 18.5524 18.646C17.8927 18.646 17.3579 18.1111 17.3579 17.4514C17.3579 16.7917 17.8927 16.2569 18.5524 16.2569C19.2121 16.2569 19.7469 16.7917 19.7469 17.4514ZM23.3307 17.4513C23.9904 17.4513 24.5252 16.9165 24.5252 16.2568C24.5252 15.597 23.9904 15.0622 23.3307 15.0622C22.6709 15.0622 22.1361 15.597 22.1361 16.2568C22.1361 16.9165 22.6709 17.4513 23.3307 17.4513Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </a>
              </div>
              <nav role="navigation" className="c-nav_menu w-nav-menu">
                <div className="c-brand_wrapper">
                  <a
                    href="https://www.papumba.com/"
                    aria-current="page"
                    className="c-brand w-nav-brand w--current"
                  >
                    <img
                      src="/showcase-assets/papumba-658ccd191e1e1d5bf3bad0be_logo.png"
                      loading="lazy"
                      width="160"
                      height="160"
                      data-w-id="9b0a14a9-dc40-2aa9-068e-2dca4c18873d"
                      alt="Logo"
                      className="c-nav_logo is-orange"
                    />
                    <img
                      src="/showcase-assets/papumba-658c9e5262cc519051da1d47_full.png"
                      loading="lazy"
                      width="160"
                      height="160"
                      data-w-id="97239e0f-5274-d3a1-4742-c067e1bb21e7"
                      alt="Logo"
                      className="c-nav_logo"
                    />
                    <div className="c-nav-logo_mobile w-embed">
                      <svg
                        width="35"
                        height="35"
                        viewBox="0 0 35 35"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M11.186 32.3831L4.81508 6.50137C4.28039 3.97317 5.9253 3.17773 7.00507 2.91778C10.5887 2.05505 17.8754 0.289743 18.3532 0.130488C19.2341 -0.16311 20.5432 0.130488 20.5432 0.130488C23.065 0.395942 28.5068 2.43993 30.0995 8.49227C32.0904 16.0577 27.7104 20.2386 24.3259 21.6322C21.9713 22.6017 18.6432 21.6843 16.8552 20.9486C16.5582 20.8263 16.3328 21.0432 16.5639 21.2664C17.4242 22.0972 19.4681 23.0342 20.8795 23.6498C21.2012 23.7901 21.1983 24.2461 20.8743 24.3811L19.3486 25.0167C19.4431 25.4262 19.6176 26.3012 19.826 27.3461L19.826 27.3461L19.826 27.3462C20.0567 28.503 20.3289 29.8678 20.5799 31.0394C20.9324 32.6843 19.5332 33.5815 18.5523 33.7767C18.1463 33.8575 17.6376 34.0003 17.0397 34.1682L17.0395 34.1683C16.1928 34.406 15.1671 34.694 14.0003 34.9273C12.3554 35.2563 11.6077 34.4787 11.186 32.3831ZM19.7469 17.4514C19.7469 18.1111 19.2121 18.646 18.5524 18.646C17.8927 18.646 17.3579 18.1111 17.3579 17.4514C17.3579 16.7917 17.8927 16.2569 18.5524 16.2569C19.2121 16.2569 19.7469 16.7917 19.7469 17.4514ZM23.3307 17.4513C23.9904 17.4513 24.5252 16.9165 24.5252 16.2568C24.5252 15.597 23.9904 15.0622 23.3307 15.0622C22.6709 15.0622 22.1361 15.597 22.1361 16.2568C22.1361 16.9165 22.6709 17.4513 23.3307 17.4513Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </a>
                </div>
                <div className="c-nav_menu_content">
                  <div className="c-nav_menu_wrapper">
                    <div className="c-animated-link_wrapper">
                      <a
                        href="https://www.papumba.com/"
                        className="c-nav-link w-nav-link"
                      >
                        {'Home'}
                      </a>
                      <div className="c-animated-link_underline" />
                    </div>
                    <div className="c-animated-link_wrapper">
                      <a
                        href="https://www.papumba.com/for-parents"
                        className="c-nav-link w-nav-link"
                      >
                        {'For Parents'}
                      </a>
                      <div className="c-animated-link_underline" />
                    </div>
                    <div className="c-animated-link_wrapper">
                      <a
                        href="https://www.papumba.com/for-teachers"
                        className="c-nav-link w-nav-link"
                      >
                        {'For Teachers'}
                      </a>
                      <div className="c-animated-link_underline" />
                    </div>
                    <div className="c-animated-link_wrapper">
                      <a
                        href="https://www.papumba.com/about-us"
                        className="c-nav-link w-nav-link"
                      >
                        {'About Us'}
                      </a>
                      <div className="c-animated-link_underline" />
                    </div>
                    <div className="c-animated-link_wrapper">
                      <a
                        href="https://www.papumba.com/blog"
                        className="c-nav-link w-nav-link"
                      >
                        {'News'}
                      </a>
                      <div className="c-animated-link_underline" />
                    </div>
                  </div>
                  <a
                    data-w-id="5cedfc5b-824e-18e6-9551-82e79b0d6c2a"
                    href="https://get.papumba.com/"
                    target="_blank"
                    className="c-button cc-small c-desktop-hidden w-inline-block"
                  >
                    <div className="c-cta-label">{'Try it FREE'}</div>
                    <div className="c-cta-bg cc-orange" />
                  </a>
                  <div className="c-privacy-links">
                    <a
                      href="https://www.papumba.com/privacy-policy"
                      className="c-nav-link cc-privacy"
                    >
                      {'Privacy Policy'}
                    </a>
                    <a
                      href="https://www.papumba.com/terms-conditions"
                      className="c-nav-link cc-privacy"
                    >
                      {'Terms of use'}
                    </a>
                  </div>
                </div>
                <div className="c-cta-wrapper cc-nav">
                  <a
                    data-w-id="15310115-7311-daa2-3594-a03b663d28fd"
                    href="https://get.papumba.com/"
                    target="_blank"
                    className="c-button cc-small w-inline-block"
                  >
                    <div className="c-cta-label">{'Try it for free!'}</div>
                    <div className="c-cta-bg cc-orange" />
                  </a>
                  <div className="c-language-selector w-locales-list">
                    <div
                      data-hover="true"
                      data-delay="0"
                      data-w-id="6cb576c7-b06a-f51a-5f07-11231f7d465d"
                      className="c-language-dropdown w-dropdown"
                    >
                      <div className="c-language-dropdown_toggle w-dropdown-toggle">
                        <div className="c-toggle-globe-icon w-embed">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M2 12H22"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div
                          id="lan-value"
                          className="c-language-dropdown_toggle_label"
                        >
                          {'EN'}
                        </div>
                        <div className="c-language-dropdown_toggle_arrow w-embed">
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M6 9L12 15L18 9"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                      <nav className="c-language-dropdown_menu w-dropdown-list">
                        <div
                          role="list"
                          className="c-locale-list w-locales-items"
                        >
                          <div
                            role="listitem"
                            className="c-locale-item w-locales-item"
                          >
                            <div className="c-globe-icon w-embed">
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M2 12H22"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <a
                              href="https://www.papumba.com/"
                              aria-label="link"
                              hrefLang="en"
                              aria-current="page"
                              className="c-locale-item_link w--current"
                            >
                              {'EN'}
                            </a>
                            <div className="c-locale-item_circle" />
                          </div>
                        </div>
                      </nav>
                    </div>
                  </div>
                </div>
              </nav>
              <div className="c-nav_menu-button w-nav-button">
                <div className="c-nav_menu-button_wrapper">
                  <div className="c-hamburguer-line" />
                  <div className="c-hamburguer-line_2" />
                  <div className="c-hamburguer-line_3" />
                </div>
              </div>
            </div>
            <a
              data-w-id="e0f3a2f6-8c70-41ec-0138-029207d4c965"
              href="https://get.papumba.com/ice?couponId=WEB125"
              target="_blank"
              className="c-top-bar w-inline-block"
            >
              <div className="c-top-bar_content">
                {'New website! 🎉 Limited time offer '}
              </div>
              <img
                src="/showcase-assets/papumba-660b0d18d72c81681a39154d_group.png"
                loading="lazy"
                width="20.5"
                height="20.5"
                alt="arrow"
                className="c-top-bar_content_arrow"
              />
            </a>
          </div>
        </div>
        <a
          data-w-id="e0f3a2f6-8c70-41ec-0138-029207d4c965"
          href="https://get.papumba.com/ice?couponId=WEB125"
          target="_blank"
          className="c-top-bar w-inline-block"
        >
          <div className="c-top-bar_content">
            {'New website! 🎉 Limited time offer '}
          </div>
          <img
            src="/showcase-assets/papumba-660b0d18d72c81681a39154d_group.png"
            loading="lazy"
            width="20.5"
            height="20.5"
            alt="arrow"
            className="c-top-bar_content_arrow"
          />
        </a>
      </div>
    </div>
  );
}

function PapumbaHero() {
  return (
    <div
      id="shopify-section-papumba__hero"
      className="shopify-section papumba-hero"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-hero cc-home">
        <div className="c-container">
          <div className="c-home-hero">
            <div className="c-home-hero_header">
              <div className="c-title-wrapper cc-home-hero">
                <h1
                  className="c-title-1"
                  {...{ 'letters-slide-up': '', 'text-split': '' }}
                >
                  {'the fun learning app for kids'}
                </h1>
                <img
                  src="/showcase-assets/papumba-65d3e518872d30a3f859279b_heart.png"
                  loading="lazy"
                  width="136"
                  height="136"
                  alt="Heart"
                  className="c-home-hero_heart"
                />
              </div>
              <div
                className="c-sparkles cc-1"
                data-w-id="9be14b45-1980-bfc5-4145-aea7e2f96beb"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efdeaeb58a79124084f_sparkles_ancho.json"
                data-loop="1"
                data-direction="1"
                data-autoplay="1"
                data-is-ix2-target="0"
                data-renderer="svg"
                data-default-duration="2"
                data-duration="0"
                data-loading="eager"
              />
            </div>
            <div className="c-z1">
              <div
                data-w-id="d2e2d7e2-be47-bc2b-c67b-d812a7193018"
                style={
                  {
                    WebkitTransform:
                      'translate3d(0, 50px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(-6deg) skew(0, 0)',
                    MozTransform:
                      'translate3d(0, 50px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(-6deg) skew(0, 0)',
                    msTransform:
                      'translate3d(0, 50px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(-6deg) skew(0, 0)',
                    transform:
                      'translate3d(0, 50px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(-6deg) skew(0, 0)',
                    opacity: '0',
                  } as CSSProperties
                }
                className="c-text-1"
              >
                {'trusted by more than 10 million families'}
              </div>
            </div>
            <div
              data-w-id="3f913e24-9604-7e06-3626-05d55e423686"
              style={
                {
                  WebkitTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  MozTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  msTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  transform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  opacity: '0',
                } as CSSProperties
              }
              className="c-cta-wrapper cc-links"
            >
              <a
                data-w-id="c4804024-07ab-cdcc-335e-e98d1d02ba82"
                href="https://testerpapumba.onelink.me/KAzX/2oy4rnca"
                target="_blank"
                className="c-button cc-store w-inline-block"
              >
                <img
                  src="/showcase-assets/papumba-658dedfb44471300d9c372d6_group-370720.png"
                  loading="lazy"
                  width="136"
                  height="136"
                  alt="Store"
                  className="c-store-icon"
                />
                <div className="c-cta-bg" />
              </a>
              <a
                data-w-id="c4804024-07ab-cdcc-335e-e98d1d02ba82"
                href="https://testerpapumba.onelink.me/KAzX/2oy4rnca"
                target="_blank"
                className="c-button cc-store w-inline-block"
              >
                <img
                  src="/showcase-assets/papumba-658dee524d452c3f9cc615ee_group-370721.png"
                  loading="lazy"
                  width="136"
                  height="136"
                  alt="Store"
                  className="c-store-icon"
                />
                <div className="c-cta-bg" />
              </a>
            </div>
            <div
              data-w-id="3af15875-8840-67c4-a382-04fdb9891a58"
              style={
                {
                  WebkitTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  MozTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  msTransform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  transform:
                    'translate3d(0, 40px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                  opacity: '0',
                } as CSSProperties
              }
              className="c-text-3"
            >
              {'*EdTech Award Winners'}
            </div>
          </div>
          <div className="c-arrow-wrapper">
            <a
              href="#stats"
              aria-label="arrow"
              className="c-arrow-button cc-animated w-inline-block"
            >
              <div
                className="c-arrow-animation"
                data-w-id="f45ed890-3478-426c-1ace-598f57c63674"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65f73c3a84038dee30f19c10_animation---1710701587177.json"
                data-loop="1"
                data-direction="1"
                data-autoplay="1"
                data-is-ix2-target="0"
                data-renderer="svg"
                data-default-duration="3"
                data-duration="0"
                data-loading="eager"
              />
            </a>
          </div>
        </div>
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65fb7e3b5f7d56d0f2928400_hero-background.webp"
          loading="eager"
          alt="Hero image"
          className="c-hero_bg-image"
        />
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65fb811acfa7da7b9372e191_hero-1-.webp"
          loading="eager"
          alt="Hero image"
          className="c-hero_bg-image cc-mobile"
        />
        <div className="c-home-hero_coco-wrapper">
          <div
            className="c-coco-wave"
            data-w-id="507ef5d4-3b2c-e702-3bd8-892912d82be1"
            data-animation-type="lottie"
            data-src="/showcase-assets/papumba-65fb7e8af973ae42d0674fda_papumba_web_coco-waving.json"
            data-loop="1"
            data-direction="1"
            data-autoplay="1"
            data-is-ix2-target="0"
            data-renderer="svg"
            data-default-duration="11.24"
            data-duration="0"
            data-loading="eager"
          />
        </div>
      </section>
    </div>
  );
}

function PapumbaStats() {
  return (
    <div
      id="shopify-section-papumba__stats"
      className="shopify-section papumba-stats"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section
        id="stats"
        data-w-id="d9679e9d-d1f1-bbd4-9bc7-112a6044498e"
        className="c-section cc-home-stats"
      >
        <div className="c-home-stats_sticky">
          <div className="c-home-stat_wrapper">
            <div
              data-w-id="e6ee9fc1-b4c1-d1ec-cbe4-86e1253c5b75"
              className="c-home-stat-card"
            >
              <div
                data-w-id="38650c4d-cf8a-8c46-e712-fe388dd52790"
                data-is-ix2-target="1"
                className="c-home-stat-card_lottie"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efc8a974ab7c50e0efe_papumba_web_items_educational-activities.json"
                data-loop="0"
                data-direction="1"
                data-autoplay="0"
                data-renderer="svg"
                data-default-duration="10.04"
                data-duration="0"
                data-loading="eager"
              />
              <div className="c-title-wrapper cc-stat-card">
                <div className="c-subtitle-1">
                  {'500+ educational activities'}
                </div>
              </div>
            </div>
            <div
              data-w-id="58382379-118b-7808-90ea-e945e5d9161d"
              className="c-home-stat-card cc-2"
            >
              <div
                data-w-id="58382379-118b-7808-90ea-e945e5d9161e"
                data-is-ix2-target="1"
                className="c-home-stat-card_lottie"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efcb08b40206ebe66c5_papumba_web_items_safe-noads.json"
                data-loop="0"
                data-direction="1"
                data-autoplay="0"
                data-renderer="svg"
                data-default-duration="10.04"
                data-duration="0"
                data-loading="eager"
              />
              <div className="c-title-wrapper cc-stat-card">
                <div className="c-subtitle-1">
                  {'100% safe: no ads,'}
                  <br />
                  {'no in-app purchases'}
                </div>
              </div>
            </div>
            <div
              data-w-id="059e6b1a-3d9e-5eb6-731a-75ee45ec8cf4"
              className="c-home-stat-card cc-3"
            >
              <div
                data-w-id="059e6b1a-3d9e-5eb6-731a-75ee45ec8cf5"
                data-is-ix2-target="1"
                className="c-home-stat-card_lottie"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efcd4dd46e429043675_papumba_web_items_screentime-learning.json"
                data-loop="0"
                data-direction="1"
                data-autoplay="0"
                data-renderer="svg"
                data-default-duration="10.04"
                data-duration="0"
                data-loading="eager"
              />
              <div className="c-title-wrapper cc-stat-card">
                <div className="c-subtitle-1">
                  {'transform screentime into learning time'}
                </div>
              </div>
            </div>
          </div>
          <div className="c-arrow-wrapper cc-stats">
            <a
              href="#video-section"
              aria-label="arrow"
              className="c-arrow-button cc-animated w-inline-block"
            >
              <div
                className="c-arrow-animation"
                data-w-id="8554338f-9a64-7391-01dd-111f5df05f66"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65f73c3a84038dee30f19c10_animation---1710701587177.json"
                data-loop="1"
                data-direction="1"
                data-autoplay="1"
                data-is-ix2-target="0"
                data-renderer="svg"
                data-default-duration="3"
                data-duration="0"
                data-loading="eager"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function PapumbaVideo() {
  return (
    <div
      id="shopify-section-papumba__video"
      className="shopify-section papumba-video"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section
        id="video-section"
        data-w-id="d1fd0bb0-2f8e-8545-25d0-659b38e32255"
        className="c-section cc-home-video"
      >
        <div className="c-video-sticky">
          <a href="#" className="c-home-lightbox w-inline-block w-lightbox">
            <div
              data-poster-url="/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-poster-00001.jpg"
              data-video-urls="/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-transcode.mp4,/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-transcode.webm"
              data-autoplay="true"
              data-loop="true"
              data-wf-ignore="true"
              className="c-bg-video w-background-video w-background-video-atom"
            >
              <video
                id="dcb57dec-111c-1781-fd38-28b389e25559-video"
                autoPlay
                loop
                style={
                  {
                    backgroundImage:
                      'url(/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-poster-00001.jpg)',
                  } as CSSProperties
                }
                muted
                playsInline
                data-wf-ignore="true"
                data-object-fit="cover"
              >
                <source
                  src="/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-transcode.mp4"
                  data-wf-ignore="true"
                />
                <source
                  src="/showcase-assets/papumba-65f9c12f0d76b69645d4bde3_preview-corto-transcode.webm"
                  data-wf-ignore="true"
                />
              </video>
            </div>
            <div className="c-home-lightbox_overlay" />
            <img
              src="/showcase-assets/papumba-65edcd471202ecbfbbb2254d_play-circle.webp"
              loading="lazy"
              width="121"
              height="121"
              alt="Play icon"
              className="c-play-icon"
            />
            <script
              type="application/json"
              className="w-json"
              dangerouslySetInnerHTML={{
                __html: `{
  "items": [
    {
      "url": "https://player.vimeo.com/video/915721456?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1",
      "originalUrl": "https://player.vimeo.com/video/915721456?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1",
      "width": 940,
      "height": 529,
      "thumbnailUrl": "/showcase-assets/papumba-thumb.jpg",
      "html": "<iframe class=\\"embedly-embed\\" src=\\"//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fplayer.vimeo.com%2Fvideo%2F915721456%3Fapp_id%3D122963&dntp=1&display_name=Vimeo&url=https%3A%2F%2Fplayer.vimeo.com%2Fvideo%2F915721456&image=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F1802943571-c91ca3f1e1280a33c1dae01a336349b15a92062c1484e82c527d88835639c408-d_1280&key=c4e54deccf4d4ec997a64902e9a30300&autoplay=1&type=text%2Fhtml&schema=vimeo\\" width=\\"940\\" height=\\"529\\" scrolling=\\"no\\" title=\\"Vimeo embed\\" frameborder=\\"0\\" allow=\\"autoplay; fullscreen; encrypted-media; picture-in-picture;\\" allowfullscreen=\\"true\\"></iframe>",
      "type": "video"
    }
  ],
  "group": ""
}`,
              }}
            />
          </a>
          <img
            width="1600"
            height="900"
            src="/showcase-assets/papumba-65edcbb9ce43d3b1a6156732_video-section.webp"
            loading="lazy"
            alt="Background"
            className="c-video_cover"
          />
          <img
            width="1600"
            height="900"
            src="/showcase-assets/papumba-65f724b3d1f1b7688266da86_ipad-mini-8.3---1.webp"
            loading="lazy"
            alt="Background"
            className="c-video_cover cc-tablet"
          />
          <img
            width="1600"
            height="900"
            src="/showcase-assets/papumba-65fc77ac4220e9af7beef363_iphone-13-mini---2.png"
            loading="lazy"
            alt="Background"
            className="c-video_cover cc-mobile"
          />
        </div>
      </section>
    </div>
  );
}

function PapumbaAwards() {
  return (
    <div
      id="shopify-section-papumba__awards"
      className="shopify-section papumba-awards"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section
        data-w-id="9fb69b69-6e4d-4639-48ff-caaf6c1c4f92"
        className="c-section cc-awards"
      >
        <div className="c-awards_sticky">
          <div className="c-awards">
            <div className="c-container">
              <div className="c-awards-header">
                <h2
                  className="c-subtitle-1"
                  {...{ 'words-slide-up': '', 'text-split': '' }}
                >
                  {'Winner of the EdTech Cool Tool Awards'}
                </h2>
                <div className="c-awards-logos">
                  <img
                    src="/showcase-assets/papumba-658ee321c3878da2bd2219f2_edtech-cool-awards.webp"
                    loading="lazy"
                    style={{ opacity: '0' } as CSSProperties}
                    alt="Logo"
                    width="144.5"
                    height="144.5"
                    data-w-id="e32edb04-61e1-a656-3609-c83a1d7d382f"
                  />
                  <img
                    src="/showcase-assets/papumba-658ee321d741cb821b08ac19_kidscreen-awards.webp"
                    loading="lazy"
                    style={{ opacity: '0' } as CSSProperties}
                    alt="Logo"
                    width="118.5"
                    height="118.5"
                    data-w-id="d42131cd-b050-2665-73ef-01610c620204"
                  />
                  <img
                    src="/showcase-assets/papumba-658ee322c4c1c4b70cf1b7e7_image-46.webp"
                    loading="lazy"
                    style={{ opacity: '0' } as CSSProperties}
                    alt="Logo"
                    width="95.5"
                    height="95.5"
                    data-w-id="e1b1f2a8-0952-dfef-f8c2-f510e2ec0d05"
                  />
                  <img
                    src="/showcase-assets/papumba-658ee3218f2eb5a4c01f2a6d_parent-s-choice-awards.webp"
                    loading="lazy"
                    width="100.5"
                    height="100.5"
                    style={{ opacity: '0' } as CSSProperties}
                    alt="Logo"
                    data-w-id="5891e6b7-cb9b-062b-06cb-9cf5fad4a26b"
                  />
                </div>
              </div>
            </div>
            <div className="c-awards-logos cc-marquee-wrapper">
              <div className="c-awards-logos_marquee">
                <div className="c-awards-logos_marquee_content scroll">
                  <img
                    src="/showcase-assets/papumba-659b215ecbd8d0f44216d8b9_edtech-cool-awards.webp"
                    loading="lazy"
                    width="110"
                    height="110"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e20d886f0cb3e0be1_kidscreen-awards.webp"
                    loading="lazy"
                    width="83.5"
                    height="83.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215eb8aeee694eb5cf7b_image-46.webp"
                    loading="lazy"
                    width="67.5"
                    height="67.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e34f8cfe5323ef6b6_parent-s-choice-awards.webp"
                    loading="lazy"
                    width="70.5"
                    height="70.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215ecbd8d0f44216d8b9_edtech-cool-awards.webp"
                    loading="lazy"
                    width="110"
                    height="110"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e20d886f0cb3e0be1_kidscreen-awards.webp"
                    loading="lazy"
                    width="83.5"
                    height="83.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215eb8aeee694eb5cf7b_image-46.webp"
                    loading="lazy"
                    width="67.5"
                    height="67.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e34f8cfe5323ef6b6_parent-s-choice-awards.webp"
                    loading="lazy"
                    width="70.5"
                    height="70.5"
                    alt="Logo"
                  />
                </div>
                <div className="c-awards-logos_marquee_content scroll">
                  <img
                    src="/showcase-assets/papumba-659b215ecbd8d0f44216d8b9_edtech-cool-awards.webp"
                    loading="lazy"
                    width="110"
                    height="110"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e20d886f0cb3e0be1_kidscreen-awards.webp"
                    loading="lazy"
                    width="83.5"
                    height="83.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215eb8aeee694eb5cf7b_image-46.webp"
                    loading="lazy"
                    width="67.5"
                    height="67.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e34f8cfe5323ef6b6_parent-s-choice-awards.webp"
                    loading="lazy"
                    width="70.5"
                    height="70.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215ecbd8d0f44216d8b9_edtech-cool-awards.webp"
                    loading="lazy"
                    width="110"
                    height="110"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e20d886f0cb3e0be1_kidscreen-awards.webp"
                    loading="lazy"
                    width="83.5"
                    height="83.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215eb8aeee694eb5cf7b_image-46.webp"
                    loading="lazy"
                    width="67.5"
                    height="67.5"
                    alt="Logo"
                  />
                  <img
                    src="/showcase-assets/papumba-659b215e34f8cfe5323ef6b6_parent-s-choice-awards.webp"
                    loading="lazy"
                    width="70.5"
                    height="70.5"
                    alt="Logo"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="c-marquees-wrapper">
            <div className="c-marquees">
              <div className="c-marquee">
                <div className="c-marquee_content scroll">
                  <img
                    src="/showcase-assets/papumba-65edd3636ef1975f6b0d65d2_cover.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36ed931304595e4ade8_cover-2.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-65edd385502ff65f273a7818_cover-1-.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36e75042078db3414ff_cover-4.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36f3f61981a9455348a_cover-5.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                </div>
                <div className="c-marquee_content scroll">
                  <img
                    src="/showcase-assets/papumba-65edd3636ef1975f6b0d65d2_cover.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36ed931304595e4ade8_cover-2.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-65edd385502ff65f273a7818_cover-1-.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36e75042078db3414ff_cover-4.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36f3f61981a9455348a_cover-5.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                </div>
              </div>
              <div className="c-marquee">
                <div className="c-marquee_content scroll reverse">
                  <img
                    src="/showcase-assets/papumba-6599e36fbd649806f4b289b5_cover-6.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e370d0b9bf616d77385f_cover-7.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-65edd3b2d8b79ade042eebf5_card.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e37097095198121ffc64_cover-9.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36f2473ac6bf15520a7_cover-10.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                </div>
                <div className="c-marquee_content scroll reverse">
                  <img
                    src="/showcase-assets/papumba-6599e36fbd649806f4b289b5_cover-6.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e370d0b9bf616d77385f_cover-7.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-65edd3b2d8b79ade042eebf5_card.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e37097095198121ffc64_cover-9.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                  <img
                    src="/showcase-assets/papumba-6599e36f2473ac6bf15520a7_cover-10.webp"
                    loading="eager"
                    width="354"
                    height="354"
                    alt="marquee image"
                    className="c-marquee_image"
                  />
                </div>
              </div>
              <div className="c-marquee-embed w-embed" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PapumbaIpad() {
  return (
    <div
      id="shopify-section-papumba__ipad"
      className="shopify-section papumba-ipad"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-section cc-ipad-animation">
        <div className="c-container">
          <div
            data-w-id="344383c6-b933-923e-6c2a-0961e89ad78a"
            className="c-ipad-animation"
          >
            <div className="c-title-wrapper cc-ipad-animation">
              <div
                className="c-sparkles cc-4"
                data-w-id="30238f9c-a7b3-444e-5328-9f4e767fbf2a"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efd2fa40bcbec53be7b_sparkles_angosto.json"
                data-loop="1"
                data-direction="1"
                data-autoplay="1"
                data-is-ix2-target="0"
                data-renderer="svg"
                data-duration="0"
                data-loading="eager"
              />
              <div className="c-z1">
                <h2
                  className="c-title-4"
                  {...{ 'words-slide-up': '', 'text-split': '' }}
                >
                  {'where kids can foster their curiosity anytime, anywhere!'}
                </h2>
              </div>
            </div>
            <div className="c-ipad-wrapper">
              <div className="c-ipad-block">
                <div className="c-ipad_header">
                  <div className="c-ipad_header_card">
                    <img
                      src="/showcase-assets/papumba-658f0931ddddc68831504ba2_menu.webp"
                      loading="lazy"
                      width="287"
                      height="287"
                      alt="Tablet icon"
                    />
                    <div className="c-ipad_header_card_label">{'Play'}</div>
                  </div>
                  <div className="c-ipad_header_card">
                    <img
                      src="/showcase-assets/papumba-658f0d3ee0662d70d4627e01_menu.webp"
                      loading="lazy"
                      width="287"
                      height="287"
                      alt="Tablet icon"
                    />
                    <div className="c-ipad_header_card_label">{'Explore'}</div>
                  </div>
                  <div className="c-ipad_header_card">
                    <img
                      src="/showcase-assets/papumba-658f0d52cf5a7d093d8b4a1d_menu.webp"
                      loading="lazy"
                      width="287"
                      height="287"
                      alt="Tablet icon"
                    />
                    <div className="c-ipad_header_card_label">{'Listen'}</div>
                  </div>
                  <div className="c-ipad_header_card">
                    <img
                      src="/showcase-assets/papumba-658f0d6b437a6cdd4158d029_menu.webp"
                      loading="lazy"
                      width="287"
                      height="287"
                      alt="Tablet icon"
                    />
                    <div className="c-ipad_header_card_label">{'Read'}</div>
                  </div>
                </div>
                <div className="c-ipad">
                  <div className="c-ipad_wrapper">
                    <div className="c-ipad-cards_wrapper">
                      <img
                        src="/showcase-assets/papumba-658f0cee7aa90abd237d10e4_cards.webp"
                        loading="lazy"
                        width="821"
                        height="462"
                        alt="Cards"
                        className="c-ipad-cards"
                      />
                    </div>
                  </div>
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-658f07fee0662d70d45f6c84_splash.webp"
                    loading="lazy"
                    alt="Sky"
                    className="c-ipad-bg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PapumbaFeatures() {
  return (
    <div
      id="shopify-section-papumba__features"
      className="shopify-section papumba-features"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-section cc-ipads">
        <div className="c-container">
          <div
            data-w-id="656caf4c-ab19-dbad-1c91-04d8a12facb5"
            className="c-ipads"
          >
            <div className="c-ipads_block">
              <div className="c-ipads_col">
                <div
                  data-w-id="0c997c2d-99c1-ddf8-55d2-b5b76c8dd90a"
                  style={{ opacity: '0' } as CSSProperties}
                  className="c-ipads_content"
                >
                  <div className="c-ipads_content_img-wrapper">
                    <img
                      src="/showcase-assets/papumba-65dbc938a1ebd53e3c5ca62f_group-370726-2-.webp"
                      loading="eager"
                      alt="Coco"
                      width="400"
                      height="400"
                      className="c-ipads_content_img"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbc9591ff3fc615f235874_ellipse-218.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="528993d5-9236-a203-869d-dff0cc316d3c"
                      alt="Circle"
                      className="c-ipad_img-circle"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbc9591ff3fc615f235874_ellipse-218.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="bc22145d-99f6-9a9f-405a-b7d3c01318b0"
                      alt="Circle"
                      className="c-ipad_img-circle cc-2"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbc9591ff3fc615f235874_ellipse-218.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="e81d069e-a9af-5ecb-4d96-5995b5fcb32e"
                      alt="Circle"
                      className="c-ipad_img-circle cc-3"
                    />
                  </div>
                  <img
                    src="/showcase-assets/papumba-659b511d08197e3dee99525c_group-370719.webp"
                    loading="eager"
                    width="196.5"
                    height="196.5"
                    alt="Coco"
                    className="c-ipads_content_img cc-mobile"
                  />
                  <div className="c-text-1">
                    {
                      "From math and literacy to science and empathy, our games engage your child's intellect and emotional intelligence in a fun and interactive way."
                    }
                  </div>
                </div>
                <div
                  data-w-id="1785ba4e-89d4-62a1-da7d-b2312ebe6445"
                  style={{ opacity: '0' } as CSSProperties}
                  className="c-ipad_view-wrapper"
                >
                  <div className="c-ipad_view">
                    <div
                      data-poster-url="/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-poster-00001.jpg"
                      data-video-urls="/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-transcode.mp4,/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-transcode.webm"
                      data-autoplay="true"
                      data-loop="true"
                      data-wf-ignore="true"
                      className="c-ipad_view_bg-video w-background-video w-background-video-atom"
                    >
                      <video
                        id="09f16522-8c6a-96d5-66f5-bc52a18e6ecd-video"
                        autoPlay
                        loop
                        style={
                          {
                            backgroundImage:
                              'url(/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-poster-00001.jpg)',
                          } as CSSProperties
                        }
                        muted
                        playsInline
                        data-wf-ignore="true"
                        data-object-fit="cover"
                      >
                        <source
                          src="/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-transcode.mp4"
                          data-wf-ignore="true"
                        />
                        <source
                          src="/showcase-assets/papumba-65fb8326a8394bc6fa1f7c04_games-transcode.webm"
                          data-wf-ignore="true"
                        />
                      </video>
                    </div>
                  </div>
                </div>
                <img
                  src="/showcase-assets/papumba-658f2562c7b40fc641abff8c_group-370723.webp"
                  loading="eager"
                  width="734.5"
                  height="413"
                  alt="plane"
                  className="c-plane"
                />
              </div>
            </div>
            <div className="c-ipads_block cc-2">
              <div className="c-ipads_col">
                <div
                  data-w-id="a0196030-ca09-ed3d-be20-bd3215b98619"
                  style={{ opacity: '0' } as CSSProperties}
                  className="c-ipads_content"
                >
                  <div className="c-ipads_content_img-wrapper">
                    <img
                      src="/showcase-assets/papumba-65dbd4f05b4f3982d8bc3c67_group-370726-3-.webp"
                      loading="eager"
                      alt="Coco"
                      width="350"
                      height="350"
                      className="c-ipads_content_img cc-2"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbd519c5e12591dee46c7b_ellipse-218-1-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="460047ba-8206-f04e-645d-38f685317fad"
                      alt="Circle"
                      className="c-ipad_img-circle cc-4"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbd519c5e12591dee46c7b_ellipse-218-1-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="4ab37e31-82bd-2752-2d9e-b675aaf6478f"
                      alt="Circle"
                      className="c-ipad_img-circle cc-5"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbd519c5e12591dee46c7b_ellipse-218-1-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="df0cd7d3-dd62-3cc4-5f1f-702405c793f1"
                      alt="Circle"
                      className="c-ipad_img-circle cc-6"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbd519c5e12591dee46c7b_ellipse-218-1-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="5784cce8-4ff3-88e9-13de-9452d679c88c"
                      alt="Circle"
                      className="c-ipad_img-circle cc-7"
                    />
                  </div>
                  <img
                    src="/showcase-assets/papumba-65b540642534316ee1682997_group-370719-8-.webp"
                    loading="eager"
                    height="Auto"
                    alt="Explore"
                    width="214.5"
                    className="c-ipads_content_img cc-mobile"
                  />
                  <div className="c-text-1">
                    {
                      'Discover our extensive library of educational videos covering everything from fantastic animals to inspiring careers, relaxing yoga sessions, and more!'
                    }
                  </div>
                </div>
                <img
                  className="c-ipads_image cc-2"
                  src="/showcase-assets/papumba-658f1ac61c31c1ee98efa58b_group-370357.webp"
                  width="945"
                  height="532"
                  alt="Tablet"
                  style={{ opacity: '0' } as CSSProperties}
                  data-w-id="c0fb9579-6de8-6348-6be9-d9826e04be90"
                  loading="eager"
                />
              </div>
            </div>
            <div className="c-ipads_block cc-3">
              <div className="c-ipads_col cc-3">
                <div
                  data-w-id="2e0176b2-f043-974b-80ea-c230ac320b6c"
                  style={{ opacity: '0' } as CSSProperties}
                  className="c-ipads_content"
                >
                  <div className="c-ipads_content_img-wrapper">
                    <img
                      src="/showcase-assets/papumba-65dbe6fdd02fe53225b1bde0_group-370726-4-.webp"
                      loading="eager"
                      alt="Coco"
                      width="350"
                      height="350"
                      className="c-ipads_content_img cc-3"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbe725bcf25c5803b3a7ad_ellipse-218-2-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, -4rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, -4rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, -4rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, -4rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="09ea6dd2-f03e-6721-ec5e-a4419de7fe22"
                      alt="Circle"
                      className="c-ipad_img-circle cc-8"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbe725bcf25c5803b3a7ad_ellipse-218-2-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="acab4429-7858-fa43-6b32-f3a18f6dae4a"
                      alt="Circle"
                      className="c-ipad_img-circle cc-9"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbe725bcf25c5803b3a7ad_ellipse-218-2-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="2d43b5ee-1283-b71f-0471-b0f63580a032"
                      alt="Circle"
                      className="c-ipad_img-circle cc-10"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbe725bcf25c5803b3a7ad_ellipse-218-2-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="a13ac7ab-4e61-b54b-f91e-214833a6496c"
                      alt="Circle"
                      className="c-ipad_img-circle cc-11"
                    />
                  </div>
                  <img
                    src="/showcase-assets/papumba-65c2ad37a065ebf5988e2783_frame-370372.webp"
                    loading="eager"
                    width="191"
                    height="191"
                    alt="Coco"
                    className="c-ipads_content_img cc-mobile"
                  />
                  <div className="c-text-1">
                    {
                      'Our curated selection of bedtime stories inspire kiddos by promoting positive values and inspiring role models.'
                    }
                  </div>
                </div>
                <img
                  className="c-ipads_image cc-3"
                  src="/showcase-assets/papumba-658f1b65237aa7cdadaaee76_podcasts.webp"
                  width="945"
                  height="532"
                  alt="Tablet"
                  style={{ opacity: '0' } as CSSProperties}
                  data-w-id="5fab13a1-b0f6-0260-3a13-ce9c07720a66"
                  loading="eager"
                />
              </div>
              <img
                src="/showcase-assets/papumba-658f25efcd544e624590b440_moon-stars.webp"
                loading="lazy"
                width="421"
                height="237"
                alt="Stars"
                className="c-moon"
              />
            </div>
            <div className="c-ipads_block cc-4">
              <div className="c-ipads_col cc-4">
                <div
                  data-w-id="b313c44e-e49c-1ab9-3834-3424d93a41b4"
                  style={{ opacity: '0' } as CSSProperties}
                  className="c-ipads_content"
                >
                  <div className="c-ipads_content_img-wrapper">
                    <img
                      src="/showcase-assets/papumba-65c2acf050073ba9c2756851_group-370720.webp"
                      loading="eager"
                      alt="Coco"
                      width="400"
                      height="400"
                      className="c-ipads_content_img"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbec2b6055fbb14368c57c_ellipse-218-3-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="2164029c-030d-9bd5-9b23-59a97fd3df34"
                      alt="Circle"
                      className="c-ipad_img-circle cc-12"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbec2b6055fbb14368c57c_ellipse-218-3-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, -3rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, -3rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, -3rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, -3rem, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="1dc177b5-75dd-23be-7a96-b4225510eb4b"
                      alt="Circle"
                      className="c-ipad_img-circle cc-13"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbec2b6055fbb14368c57c_ellipse-218-3-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(1rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(1rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(1rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(1rem, 0, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="d5f3ddef-0fa4-b9a1-67a3-1a5037f47c3c"
                      alt="Circle"
                      className="c-ipad_img-circle cc-14"
                    />
                    <img
                      width="1600"
                      height="900"
                      src="/showcase-assets/papumba-65dbec2b6055fbb14368c57c_ellipse-218-3-.svg"
                      loading="lazy"
                      style={
                        {
                          WebkitTransform:
                            'translate3d(0, 0, 0) scale3d(1.5, 1.5, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          MozTransform:
                            'translate3d(0, 0, 0) scale3d(1.5, 1.5, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          msTransform:
                            'translate3d(0, 0, 0) scale3d(1.5, 1.5, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                          transform:
                            'translate3d(0, 0, 0) scale3d(1.5, 1.5, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)',
                        } as CSSProperties
                      }
                      data-w-id="e6881107-bda4-1703-ce50-f627678e90e0"
                      alt="Circle"
                      className="c-ipad_img-circle cc-15"
                    />
                  </div>
                  <img
                    src="/showcase-assets/papumba-662182146bbc404045175982_read.png"
                    loading="eager"
                    alt="Coco"
                    width="450"
                    height="253"
                    className="c-ipads_content_img cc-mobile"
                  />
                  <div className="c-text-1">
                    {
                      'When bedtime rolls around, explore our vast library of books. Thanks to AI, you can even write your own personalized bedtime stories.'
                    }
                  </div>
                </div>
                <img
                  className="c-ipads_image cc-4"
                  src="/showcase-assets/papumba-658f1c7b2af0468efd7313c4_group-370722.webp"
                  width="945"
                  height="532"
                  alt="Tablet"
                  style={{ opacity: '0' } as CSSProperties}
                  data-w-id="ef0faafe-6c25-133e-5964-ca1f23b5b272"
                  loading="eager"
                />
                <img
                  src="/showcase-assets/papumba-65c17b952f5f354e2d4df609_tablet-books.webp"
                  loading="eager"
                  alt="Tablet"
                  width="945"
                  height="532"
                  className="c-ipads_image cc-4 cc-mobile"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PapumbaTestimonials() {
  return (
    <div
      id="shopify-section-papumba__testimonials"
      className="shopify-section papumba-testimonials"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-section cc-testimonials">
        <div className="c-testimonials-slider">
          <div className="c-container">
            <div className="c-testimonials">
              <div className="c-testimonials_image-wrapper">
                <img
                  src="/showcase-assets/papumba-65c2ad812f85e4d85e223cce_illustration-text.webp"
                  loading="lazy"
                  alt="Testimonials"
                  width="946"
                  height="532"
                  className="c-testimonials_image"
                />
                <img
                  width="1600"
                  height="900"
                  src="/showcase-assets/papumba-65c2ae7e2478d249ed4d35c7_heading.webp"
                  loading="lazy"
                  alt="Testimonials"
                  className="c-testimonials_image cc-mobile"
                />
              </div>
              <div className="c-testimonials_slider">
                <div className="c-testimonial-card_slide">
                  <div className="c-testimonial-card">
                    <div className="c-testimonial-card_block">
                      <img
                        src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                        loading="lazy"
                        width="43.5"
                        height="43.5"
                        alt="quotes"
                        className="c-testimonial-card_quote"
                      />
                      <div className="c-testimonial-card_content">
                        <img
                          src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                          loading="lazy"
                          width="117.5"
                          height="117.5"
                          alt="Stars"
                          className="c-testimonial-card_stars"
                        />
                        <p className="c-text-1">
                          {
                            'This is my son’s favorite app! He’s been using it for a couple of years now. I love that the app is both educational and fun!'
                          }
                        </p>
                      </div>
                    </div>
                    <div className="c-testimonial-card_author">{'smc8888'}</div>
                  </div>
                </div>
                <div className="c-testimonial-card_slide">
                  <div className="c-testimonial-card">
                    <div className="c-testimonial-card_block">
                      <img
                        src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                        loading="lazy"
                        width="43.5"
                        height="43.5"
                        alt="quotes"
                        className="c-testimonial-card_quote"
                      />
                      <div className="c-testimonial-card_content">
                        <img
                          src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                          loading="lazy"
                          width="117.5"
                          height="117.5"
                          alt="Stars"
                          className="c-testimonial-card_stars"
                        />
                        <p className="c-text-1">
                          {
                            'An awesome easy to use app for young kids. Learning through play!'
                          }
                        </p>
                      </div>
                    </div>
                    <div className="c-testimonial-card_author">
                      {'OFMorgan'}
                    </div>
                  </div>
                </div>
                <div className="c-testimonial-card_slide">
                  <div className="c-testimonial-card">
                    <div className="c-testimonial-card_block">
                      <img
                        src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                        loading="lazy"
                        width="43.5"
                        height="43.5"
                        alt="quotes"
                        className="c-testimonial-card_quote"
                      />
                      <div className="c-testimonial-card_content">
                        <img
                          src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                          loading="lazy"
                          width="117.5"
                          height="117.5"
                          alt="Stars"
                          className="c-testimonial-card_stars"
                        />
                        <p className="c-text-1">
                          {
                            'This is my son’s favorite app! He’s been using it for a couple of years now. I love that the app is both educational and fun!'
                          }
                        </p>
                      </div>
                    </div>
                    <div className="c-testimonial-card_author">{'smc8888'}</div>
                  </div>
                </div>
                <div className="c-testimonial-card_slide">
                  <div className="c-testimonial-card">
                    <div className="c-testimonial-card_block">
                      <img
                        src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                        loading="lazy"
                        width="43.5"
                        height="43.5"
                        alt="quotes"
                        className="c-testimonial-card_quote"
                      />
                      <div className="c-testimonial-card_content">
                        <img
                          src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                          loading="lazy"
                          width="117.5"
                          height="117.5"
                          alt="Stars"
                          className="c-testimonial-card_stars"
                        />
                        <p className="c-text-1">{'The best Game ever.'}</p>
                      </div>
                    </div>
                    <div className="c-testimonial-card_author">
                      {'Amrita Singh'}
                    </div>
                  </div>
                </div>
                <div className="c-testimonial-card_slide">
                  <div className="c-testimonial-card">
                    <div className="c-testimonial-card_block">
                      <img
                        src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                        loading="lazy"
                        width="43.5"
                        height="43.5"
                        alt="quotes"
                        className="c-testimonial-card_quote"
                      />
                      <div className="c-testimonial-card_content">
                        <img
                          src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                          loading="lazy"
                          width="117.5"
                          height="117.5"
                          alt="Stars"
                          className="c-testimonial-card_stars"
                        />
                        <p className="c-text-1">
                          {
                            'My two-year-old daughter love this because cool she plearnseverything.'
                          }
                        </p>
                      </div>
                    </div>
                    <div className="c-testimonial-card_author">
                      {'Melody Wisk'}
                    </div>
                  </div>
                </div>
              </div>
              <img
                src="/showcase-assets/papumba-658f527660c313eea3fd4a57_group-370626.webp"
                loading="lazy"
                width="932"
                height="524"
                alt="Stars"
                className="c-stars-image"
              />
            </div>
          </div>
        </div>
        <div className="c-testimonials-marquee">
          <div className="c-title-wrapper cc-testimonials">
            <div className="c-z1">
              <h2 className="c-title-4">
                {'Trusted by families all around the world'}
              </h2>
            </div>
            <div
              className="c-sparkles cc-2"
              data-w-id="004e78d2-b3d0-5d0f-1a6f-ea0121612a2a"
              data-animation-type="lottie"
              data-src="/showcase-assets/papumba-65fa1efd2fa40bcbec53be7b_sparkles_angosto.json"
              data-loop="1"
              data-direction="1"
              data-autoplay="1"
              data-is-ix2-target="0"
              data-renderer="svg"
              data-duration="0"
              data-loading="eager"
            />
          </div>
          <div className="c-testimonials_image-wrapper">
            <div>
              <img
                src="/showcase-assets/papumba-65e91cc5e7bce12a3e87c3b2_group-370728.webp"
                loading="lazy"
                alt="Testimonials"
                width="946"
                height="532"
                className="c-testimonials_image"
              />
            </div>
            <img
              width="1600"
              height="900"
              src="/showcase-assets/papumba-65e91da32b46db203630711a_group-370727.webp"
              loading="lazy"
              alt="Testimonials"
              className="c-testimonials_image cc-mobile"
            />
          </div>
          <div className="c-testimonials_marquee-row">
            <div className="c-testimonials_marquee t-scroll">
              <div className="c-testimonial-card cc-green">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'This is my son’s favorite app! He’s been using it for a couple of years now. I love that the app is both educational and fun!'
                      }
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'smc8888'}</div>
              </div>
              <div className="c-testimonial-card">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'An awesome easy to use app for young kids. Learning through play!'
                      }
                      <br />
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'OFMorgan'}</div>
              </div>
              <div className="c-testimonial-card cc-lavender">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {'So pretty much the better game.'}
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'Mimoy Qoeh'}</div>
              </div>
              <div className="c-testimonial-card cc-green">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">{'The best Game ever.'}</p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">
                  {'Amrita Singh'}
                </div>
              </div>
              <div className="c-testimonial-card cc-red">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'My two-year-old daughter love this because cool she "plearnseverything".'
                      }
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'Melody Wisk'}</div>
              </div>
            </div>
            <div className="c-testimonials_marquee t-scroll">
              <div className="c-testimonial-card cc-green">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'This is my son’s favorite app! He’s been using it for a couple of years now. I love that the app is both educational and fun!'
                      }
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'smc8888'}</div>
              </div>
              <div className="c-testimonial-card">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'An awesome easy to use app for young kids. Learning through play!'
                      }
                      <br />
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'OFMorgan'}</div>
              </div>
              <div className="c-testimonial-card cc-lavender">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'This is my son’s favorite app! He’s been using it for a couple of years now. I love that the app is both educational and fun!'
                      }
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'smc8888'}</div>
              </div>
              <div className="c-testimonial-card cc-green">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">{'The best Game ever.'}</p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">
                  {'Amrita Singh'}
                </div>
              </div>
              <div className="c-testimonial-card cc-red">
                <div className="c-testimonial-card_block">
                  <img
                    src="/showcase-assets/papumba-658f527660c313eea3fd4a53_quotes.webp"
                    loading="lazy"
                    width="43.5"
                    height="43.5"
                    alt="quotes"
                    className="c-testimonial-card_quote"
                  />
                  <div className="c-testimonial-card_content">
                    <img
                      src="/showcase-assets/papumba-658f527660c313eea3fd4a55_stars.png"
                      loading="lazy"
                      width="117.5"
                      height="117.5"
                      alt="Stars"
                      className="c-testimonial-card_stars"
                    />
                    <p className="c-text-1">
                      {
                        'My two-year-old daughter love this because cool she plearnseverything.'
                      }
                    </p>
                  </div>
                </div>
                <div className="c-testimonial-card_author">{'Melody Wisk'}</div>
              </div>
            </div>
            <div className="c-marquee-embed w-embed" />
          </div>
        </div>
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65d691207e8be8ae90a7668e_cut-1-.webp"
          loading="lazy"
          alt="Clouds"
          className="c-clouds"
        />
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65d6a218786ef633704b3adb_cut-2-.webp"
          loading="lazy"
          alt="Clouds"
          className="c-clouds cc-mobile"
        />
      </section>
    </div>
  );
}

function PapumbaCoco() {
  return (
    <div
      id="shopify-section-papumba__coco"
      className="shopify-section papumba-coco"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-section cc-coco-running">
        <div
          className="c-coco-running-lottie"
          data-w-id="fafb65a6-4b36-c2f2-5c6e-6f288a540bcc"
          data-animation-type="lottie"
          data-src="/showcase-assets/papumba-66031d8defba3829ae5b09dd_cokiutos.json"
          data-loop="1"
          data-direction="1"
          data-autoplay="1"
          data-is-ix2-target="0"
          data-renderer="svg"
          data-default-duration="5"
          data-duration="0"
          data-loading="eager"
        />
      </section>
    </div>
  );
}

function PapumbaResources() {
  return (
    <div
      id="shopify-section-papumba__resources"
      className="shopify-section papumba-resources"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section
        id="access-to-parents-teachers"
        className="c-section cc-resources"
      >
        <div className="c-container">
          <div className="c-resources">
            <div className="c-title-wrapper cc-resources">
              <div
                data-w-id="b91f334f-f133-31db-a6af-535aaf44dd9d"
                style={{ opacity: '0' } as CSSProperties}
                className="c-z1"
              >
                <h2 className="c-title-4">
                  {'Access our library of learning resources'}
                </h2>
              </div>
              <div
                className="c-sparkles cc-6"
                data-w-id="539b0bb9-743c-2df6-fb2f-7502ce1c7c3b"
                data-animation-type="lottie"
                data-src="/showcase-assets/papumba-65fa1efd2fa40bcbec53be7b_sparkles_angosto.json"
                data-loop="1"
                data-direction="1"
                data-autoplay="1"
                data-is-ix2-target="0"
                data-renderer="svg"
                data-duration="0"
                data-loading="eager"
              />
            </div>
            <div className="c-resources-grid">
              <a
                id="w-node-_7d665ae8-0c56-c945-7043-c9421fd110f9-e8cad033"
                data-w-id="7d665ae8-0c56-c945-7043-c9421fd110f9"
                style={{ opacity: '0' } as CSSProperties}
                href="https://www.papumba.com/for-parents"
                className="c-resources-card w-inline-block"
              >
                <img
                  src="/showcase-assets/papumba-659008d49ed9885b8c5e66ac_rectangle-1497.webp"
                  loading="lazy"
                  width="619"
                  height="348"
                  alt="Parent with children"
                  className="c-resources-card_img"
                />
                <div className="c-resources-card_overlay" />
                <div className="c-resources-card_body">
                  <div className="c-title-wrapper cc-resources-card">
                    <h3 className="c-subtitle-1">{'Resources for Parents'}</h3>
                    <div className="c-resources-card_arrow">
                      <img
                        src="/showcase-assets/papumba-65d22dffccb2aa8ee0fdb8e7_group.webp"
                        loading="lazy"
                        width="48"
                        height="48"
                        alt="Arrow"
                        className="c-resources-card_arrow-img"
                      />
                    </div>
                  </div>
                  <p className="c-text-1">
                    {
                      'A curated collection of articles and printables to help you on your journey as a parent.'
                    }
                  </p>
                </div>
              </a>
              <a
                id="w-node-_39a5e71b-8a82-b89f-571a-f38c9b0e4848-e8cad033"
                data-w-id="39a5e71b-8a82-b89f-571a-f38c9b0e4848"
                style={{ opacity: '0' } as CSSProperties}
                href="https://www.papumba.com/for-teachers"
                className="c-resources-card w-inline-block"
              >
                <img
                  src="/showcase-assets/papumba-65900ac711f274f3b2f1b0e6_image-58.webp"
                  loading="lazy"
                  width="619"
                  height="348"
                  alt="Kids"
                  className="c-resources-card_img"
                />
                <div className="c-resources-card_overlay" />
                <div className="c-resources-card_body cc-large">
                  <div className="c-title-wrapper cc-resources-card">
                    <h3 className="c-subtitle-1">{'Resources for Teachers'}</h3>
                    <div className="c-resources-card_arrow cc-2">
                      <img
                        src="/showcase-assets/papumba-65d22dffccb2aa8ee0fdb8e7_group.webp"
                        loading="lazy"
                        width="48"
                        height="48"
                        alt="Arrow"
                        className="c-resources-card_arrow-img"
                      />
                    </div>
                  </div>
                  <p className="c-text-1">
                    {
                      'From books to educational games, we provide a vast library of lessons that complement your everyday teaching experience.'
                    }
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PapumbaReleases() {
  return (
    <div
      id="shopify-section-papumba__releases"
      className="shopify-section papumba-releases"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section id="access-to-resources" className="c-section cc-home-tabs">
        <div className="c-container">
          <div className="c-home-tabs">
            <div className="c-title-wrapper cc-home-tabs">
              <h2 className="c-title-4">{'New Releases'}</h2>
              <img
                src="/showcase-assets/papumba-6590386442ecf1f76a446db6_group-370725.webp"
                loading="lazy"
                width="534"
                height="300"
                alt="Stars"
                className="c-tabs-stars"
              />
            </div>
            <div
              data-current="Tab 1"
              data-easing="ease"
              data-duration-in="300"
              data-duration-out="100"
              className="c-tabs w-tabs"
            >
              <div className="c-tabs-menu w-tab-menu">
                <a
                  data-w-tab="Tab 1"
                  className="c-tab-link w-inline-block w-tab-link w--current"
                >
                  <div>{'01. Genius Tales'}</div>
                  <div className="c-tabs_timer-bar" />
                </a>
                <a
                  data-w-tab="Tab 2"
                  className="c-tab-link w-inline-block w-tab-link"
                >
                  <div>{'02. The One about...'}</div>
                  <div className="c-tabs_timer-bar" />
                </a>
                <a
                  data-w-tab="Tab 3"
                  className="c-tab-link w-inline-block w-tab-link"
                >
                  <div>{'03. Educational Videos'}</div>
                  <div className="c-tabs_timer-bar" />
                </a>
                <a
                  data-w-tab="Tab 4"
                  className="c-tab-link w-inline-block w-tab-link"
                >
                  <div className="c-tabs_timer-bar" />
                  <div>{'04. Educational Videos'}</div>
                </a>
              </div>
              <div className="c-tabs-content w-tab-content">
                <div data-w-tab="Tab 1" className="w-tab-pane w--tab-active">
                  <div className="c-tab-content">
                    <img
                      src="/showcase-assets/papumba-65903b04cc289cdec0ffec91_image.webp"
                      loading="lazy"
                      alt="Tab image"
                      width="1062"
                      height="597"
                      className="c-tab_image"
                    />
                    <div className="c-tab_image_overlay" />
                    <div className="c-tab_badge">
                      <img
                        src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                        loading="lazy"
                        width="35"
                        height="35"
                        alt="Book"
                        className="c-tab_badge_img"
                      />
                      <div>{'Read'}</div>
                    </div>
                    <div className="c-tab-body">
                      <div className="c-tab-wrapper">
                        <div className="c-title-4">{'Genius Tales'}</div>
                        <div className="c-text-1">
                          {
                            'Become the creator of your child’s favorite stories'
                          }
                        </div>
                      </div>
                      <a
                        data-w-id="3f711b6a-38be-8196-a652-a7204825dd70"
                        href="#"
                        className="c-button cc-icon w-inline-block"
                      >
                        <div className="c-cta-label">{'Read More'}</div>
                        <div className="c-diagonal-arrow w-embed">
                          <svg
                            width="34"
                            height="35"
                            viewBox="0 0 34 35"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.7461 21.8828L22.1102 11.5187"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L13.4323 10.8482"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L22.7807 20.1966"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="c-cta-bg cc-orange" />
                      </a>
                    </div>
                  </div>
                </div>
                <div data-w-tab="Tab 2" className="w-tab-pane">
                  <div className="c-tab-content">
                    <img
                      src="/showcase-assets/papumba-65903b04cc289cdec0ffec91_image.webp"
                      loading="lazy"
                      alt="Tab image"
                      width="1062"
                      height="597"
                      className="c-tab_image"
                    />
                    <div className="c-tab_image_overlay" />
                    <div className="c-tab_badge">
                      <img
                        src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                        loading="lazy"
                        width="35"
                        height="35"
                        alt="Book"
                        className="c-tab_badge_img"
                      />
                      <div>{'Read'}</div>
                    </div>
                    <div className="c-tab-body">
                      <div className="c-tab-wrapper">
                        <div className="c-title-4">{'Genius Tales'}</div>
                        <div className="c-text-1">
                          {
                            'Become the creator of your child’s favorite stories'
                          }
                        </div>
                      </div>
                      <a
                        data-w-id="3f711b6a-38be-8196-a652-a7204825dd70"
                        href="#"
                        className="c-button cc-icon w-inline-block"
                      >
                        <div className="c-cta-label">{'Read More'}</div>
                        <div className="c-diagonal-arrow w-embed">
                          <svg
                            width="34"
                            height="35"
                            viewBox="0 0 34 35"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.7461 21.8828L22.1102 11.5187"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L13.4323 10.8482"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L22.7807 20.1966"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="c-cta-bg cc-orange" />
                      </a>
                    </div>
                  </div>
                </div>
                <div data-w-tab="Tab 3" className="w-tab-pane">
                  <div className="c-tab-content">
                    <img
                      src="/showcase-assets/papumba-65903b04cc289cdec0ffec91_image.webp"
                      loading="lazy"
                      alt="Tab image"
                      width="1062"
                      height="597"
                      className="c-tab_image"
                    />
                    <div className="c-tab_image_overlay" />
                    <div className="c-tab_badge">
                      <img
                        src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                        loading="lazy"
                        width="35"
                        height="35"
                        alt="Book"
                        className="c-tab_badge_img"
                      />
                      <div>{'Read'}</div>
                    </div>
                    <div className="c-tab-body">
                      <div className="c-tab-wrapper">
                        <div className="c-title-4">{'Genius Tales'}</div>
                        <div className="c-text-1">
                          {
                            'Become the creator of your child’s favorite stories'
                          }
                        </div>
                      </div>
                      <a
                        data-w-id="3f711b6a-38be-8196-a652-a7204825dd70"
                        href="#"
                        className="c-button cc-icon w-inline-block"
                      >
                        <div className="c-cta-label">{'Read More'}</div>
                        <div className="c-diagonal-arrow w-embed">
                          <svg
                            width="34"
                            height="35"
                            viewBox="0 0 34 35"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.7461 21.8828L22.1102 11.5187"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L13.4323 10.8482"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L22.7807 20.1966"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="c-cta-bg cc-orange" />
                      </a>
                    </div>
                  </div>
                </div>
                <div data-w-tab="Tab 4" className="w-tab-pane">
                  <div className="c-tab-content">
                    <img
                      src="/showcase-assets/papumba-65903b04cc289cdec0ffec91_image.webp"
                      loading="lazy"
                      alt="Tab image"
                      width="1062"
                      height="597"
                      className="c-tab_image"
                    />
                    <div className="c-tab_image_overlay" />
                    <div className="c-tab_badge">
                      <img
                        src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                        loading="lazy"
                        width="35"
                        height="35"
                        alt="Book"
                        className="c-tab_badge_img"
                      />
                      <div>{'Read'}</div>
                    </div>
                    <div className="c-tab-body">
                      <div className="c-tab-wrapper">
                        <div className="c-title-4">{'Genius Tales'}</div>
                        <div className="c-text-1">
                          {
                            'Become the creator of your child’s favorite stories'
                          }
                        </div>
                      </div>
                      <a
                        data-w-id="3f711b6a-38be-8196-a652-a7204825dd70"
                        href="#"
                        className="c-button cc-icon w-inline-block"
                      >
                        <div className="c-cta-label">{'Read More'}</div>
                        <div className="c-diagonal-arrow w-embed">
                          <svg
                            width="34"
                            height="35"
                            viewBox="0 0 34 35"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.7461 21.8828L22.1102 11.5187"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L13.4323 10.8482"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M22.8164 10.8125L22.7807 20.1966"
                              stroke="currentColor"
                              strokeWidth="2.00397"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="c-cta-bg cc-orange" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              data-w-id="67e25012-9d5c-4d63-0e7b-df5857b9a000"
              className="c-tabs-trigger"
              {...{ 'auto-tabs': 'playing' }}
            />
            <div className="c-tabs-styles w-embed" />
            <div className="c-releases-slider">
              <div className="c-releases-slide">
                <div className="c-tab-content">
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-65a31787ff2f9a1e1d7177d3_rectangle-1535.webp"
                    loading="lazy"
                    alt="Tab image"
                    className="c-tab_image"
                  />
                  <div className="c-tab_image_overlay" />
                  <div className="c-tab_badge">
                    <img
                      src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                      loading="lazy"
                      width="35"
                      height="35"
                      alt="Book"
                      className="c-tab_badge_img"
                    />
                    <div>{'Read'}</div>
                  </div>
                  <div className="c-tab-body">
                    <div className="c-tab-wrapper">
                      <div className="c-title-4">{'Genius Tales'}</div>
                      <div className="c-text-1">
                        {'Become the creator of your child’s favorite stories'}
                      </div>
                    </div>
                    <a href="#" className="c-button cc-icon w-inline-block">
                      <div>{'Read More'}</div>
                      <div className="c-diagonal-arrow w-embed">
                        <svg
                          width="34"
                          height="35"
                          viewBox="0 0 34 35"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.7461 21.8828L22.1102 11.5187"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L13.4323 10.8482"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L22.7807 20.1966"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="c-releases-slide">
                <div className="c-tab-content">
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-65a31787ff2f9a1e1d7177d3_rectangle-1535.webp"
                    loading="lazy"
                    alt="Tab image"
                    className="c-tab_image"
                  />
                  <div className="c-tab_image_overlay" />
                  <div className="c-tab_badge">
                    <img
                      src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                      loading="lazy"
                      width="35"
                      height="35"
                      alt="Book"
                      className="c-tab_badge_img"
                    />
                    <div>{'Read'}</div>
                  </div>
                  <div className="c-tab-body">
                    <div className="c-tab-wrapper">
                      <div className="c-title-4">{'Genius Tales'}</div>
                      <div className="c-text-1">
                        {'Become the creator of your child’s favorite stories'}
                      </div>
                    </div>
                    <a href="#" className="c-button cc-icon w-inline-block">
                      <div>{'Read More'}</div>
                      <div className="c-diagonal-arrow w-embed">
                        <svg
                          width="34"
                          height="35"
                          viewBox="0 0 34 35"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.7461 21.8828L22.1102 11.5187"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L13.4323 10.8482"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L22.7807 20.1966"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="c-releases-slide">
                <div className="c-tab-content">
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-65a31787ff2f9a1e1d7177d3_rectangle-1535.webp"
                    loading="lazy"
                    alt="Tab image"
                    className="c-tab_image"
                  />
                  <div className="c-tab_image_overlay" />
                  <div className="c-tab_badge">
                    <img
                      src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                      loading="lazy"
                      width="35"
                      height="35"
                      alt="Book"
                      className="c-tab_badge_img"
                    />
                    <div>{'Read'}</div>
                  </div>
                  <div className="c-tab-body">
                    <div className="c-tab-wrapper">
                      <div className="c-title-4">{'Genius Tales'}</div>
                      <div className="c-text-1">
                        {'Become the creator of your child’s favorite stories'}
                      </div>
                    </div>
                    <a href="#" className="c-button cc-icon w-inline-block">
                      <div>{'Read More'}</div>
                      <div className="c-diagonal-arrow w-embed">
                        <svg
                          width="34"
                          height="35"
                          viewBox="0 0 34 35"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.7461 21.8828L22.1102 11.5187"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L13.4323 10.8482"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L22.7807 20.1966"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="c-releases-slide">
                <div className="c-tab-content">
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-65a31787ff2f9a1e1d7177d3_rectangle-1535.webp"
                    loading="lazy"
                    alt="Tab image"
                    className="c-tab_image"
                  />
                  <div className="c-tab_image_overlay" />
                  <div className="c-tab_badge">
                    <img
                      src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                      loading="lazy"
                      width="35"
                      height="35"
                      alt="Book"
                      className="c-tab_badge_img"
                    />
                    <div>{'Read'}</div>
                  </div>
                  <div className="c-tab-body">
                    <div className="c-tab-wrapper">
                      <div className="c-title-4">{'Genius Tales'}</div>
                      <div className="c-text-1">
                        {'Become the creator of your child’s favorite stories'}
                      </div>
                    </div>
                    <a href="#" className="c-button cc-icon w-inline-block">
                      <div>{'Read More'}</div>
                      <div className="c-diagonal-arrow w-embed">
                        <svg
                          width="34"
                          height="35"
                          viewBox="0 0 34 35"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.7461 21.8828L22.1102 11.5187"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L13.4323 10.8482"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L22.7807 20.1966"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="c-releases-slide">
                <div className="c-tab-content">
                  <img
                    width="1600"
                    height="900"
                    src="/showcase-assets/papumba-65a31787ff2f9a1e1d7177d3_rectangle-1535.webp"
                    loading="lazy"
                    alt="Tab image"
                    className="c-tab_image"
                  />
                  <div className="c-tab_image_overlay" />
                  <div className="c-tab_badge">
                    <img
                      src="/showcase-assets/papumba-65903bfecc289cdec0006c54_books.webp"
                      loading="lazy"
                      width="35"
                      height="35"
                      alt="Book"
                      className="c-tab_badge_img"
                    />
                    <div>{'Read'}</div>
                  </div>
                  <div className="c-tab-body">
                    <div className="c-tab-wrapper">
                      <div className="c-title-4">{'Genius Tales'}</div>
                      <div className="c-text-1">
                        {'Become the creator of your child’s favorite stories'}
                      </div>
                    </div>
                    <a href="#" className="c-button cc-icon w-inline-block">
                      <div>{'Read More'}</div>
                      <div className="c-diagonal-arrow w-embed">
                        <svg
                          width="34"
                          height="35"
                          viewBox="0 0 34 35"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M11.7461 21.8828L22.1102 11.5187"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L13.4323 10.8482"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22.8164 10.8125L22.7807 20.1966"
                            stroke="currentColor"
                            strokeWidth="2.00397"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65b66d1e4b8e99cd2d6afdec_1111.webp"
          loading="lazy"
          alt="Ellipse"
          className="c-ellipse"
        />
      </section>
    </div>
  );
}

function PapumbaCta() {
  return (
    <div
      id="shopify-section-papumba__cta"
      className="shopify-section papumba-cta"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <section className="c-section cc-get-papumba">
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65fb799bf51ebb38dfa49374_ellipse-91.webp"
          loading="lazy"
          alt="Ellipse"
          className="c-ellipse cc-top"
        />
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65b66d1e4b8e99cd2d6afdec_1111.webp"
          loading="lazy"
          alt="Ellipse"
          className="c-ellipse cc-mobile"
        />
        <div className="c-get-papumba">
          <div className="c-container">
            <div className="c-download">
              <div className="c-title-wrapper cc-download">
                <div className="c-join-papumba-header">
                  <div className="c-z1">
                    <h2 className="c-title-4">
                      {'Join '}
                      <span className="c-span-highlight">
                        {'millions of  families'}
                      </span>
                      {' having fun and learning  with Papumba!'}
                    </h2>
                  </div>
                  <div
                    className="c-sparkles cc-3"
                    data-w-id="f27b327b-20c8-b9f3-4fdb-71543185e694"
                    data-animation-type="lottie"
                    data-src="/showcase-assets/papumba-65fa1efd2fa40bcbec53be7b_sparkles_angosto.json"
                    data-loop="1"
                    data-direction="1"
                    data-autoplay="1"
                    data-is-ix2-target="0"
                    data-renderer="svg"
                    data-duration="0"
                    data-loading="eager"
                  />
                </div>
              </div>
              <div className="c-get-papumba_wrapper">
                <img
                  src="/showcase-assets/papumba-66feee0ce18cbb88fda3097d_qr-web-home-appsflyer.webp"
                  loading="lazy"
                  width="239"
                  height="239"
                  alt="QR"
                />
              </div>
              <div className="c-download_wrapper">
                <div className="c-text-wrapper cc-download">
                  <p className="c-text-1">
                    {'4.6 rating on Play Store and App Store'}
                    <br />
                    {'Over 10M downloads'}
                  </p>
                </div>
                <div className="c-cta-wrapper cc-download">
                  <a
                    data-w-id="c4804024-07ab-cdcc-335e-e98d1d02ba82"
                    href="https://testerpapumba.onelink.me/KAzX/2oy4rnca"
                    target="_blank"
                    className="c-button cc-store w-inline-block"
                  >
                    <img
                      src="/showcase-assets/papumba-658dedfb44471300d9c372d6_group-370720.png"
                      loading="lazy"
                      width="136"
                      height="136"
                      alt="Store"
                      className="c-store-icon"
                    />
                    <div className="c-cta-bg" />
                  </a>
                  <a
                    data-w-id="c4804024-07ab-cdcc-335e-e98d1d02ba82"
                    href="https://testerpapumba.onelink.me/KAzX/2oy4rnca"
                    target="_blank"
                    className="c-button cc-store w-inline-block"
                  >
                    <img
                      src="/showcase-assets/papumba-658dee524d452c3f9cc615ee_group-370721.png"
                      loading="lazy"
                      width="136"
                      height="136"
                      alt="Store"
                      className="c-store-icon"
                    />
                    <div className="c-cta-bg" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65b66fbf9938c72762a30098_bg-4--min.webp"
          loading="lazy"
          alt="Kids playing"
          className="c-get-papumba-bg"
        />
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65b674c03228c88b67329a11_bg-5-.webp"
          loading="lazy"
          alt="Kids playing"
          className="c-get-papumba-bg cc-mobile"
        />
      </section>
    </div>
  );
}

function PapumbaFooterGroupFooter() {
  return (
    <div
      id="shopify-section-papumba-footer-group__footer"
      className="shopify-section papumba-footer"
    >
      <link rel="stylesheet" href="/showcase-assets/papumba.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick.css" />
      <link rel="stylesheet" href="/showcase-assets/papumba-slick-theme.css" />
      <footer className="c-footer">
        <div className="c-footer_top">
          <div className="c-container">
            <div className="c-footer_top_wrapper">
              <div className="c-title-wrapper cc-footer">
                <h2 className="c-footer_label">{'It’s Papumba time!'}</h2>
              </div>
              <div className="c-footer_cols">
                <div className="c-footer_col_left">
                  <div className="c-subtitle-1">{'Follow us'}</div>
                  <div className="c-socials">
                    <a
                      aria-label="Social link"
                      href="https://www.instagram.com/papumba/"
                      target="_blank"
                      className="c-social-icon-link w-inline-block"
                    >
                      <img
                        width="1600"
                        height="900"
                        src="/showcase-assets/papumba-658f2a6db26b11084f37e5c7_instagram.svg"
                        loading="lazy"
                        alt="Social icon"
                        className="c-social-icon"
                      />
                    </a>
                    <a
                      aria-label="Social link"
                      href="https://open.spotify.com/show/5fMGWQ8UyHZ1DUXXdciU04"
                      target="_blank"
                      className="c-social-icon-link w-inline-block"
                    >
                      <img
                        width="1600"
                        height="900"
                        src="/showcase-assets/papumba-658f2a239f51f4557f490811_icons8-spotify-50-1.svg"
                        loading="lazy"
                        alt="Social icon"
                        className="c-social-icon"
                      />
                    </a>
                    <a
                      aria-label="Social link"
                      href="https://www.youtube.com/@Papumba"
                      target="_blank"
                      className="c-social-icon-link w-inline-block"
                    >
                      <img
                        width="1600"
                        height="900"
                        src="/showcase-assets/papumba-658f2a62d7d409840bb2402b_youtube.svg"
                        loading="lazy"
                        alt="Social icon"
                        className="c-social-icon"
                      />
                    </a>
                    <a
                      aria-label="Social link"
                      href="https://www.linkedin.com/company/papumba/"
                      target="_blank"
                      className="c-social-icon-link w-inline-block"
                    >
                      <img
                        width="1600"
                        height="900"
                        src="/showcase-assets/papumba-658f2a44d4ddcb4f4d2b0ce9_linkedin-1.svg"
                        loading="lazy"
                        alt="Social icon"
                        className="c-social-icon"
                      />
                    </a>
                  </div>
                </div>
                <div className="c-footer_col_right">
                  <div className="c-footer_links-col">
                    <a
                      href="https://www.papumba.com/about-us"
                      className="c-footer_link"
                    >
                      {'About Us'}
                    </a>
                    <a
                      href="https://www.papumba.com/for-parents"
                      className="c-footer_link c-hidden"
                    >
                      {'For Parents'}
                    </a>
                    <a
                      href="https://www.papumba.com/for-teachers"
                      className="c-footer_link c-hidden"
                    >
                      {'For Teachers'}
                    </a>
                    <a
                      href="https://www.papumba.com/blog"
                      className="c-footer_link"
                    >
                      {'News'}
                    </a>
                    <a
                      href="https://www.papumba.com/delete-account"
                      className="c-footer_link"
                    >
                      {'Delete account'}
                    </a>
                  </div>
                  <div className="c-footer_links-col cc-mobile-hide">
                    <a
                      href="https://help.papumba.com/"
                      className="c-footer_link"
                      target="_blank"
                    >
                      {'Help Center'}
                    </a>
                    <a
                      href="https://www.papumba.com/contact-us"
                      className="c-footer_link"
                    >
                      {'Contact Us'}
                    </a>
                    <a
                      href="https://billing.stripe.com/p/login/4gw4ki1NQdEs81y3cc"
                      className="c-footer_link"
                      target="_blank"
                    >
                      {'Manage My Plan'}
                    </a>
                  </div>
                  <div className="c-footer_links-col cc-mobile-hide">
                    <a
                      href="https://www.papumba.com/gift"
                      className="c-footer_link"
                    >
                      {'Gift'}
                    </a>
                    <a
                      href="https://www.papumba.com/terms-conditions"
                      className="c-footer_link"
                    >
                      {'Terms of Use'}
                    </a>
                    <a
                      href="https://www.papumba.com/privacy-policy"
                      className="c-footer_link"
                    >
                      {'Privacy Policy'}
                    </a>
                  </div>
                  <div className="c-footer_links-col cc-mobile">
                    <a href="#" className="c-footer_link cc-hide">
                      {'Help Center'}
                    </a>
                    <a
                      href="https://www.papumba.com/contact-us"
                      className="c-footer_link"
                    >
                      {'Contact us'}
                    </a>
                    <a href="#" className="c-footer_link" target="_blank">
                      {'Manage my plan'}
                    </a>
                    <a
                      href="https://www.papumba.com/privacy-policy"
                      className="c-footer_link"
                    >
                      {'Privacy Policy'}
                    </a>
                    <a
                      href="https://www.papumba.com/terms-conditions"
                      className="c-footer_link"
                    >
                      {'Terms of Use'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="c-footer_kids"
            data-w-id="6423f878-08eb-cc71-1fa9-868ed800530e"
            data-animation-type="lottie"
            data-src="/showcase-assets/papumba-65fb7335fc2b6f5e088b56aa_papumba_web_characters-waving.json"
            data-loop="1"
            data-direction="1"
            data-autoplay="1"
            data-is-ix2-target="0"
            data-renderer="svg"
            data-default-duration="40"
            data-duration="0"
            data-loading="eager"
          />
          <img
            width="1600"
            height="900"
            src="/showcase-assets/papumba-65fb7676fc2b6f5e088e311a_group-370728-1-.webp"
            loading="lazy"
            alt="Grass"
            className="c-footer_kids cc-mobile"
          />
        </div>
        <div className="c-footer_bottom">
          <img
            src="/showcase-assets/papumba-658ccd191e1e1d5bf3bad0be_logo.png"
            loading="lazy"
            width="165"
            height="165"
            alt="Logo"
            className="c-footer_logo"
          />
          <div
            id="w-node-fdcd841c-1a6c-babf-b83a-4982b01d9b47-b01d9b1a"
            className="c-papumba-signature"
          >
            <div>{'Made with'}</div>
            <img
              src="/showcase-assets/papumba-658cce2897589af28f9d6209_heart-filled.png"
              loading="lazy"
              width="51"
              height="51"
              alt="Heart"
              className="c-heart"
            />
            <div>{'by Papumba'}</div>
          </div>
          <div className="w-embed w-script">
            <div id="ksp-seals" />
          </div>
        </div>
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-658ccd58ece0e1677d98e4e5_frame-370927.webp"
          loading="lazy"
          alt="footer bg"
          className="c-footer_bg"
        />
        <img
          width="1600"
          height="900"
          src="/showcase-assets/papumba-65bfcad102bd16dc4494b6d7_bg-8-.webp"
          loading="lazy"
          alt="footer bg"
          className="c-footer_bg cc-mobile"
        />
        <a href="#top" className="c-arrow-button cc-footer w-inline-block">
          <div className="w-embed">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.959 29.3066L17.959 8.37308"
                stroke="currentColor"
                strokeWidth="2.21144"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.957 6.94336L8.51602 16.4564"
                stroke="currentColor"
                strokeWidth="2.21144"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.957 6.94336L27.398 16.4565"
                stroke="currentColor"
                strokeWidth="2.21144"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </a>
      </footer>
      <div className="fs-cc-banner_component" {...{ 'fs-cc': 'banner' }}>
        <div className="fs-cc-banner_container">
          <div className="fs-cc-content">
            <img
              src="/showcase-assets/papumba-65905ac95c6a685e7164f9ad_illustration.webp"
              loading="lazy"
              width="141"
              height="141"
              alt="Cookie"
              className="fs-cc-cookies-img"
            />
            <div className="fs-cc-col">
              <div className="c-subtitle-2">{'Cookies'}</div>
              <div className="fs-cc-banner_text">
                {
                  'We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.'
                }
              </div>
            </div>
          </div>
          <div className="fs-cc-banner_buttons-wrapper">
            <a
              href="#"
              className="fs-cc-banner_button fs-cc-button-alt w-button"
              {...{ 'fs-cc': 'deny' }}
            >
              {'Reject all'}
            </a>
            <a
              href="#"
              className="fs-cc-banner_button w-button"
              {...{ 'fs-cc': 'allow' }}
            >
              {'Accept all'}
            </a>
          </div>
        </div>
        <div className="fs-cc-banner_trigger" {...{ 'fs-cc': 'interaction' }} />
      </div>
    </div>
  );
}
