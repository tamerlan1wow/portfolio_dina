"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import {
  POSTERS,
  SITE_META,
  TRAIL_IMAGES,
  WORKS,
} from "@/data/portfolio";
import { FitText } from "./FitText";
import { SplitText } from "./SplitText";
import { RollButton } from "./RollButton";
import { CursorTrail } from "./CursorTrail";
import { WorksMasonry } from "./WorksMasonry";
import { PosterWall } from "./PosterWall";
import { Lightbox, type LightboxEntry } from "./Lightbox";
import { ContactModal } from "./ContactModal";

type LightboxState =
  | {
      source: "works" | "posters";
      itemIndex: number;
      slideIndex: number;
    }
  | null;

export function PortfolioClient() {
  const heroRef = useRef<HTMLElement>(null);
  const heroNameWrapRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const modalActive = Boolean(lightbox || contactOpen || mobileMenuOpen);

  // Build LightboxEntry lists for Works & Posters
  const workLightboxItems: LightboxEntry[] = useMemo(
    () =>
      WORKS.map((w) => ({
        id: w.id,
        title: w.title,
        category: w.category,
        year: w.year,
        description: w.description,
        palette: w.palette,
        typography: w.typography,
        media: w.media,
      })),
    []
  );

  const posterLightboxItems: LightboxEntry[] = useMemo(
    () =>
      POSTERS.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        year: p.year,
        description: p.description,
        media: [
          {
            src: p.src,
            width: p.width,
            height: p.height,
            alt: p.title,
          },
        ],
      })),
    []
  );

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock body scroll & pause Lenis when modal or mobile menu is open
  useEffect(() => {
    if (modalActive) {
      document.body.classList.add("modal-open");
      lenisRef.current?.stop();
    } else {
      document.body.classList.remove("modal-open");
      lenisRef.current?.start();
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [modalActive]);

  // Hero scroll parallax: scale 1 -> 0.6, blur 0 -> 15px, hide hero past 100vh
  useEffect(() => {
    const hero = heroRef.current;
    const nameWrap = heroNameWrapRef.current;
    if (!hero || !nameWrap) return;

    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - vh,
        vh
      );
      const progress = Math.min(Math.max(y / (docHeight * 0.25), 0), 1);

      const scale = 1 - progress * 0.4;
      const blur = progress * 15;
      nameWrap.style.transform = `scale(${scale.toFixed(4)})`;
      nameWrap.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";

      if (y > vh) {
        hero.classList.add("is-hidden");
      } else {
        hero.classList.remove("is-hidden");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll reveal for [data-reveal] blocks
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    setMobileMenuOpen(false);
    if (selector === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.5 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.5, offset: -24 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const openContact = useCallback(() => {
    setMobileMenuOpen(false);
    setContactOpen(true);
  }, []);

  return (
    <div id="top">
      {/* ===================================================
          FIXED 100DVH HERO (Slides beneath .page curtain)
          =================================================== */}
      <header ref={heroRef} id="hero" className="hero">
        {/* Desktop 4-column topbar */}
        <div className="topbar grid4">
          <div className="topbar-col">
            <a
              href="#top"
              className="brand-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#top");
              }}
            >
              {SITE_META.fullName}
            </a>
            <nav className="main-nav" aria-label="Основная навигация">
              <a
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#works");
                }}
              >
                Работы
              </a>
              <a
                href="#posters"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#posters");
                }}
              >
                Плакаты
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#about");
                }}
              >
                Обо мне
              </a>
            </nav>
          </div>

          <div className="topbar-col">
            <span className="col-title">Направления</span>
            <ul className="col-list">
              {SITE_META.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div className="topbar-col">
            <span className="col-title">Контакты</span>
            <ul className="col-list">
              {SITE_META.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    onClick={(e) => {
                      e.preventDefault();
                      openContact();
                    }}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="topbar-col right">
            <RollButton label={SITE_META.ctaLabel} onClick={openContact} />
          </div>
        </div>

        {/* Mobile top bar (< 810px) */}
        <div className="m-bar">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#top");
            }}
          >
            {SITE_META.fullName}
          </a>
          <button
            type="button"
            className={`burger ${mobileMenuOpen ? "open" : ""}`}
            aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>

        {/* Interactive 3D Cursor Poster Trail */}
        <CursorTrail images={TRAIL_IMAGES} heroOnly />

        {/* Giant edge-to-edge display first name */}
        <div ref={heroNameWrapRef} className="hero-name-wrap">
          <FitText
            text={SITE_META.firstName}
            as="h1"
            id="heroName"
            className="hero-name"
            maxViewportHeightRatio={0.58}
          />
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <div className={`m-drawer ${mobileMenuOpen ? "open" : ""}`} aria-hidden={!mobileMenuOpen}>
        <nav className="m-drawer-nav" aria-label="Мобильное меню">
          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#works");
            }}
          >
            Работы
          </a>
          <a
            href="#posters"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#posters");
            }}
          >
            Плакаты
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#about");
            }}
          >
            Обо мне
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              openContact();
            }}
          >
            {SITE_META.ctaLabel}
          </a>
        </nav>

        <div className="m-drawer-meta">
          <div>
            <span className="col-title">Направления</span>
            <ul className="col-list">
              {SITE_META.services.slice(0, 5).map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="col-title">Контакты</span>
            <ul className="col-list">
              {SITE_META.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    onClick={(e) => {
                      e.preventDefault();
                      openContact();
                    }}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Spacer matching fixed 100dvh Hero */}
      <div className="hero-spacer" aria-hidden="true" />

      {/* ===================================================
          MAIN CONTENT CURTAIN (Slides up over Hero)
          =================================================== */}
      <main className="page">
        {/* Intro Lead Statement */}
        <SplitText text={SITE_META.introLead} as="p" className="lead" indent />

        {/* Works Section */}
        <section id="works" className="block">
          <div className="section-head">
            <h2 className="h2">Работы</h2>
            <span className="section-meta">{SITE_META.tagline}</span>
          </div>

          <WorksMasonry
            works={WORKS}
            onSelectWork={(workIndex, slideIndex) =>
              setLightbox({ source: "works", itemIndex: workIndex, slideIndex })
            }
          />
        </section>

        {/* Poster Wall Section */}
        <section id="posters" className="block">
          <div className="section-head">
            <h2 className="h2">Плакаты</h2>
            <span className="section-meta">
              Типографика · Афиши · Рекламная графика
            </span>
          </div>

          <PosterWall
            posters={POSTERS}
            onSelectPoster={(posterIndex) =>
              setLightbox({
                source: "posters",
                itemIndex: posterIndex,
                slideIndex: 0,
              })
            }
          />
        </section>

        {/* About Section */}
        <section id="about" className="about">
          <SplitText text={SITE_META.aboutLead} as="p" className="lead" indent />

          <div className="rows">
            {SITE_META.aboutRows.map((row, idx) => (
              <div key={row.heading} className="row">
                <h3 data-reveal style={{ transitionDelay: `${idx * 60}ms` }}>
                  {row.heading}
                </h3>

                {idx === 0 ? (
                  <div
                    className="row-bio-grid"
                    data-reveal
                    style={{ transitionDelay: "120ms" }}
                  >
                    <div className="portrait-frame">
                      <img
                        src={SITE_META.portrait.src}
                        alt={SITE_META.portrait.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="row-text" style={{ gridColumn: "auto" }}>
                      {row.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="row-text"
                    data-reveal
                    style={{ transitionDelay: `${idx * 60 + 80}ms` }}
                  >
                    {row.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ===================================================
          FULL-VIEWPORT FOOTER
          =================================================== */}
      <footer className="footer">
        <div className="grid4 footer-top">
          <div data-reveal>
            <span className="col-title">Направления</span>
            <ul className="col-list">
              {SITE_META.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div data-reveal style={{ transitionDelay: "120ms" }}>
            <span className="col-title">Образование и диплом</span>
            <ul className="col-list">
              {SITE_META.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div data-reveal style={{ transitionDelay: "240ms" }}>
            <span className="col-title">Контакты</span>
            <ul className="col-list">
              {SITE_META.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    onClick={(e) => {
                      e.preventDefault();
                      openContact();
                    }}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="right" data-reveal style={{ transitionDelay: "360ms" }}>
            <RollButton label={SITE_META.ctaLabel} onClick={openContact} />
          </div>
        </div>

        {/* Footer cursor poster trail over surname */}
        <CursorTrail images={TRAIL_IMAGES} className="footer-trail" />

        {/* Giant edge-to-edge display surname */}
        <FitText
          text={SITE_META.lastName}
          as="p"
          className="footer-name"
        />

        {/* Footer bottom bar */}
        <div className="grid4 footer-bottom">
          <span>© 2026 {SITE_META.fullName}</span>
          <span>{SITE_META.updatedLabel}</span>
          <a
            href="#top"
            className="last-col right"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#top");
            }}
          >
            Наверх ↑
          </a>
        </div>
      </footer>

      {/* ===================================================
          LIGHTBOX MODAL
          =================================================== */}
      {lightbox && (
        <Lightbox
          items={
            lightbox.source === "works"
              ? workLightboxItems
              : posterLightboxItems
          }
          itemIndex={lightbox.itemIndex}
          slideIndex={lightbox.slideIndex}
          onChange={(nextItemIndex, nextSlideIndex) =>
            setLightbox({
              source: lightbox.source,
              itemIndex: nextItemIndex,
              slideIndex: nextSlideIndex,
            })
          }
          onClose={() => setLightbox(null)}
        />
      )}

      {/* ===================================================
          CONTACT MODAL
          =================================================== */}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}
