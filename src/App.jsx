import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import PalayokIcon from './components/PalayokIcon';
import PhoneFrame from './components/PhoneFrame';
import KusinaWorkbench from './components/KusinaWorkbench';
import LightboxModal from './components/LightboxModal';
import {
  ALL_SCREENSHOTS,
  SCREENSHOTS,
  SETTINGS_LIST,
  STARTER_RECORDS,
} from './data/appData';
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_SIZE_LABEL, APP_VERSION } from './config';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filmstripScroll, setFilmstripScroll] = useState({ left: false, right: true });

  const containerRef = useRef(null);
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);
  const filmstripRef = useRef(null);
  const filmstripTrackRef = useRef(null);
  const filmstripTriggerRef = useRef(null);

  const updateFilmstripScroll = useCallback(() => {
    const trigger = filmstripTriggerRef.current;
    if (trigger) {
      const nextLeft = trigger.progress > 0.01;
      const nextRight = trigger.progress < 0.99;
      setFilmstripScroll((prev) =>
        prev.left === nextLeft && prev.right === nextRight
          ? prev
          : { left: nextLeft, right: nextRight }
      );
      return;
    }

    const el = filmstripRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const nextLeft = el.scrollLeft > 4;
    const nextRight = maxScroll - el.scrollLeft > 4;
    setFilmstripScroll((prev) =>
      prev.left === nextLeft && prev.right === nextRight
        ? prev
        : { left: nextLeft, right: nextRight }
    );
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 900px)',
          isMobile: '(max-width: 899px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;
          if (reduceMotion) return undefined;

          let cancelled = false;
          let refreshTimer = 0;
          let refreshRaf = 0;

          const scheduleRefresh = () => {
            if (cancelled) return;
            window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => {
              if (cancelled) return;
              window.cancelAnimationFrame(refreshRaf);
              refreshRaf = window.requestAnimationFrame(() => {
                if (!cancelled) {
                  ScrollTrigger.refresh();
                }
              });
            }, 120);
          };

          const peekPhone = containerRef.current?.querySelector('#top .hero-phone-peek');
          const filmstripEl = filmstripRef.current;
          const filmstripTrackEl = filmstripTrackRef.current;

          peekPhone?.classList.add('is-revealing');

          // 1. Hero opening — gentle above-the-fold stagger on load
          const heroTl = gsap.timeline({
            defaults: { duration: 0.72, ease: 'power3.out' },
            onComplete: () => {
              peekPhone?.classList.remove('is-revealing');
            },
          });

          heroTl
            .addLabel('copy', 0.04)
            .from(
              '#top .hero-title',
              {
                autoAlpha: 0,
                y: 20,
                clearProps: 'transform,opacity,visibility',
              },
              'copy'
            )
            .from(
              '#top .hero-lead',
              {
                autoAlpha: 0,
                y: 16,
                duration: 0.64,
                clearProps: 'transform,opacity,visibility',
              },
              'copy+=0.1'
            )
            .from(
              '#top .hero-actions > a',
              {
                autoAlpha: 0,
                y: 14,
                duration: 0.58,
                stagger: 0.09,
                clearProps: 'transform,opacity,visibility',
              },
              'copy+=0.2'
            )
            .from(
              '#top .hero-facts',
              {
                autoAlpha: 0,
                y: 10,
                duration: 0.54,
                clearProps: 'transform,opacity,visibility',
              },
              'copy+=0.32'
            )
            .addLabel('phones', 'copy+=0.14')
            .from(
              '#top .hero-phone-main',
              {
                autoAlpha: 0,
                y: 24,
                scale: 0.975,
                duration: 0.82,
                clearProps: 'transform,opacity,visibility',
              },
              'phones'
            )
            .from(
              '#top .hero-phone-peek',
              {
                autoAlpha: 0,
                y: 28,
                x: 10,
                scale: 0.965,
                duration: 0.85,
                clearProps: 'transform,opacity,visibility',
              },
              'phones+=0.12'
            );

          // 1b. Hero subtle vertical parallax offset on inner phone wrappers (desktop only)
          if (isDesktop) {
            const heroParallaxTl = gsap.timeline({
              scrollTrigger: {
                trigger: '#top',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            });

            heroParallaxTl
              .to('#top .hero-phone-parallax-main', { y: -20, ease: 'none' }, 0)
              .to('#top .hero-phone-parallax-peek', { y: 24, ease: 'none' }, 0);
          }

          // 2. Offline by default — subtle scroll reveal (top-to-bottom order)
          const offlineTl = gsap.timeline({
            defaults: { duration: 0.68, ease: 'power3.out' },
            scrollTrigger: {
              trigger: '.offline-section',
              start: 'top 85%',
              once: true,
            },
          });

          offlineTl
            .from('.offline-section .story-heading', {
              autoAlpha: 0,
              y: 18,
              clearProps: 'transform,opacity,visibility',
            })
            .from(
              '.offline-section .story-copy',
              {
                autoAlpha: 0,
                y: 14,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.1'
            );

          // 3. 9-screen gallery filmstrip items — crisp reveal on enter
          const galleryTl = gsap.timeline({
            defaults: { duration: 0.62, ease: 'power2.out' },
            scrollTrigger: {
              trigger: '.contact-strip-wrap',
              start: 'top 85%',
              once: true,
            },
          });

          galleryTl
            .from('.contact-strip-header', {
              autoAlpha: 0,
              y: 14,
              clearProps: 'transform,opacity,visibility',
            })
            .from(
              '.screen-filmstrip-item',
              {
                autoAlpha: 0,
                y: 18,
                scale: 0.98,
                stagger: 0.055,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.1'
            );

          // 3b. 9-screen gallery horizontal scroll-scrub (desktop only; pinned wrapper stays static)
          if (isDesktop && filmstripEl && filmstripTrackEl) {
            filmstripEl.scrollLeft = 0;
            filmstripEl.classList.add('is-scroll-scrubbed');

            const getFilmstripDistance = () => {
              const styles = window.getComputedStyle(filmstripEl);
              const padX =
                (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0);
              return Math.max(0, filmstripTrackEl.scrollWidth - (filmstripEl.clientWidth - padX));
            };

            const syncScrubControls = (self) => {
              const nextLeft = self.progress > 0.01;
              const nextRight = self.progress < 0.99;
              setFilmstripScroll((prev) =>
                prev.left === nextLeft && prev.right === nextRight
                  ? prev
                  : { left: nextLeft, right: nextRight }
              );
            };

            const filmstripScrubTl = gsap.timeline({
              scrollTrigger: {
                trigger: '.contact-strip-wrap',
                start: 'center center',
                end: () => `+=${Math.max(Math.round(getFilmstripDistance() * 1.15), 320)}`,
                pin: true,
                pinSpacing: true,
                scrub: 0.75,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: syncScrubControls,
                onRefresh: syncScrubControls,
              },
            });

            filmstripScrubTl.to(filmstripTrackEl, {
              x: () => -getFilmstripDistance(),
              ease: 'none',
            });

            filmstripTriggerRef.current = filmstripScrubTl.scrollTrigger;
            syncScrubControls(filmstripScrubTl.scrollTrigger);
          }

          // 4. Install closing slab & sideload steps
          const installTl = gsap.timeline({
            defaults: { duration: 0.68, ease: 'power3.out' },
            scrollTrigger: {
              trigger: '#install',
              start: 'top 85%',
              once: true,
            },
          });

          installTl
            .addLabel('slab', 0)
            .from(
              '#install .install-slab',
              {
                autoAlpha: 0,
                y: 20,
                scale: 0.988,
                duration: 0.74,
                clearProps: 'transform,opacity,visibility',
              },
              'slab'
            )
            .from(
              '#install .install-main',
              {
                autoAlpha: 0,
                y: 14,
                duration: 0.6,
                clearProps: 'transform,opacity,visibility',
              },
              'slab+=0.14'
            )
            .from(
              '#install .install-guide-title, #install .install-step-item',
              {
                autoAlpha: 0,
                y: 12,
                duration: 0.54,
                stagger: 0.07,
                clearProps: 'transform,opacity,visibility',
              },
              'slab+=0.2'
            );

          // Refresh ScrollTrigger once pending images and fonts settle (debounced)
          const images = Array.from(containerRef.current?.querySelectorAll('img') ?? []);
          const pendingImages = images.filter((img) => !img.complete);
          pendingImages.forEach((img) => {
            img.addEventListener('load', scheduleRefresh, { once: true });
            img.addEventListener('error', scheduleRefresh, { once: true });
          });

          const onWindowLoad = () => scheduleRefresh();
          if (document.readyState !== 'complete') {
            window.addEventListener('load', onWindowLoad, { once: true });
          }

          document.fonts?.ready.then(scheduleRefresh);

          return () => {
            cancelled = true;
            window.clearTimeout(refreshTimer);
            window.cancelAnimationFrame(refreshRaf);
            pendingImages.forEach((img) => {
              img.removeEventListener('load', scheduleRefresh);
              img.removeEventListener('error', scheduleRefresh);
            });
            window.removeEventListener('load', onWindowLoad);
            peekPhone?.classList.remove('is-revealing');
            filmstripEl?.classList.remove('is-scroll-scrubbed');
            filmstripTriggerRef.current = null;
            updateFilmstripScroll();
          };
        },
        containerRef
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const onFocusIn = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [menuOpen]);

  useEffect(() => {
    updateFilmstripScroll();
    window.addEventListener('resize', updateFilmstripScroll);
    return () => window.removeEventListener('resize', updateFilmstripScroll);
  }, [updateFilmstripScroll]);

  const handleScrollFilmstrip = useCallback((direction) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trigger = filmstripTriggerRef.current;

    if (trigger) {
      const range = trigger.end - trigger.start;
      if (range > 0) {
        const step = Math.max(range / 3, 240);
        const clampedBase = Math.min(Math.max(window.scrollY, trigger.start), trigger.end);
        const targetY = Math.min(
          Math.max(clampedBase + direction * step, trigger.start),
          trigger.end
        );
        window.scrollTo({
          top: targetY,
          behavior: reduced ? 'auto' : 'smooth',
        });
        return;
      }
    }

    const el = filmstripRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 368,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, []);

  const handleOpenScreenshot = useCallback((screenshot) => {
    const idx = ALL_SCREENSHOTS.findIndex((item) => item.id === screenshot.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <main id="main-content" ref={containerRef}>
        {/* Section 1: Opening */}
        <section id="top" className="hero-opening" aria-labelledby="page-title">
          <nav className="hero-nav" ref={navRef} aria-label="Primary navigation">
            <a href="#top" rel="home" className="hero-brand" onClick={() => setMenuOpen(false)}>
              <PalayokIcon size={28} animated={false} />
              <span>Lutong Bahay</span>
            </a>

            <div className="hero-nav-links">
              <a href="#kitchen-demo">Demo</a>
              <a href="#screens">Screens</a>
              <a href="#install">Install</a>
            </div>

            <button
              ref={menuToggleRef}
              type="button"
              className="menu-mobile-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>Menu</span>
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>

            {menuOpen ? (
              <div id="mobile-nav-panel" className="menu-mobile-panel">
                <a href="#kitchen-demo" onClick={() => setMenuOpen(false)}>
                  Demo
                </a>
                <a href="#screens" onClick={() => setMenuOpen(false)}>
                  Screens
                </a>
                <a href="#install" onClick={() => setMenuOpen(false)}>
                  Install
                </a>
              </div>
            ) : null}
          </nav>

          <div className="hero-grid">
            <div className="hero-copy">
              <h1 id="page-title" className="hero-title">
                Lutong Bahay
              </h1>
              <p className="hero-lead">
                Offline Filipino recipe inventory for Android. Decide dinner with Anong Ulam, track
                cooking steps live beside the stove, and send missing ingredients straight to your
                Palengke List.
              </p>
              <div className="hero-actions">
                <a href="#install" className="ts-button">
                  Download Android APK
                </a>
                <a href="#kitchen-demo" className="text-link">
                  Try the live demo
                </a>
              </div>
              <ul className="hero-facts" aria-label="Release details">
                <li>
                  <strong>100% offline</strong> SQLite storage
                </li>
                <li>
                  <strong>{APP_VERSION}</strong> · {APK_SIZE_LABEL} APK
                </li>
                <li>
                  <strong>No account</strong> · No ads
                </li>
              </ul>
            </div>

            <div className="hero-stage">
              <div className="hero-phones">
                <div className="hero-phone-main">
                  <div className="hero-phone-parallax hero-phone-parallax-main">
                    <PhoneFrame
                      screenshot={SCREENSHOTS.inventory}
                      onOpen={handleOpenScreenshot}
                      priority
                    />
                  </div>
                </div>
                <div className="hero-phone-peek">
                  <div className="hero-phone-parallax hero-phone-parallax-peek">
                    <PhoneFrame
                      screenshot={SCREENSHOTS.randomizerResult}
                      onOpen={handleOpenScreenshot}
                      priority
                      sizes="(max-width: 860px) 180px, 220px"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sections 2–8: Editorial 1280px Hairline Spine */}
        <div className="story-flow">
          <section className="story-section offline-section" aria-labelledby="scope-heading">
            <div className="story-split-head">
              <h2 id="scope-heading" className="story-heading">
                Offline by default
              </h2>
              <p className="story-copy">
                Every recipe, dish photo, ingredient checkmark, and market item lives in local
                SQLite storage on your Android phone. Open your collection beside the stove or
                inside a crowded palengke with no signal and no account.
              </p>
            </div>
          </section>

          <section id="kitchen-demo" className="story-section" aria-labelledby="demo-heading">
            <div className="story-split-head">
              <h2 id="demo-heading" className="story-heading">
                Decide, cook, and shop in one flow
              </h2>
              <div className="story-inline-action">
                <p className="story-copy">
                  Interactive web preview using the three starter dishes shown in the Android app.
                  In the APK, every dish you add joins the same Anong Ulam pool and Palengke sync.
                </p>
                <a href="#install" className="text-link">
                  Get the offline APK ({APK_SIZE_LABEL})
                </a>
              </div>
            </div>
            <KusinaWorkbench />
          </section>

          <section
            id="anong-ulam-screens"
            className="story-section"
            aria-labelledby="records-heading"
          >
            <div className="story-editorial">
              <div className="story-sticky-col">
                <h2 id="records-heading" className="story-heading">
                  Three starter dishes ready on install
                </h2>
                <p className="story-copy">
                  Narrow by All, Ulam, Sabaw, Merienda, or Panghimagas in the Anong Ulam? sheet,
                  then roll a dish and jump straight into Cook This or shuffle again.
                </p>
                <div className="recipe-table-wrap">
                  <table className="recipe-table">
                    <thead>
                      <tr>
                        <th scope="col">Dish</th>
                        <th scope="col">Category</th>
                        <th scope="col">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {STARTER_RECORDS.map((row) => (
                        <tr key={row.dish}>
                          <td>{row.dish}</td>
                          <td>
                            <span className={`dish-tag ${row.category.toLowerCase()}`}>
                              {row.category}
                            </span>
                          </td>
                          <td>{row.timing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="story-stage">
                <div className="story-phone-duo">
                  <figure className="screen-figure">
                    <PhoneFrame
                      screenshot={SCREENSHOTS.randomizerPrompt}
                      onOpen={handleOpenScreenshot}
                    />
                    <figcaption>
                      <strong>Anong Ulam? filter sheet.</strong> Choose a category before tapping
                      Pick for Me.
                    </figcaption>
                  </figure>

                  <figure className="screen-figure">
                    <PhoneFrame
                      screenshot={SCREENSHOTS.randomizerResult}
                      onOpen={handleOpenScreenshot}
                    />
                    <figcaption>
                      <strong>Rolled dinner pick.</strong> Chicken Adobo opens with 55 min total
                      time and{'\u00A0'}4{'\u00A0'}servings.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          <section
            id="cooking-detail"
            className="story-section"
            aria-label="Step-by-step recipe view"
          >
            <div className="story-editorial">
              <div className="story-sticky-col">
                <h2 className="story-heading">Step-by-step beside the stove</h2>
                <p className="story-copy">
                  On each recipe screen, Prep, Cook, Total time, and Servings stay visible right
                  above the live ingredient checklist. Scroll down to send unchecked items to your
                  Palengke List, run the built-in Cooking Timer, and tap each numbered instruction
                  card complete as you cook.
                </p>
              </div>

              <div className="story-stage">
                <div className="story-phone-duo">
                  <PhoneFrame screenshot={SCREENSHOTS.recipeTop} onOpen={handleOpenScreenshot} />
                  <PhoneFrame screenshot={SCREENSHOTS.recipeBottom} onOpen={handleOpenScreenshot} />
                </div>
              </div>
            </div>
          </section>

          <section id="palengke-screens" className="story-section" aria-label="Palengke List views">
            <div className="story-split-head">
              <h2 className="story-heading">Built for the palengke</h2>
              <p className="story-copy">
                Add everyday staples manually or export missing recipe ingredients in one tap so
                every market trip stays organized offline.
              </p>
            </div>

            <div className="story-compare-grid">
              <div className="story-compare-card">
                <PhoneFrame screenshot={SCREENSHOTS.palengkeEmpty} onOpen={handleOpenScreenshot} />
                <div className="story-compare-copy">
                  <h3>Quick staple entry</h3>
                  <p>
                    Need mantika, patis, or garlic between recipes? Type everyday staples straight
                    into the quick-add field at the top of the Palengke List.
                  </p>
                </div>
              </div>

              <div className="story-compare-card">
                <PhoneFrame
                  screenshot={SCREENSHOTS.palengkePopulated}
                  onOpen={handleOpenScreenshot}
                />
                <div className="story-compare-copy">
                  <h3>Grouped by dish</h3>
                  <p>
                    Missing recipe ingredients export in one tap and stay grouped under their
                    dish—such as For Lumpiang Shanghai (0/14)—ready to tick off across stalls.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="screens" className="story-section" aria-labelledby="settings-heading">
            <div className="story-split-head">
              <h2 id="settings-heading" className="story-heading">
                Controls built for evening cooking
              </h2>
              <p className="story-copy">
                Personalize your Kusinero greeting, switch to Warm Dark Mode, keep the screen awake
                while cooking, and inspect every screen from the v1.0.0 release.
              </p>
            </div>

            <div className="settings-split">
              <dl className="settings-dl">
                {SETTINGS_LIST.map((setting) => (
                  <div key={setting.name} className="settings-row">
                    <dt>{setting.name}</dt>
                    <dd>{setting.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="settings-phones">
                <PhoneFrame screenshot={SCREENSHOTS.settings} onOpen={handleOpenScreenshot} />
              </div>
            </div>

            <div className="contact-strip-wrap">
              <div className="contact-strip-header">
                <div className="contact-strip-titles">
                  <h3 className="contact-strip-title">All 9 Android screens</h3>
                  <p className="contact-strip-hint">
                    Select any screen to inspect it full size with keyboard or tap controls.
                  </p>
                </div>

                <div className="filmstrip-controls" aria-label="Scroll Android screens">
                  <button
                    type="button"
                    className="filmstrip-nav-btn"
                    onClick={() => handleScrollFilmstrip(-1)}
                    disabled={!filmstripScroll.left}
                    aria-label="Scroll screens left"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="filmstrip-nav-btn"
                    onClick={() => handleScrollFilmstrip(1)}
                    disabled={!filmstripScroll.right}
                    aria-label="Scroll screens right"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                className="screen-filmstrip-shell"
                data-fade-left={filmstripScroll.left ? 'true' : 'false'}
                data-fade-right={filmstripScroll.right ? 'true' : 'false'}
              >
                <div
                  ref={filmstripRef}
                  className="screen-filmstrip"
                  role="region"
                  aria-label="All 9 Android screens filmstrip"
                  onScroll={updateFilmstripScroll}
                >
                  <div ref={filmstripTrackRef} className="screen-filmstrip-track">
                    {ALL_SCREENSHOTS.map((shot) => (
                      <button
                        key={shot.id}
                        type="button"
                        className="screen-filmstrip-item"
                        onClick={() => handleOpenScreenshot(shot)}
                      >
                        <span className="screen-filmstrip-frame">
                          <picture>
                            <source type="image/webp" srcSet={shot.srcSet} sizes="168px" />
                            <img
                              src={shot.fallbackSrc}
                              alt={shot.alt}
                              className="screen-filmstrip-img"
                              loading="lazy"
                              decoding="async"
                              width="1220"
                              height="2712"
                            />
                          </picture>
                        </span>
                        <span className="screen-filmstrip-meta">
                          <span className="screen-filmstrip-tag">{shot.tag}</span>
                          <span className="screen-filmstrip-title">{shot.title}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="install" className="install-closing" aria-labelledby="install-heading">
            <div className="install-slab">
              <div className="install-main">
                <h2 id="install-heading" className="install-heading">
                  Install Lutong Bahay on Android
                </h2>
                <p className="install-lead">
                  No account sign-up, no ads, and full offline use once installed. Distributed
                  directly as an APK while not yet listed on Google Play.
                </p>
                <a href={APK_DOWNLOAD_URL} download={APK_FILENAME} className="install-cta">
                  Download Lutong Bahay APK ({APK_SIZE_LABEL})
                </a>
                <div className="install-meta-row">
                  <PalayokIcon size={22} animated={false} />
                  <p className="install-meta">
                    {APK_FILENAME} · {APP_VERSION} · {APK_SIZE_LABEL} · Android only · Kotlin +
                    local SQLite
                  </p>
                </div>
              </div>

              <div className="install-guide">
                <h3 className="install-guide-title">How to install the APK</h3>
                <ol className="install-step-list">
                  <li className="install-step-item">
                    <span className="install-step-num" aria-hidden="true">
                      1
                    </span>
                    <span>
                      Download {APK_FILENAME} ({APK_SIZE_LABEL}) directly to your Android phone.
                    </span>
                  </li>
                  <li className="install-step-item">
                    <span className="install-step-num" aria-hidden="true">
                      2
                    </span>
                    <span>
                      Open the file and allow your browser or file manager to install unknown apps
                      when prompted.
                    </span>
                  </li>
                  <li className="install-step-item">
                    <span className="install-step-num" aria-hidden="true">
                      3
                    </span>
                    <span>
                      Confirm any standard Google Play Protect check for direct APKs, then open
                      Lutong Bahay offline.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <span>Lutong Bahay · Offline Filipino Recipe Inventory for Android</span>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#top">Top</a>
          <a href="#kitchen-demo">Demo</a>
          <a href="#screens">All screens</a>
          <a href="#install">Download APK</a>
        </nav>
      </footer>

      <LightboxModal
        items={ALL_SCREENSHOTS}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
