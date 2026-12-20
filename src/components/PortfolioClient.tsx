"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import {
  POSTERS,
  PROJECTS,
  SITE_META,
  TRAIL_IMAGES,
  WHATSAPP_URL,
} from "@/data/portfolio";
import { FitText } from "./FitText";
import { SplitText } from "./SplitText";
import { RollButton } from "./RollButton";
import { CursorTrail } from "./CursorTrail";
import {
  AlterStarSigil,
  CaliperBar,
  HeroOrganicBackdrop,
  ReticleTarget,
  TeamGlyph,
  VectorSectionDivider,
} from "./NeoVectors";
import { Lightbox, type LightboxImageItem } from "./Lightbox";
import { ContactModal } from "./ContactModal";
import { SiteFooter } from "./SiteFooter";

type LightboxState = {
  items: LightboxImageItem[];
  index: number;
} | null;

export function PortfolioClient() {
  const heroRef = useRef<HTMLElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const modalActive = Boolean(lightbox || contactOpen || mobileMenuOpen);

  const posterLightboxItems: LightboxImageItem[] = useMemo(
    () =>
      POSTERS.map((p) => ({
        src: p.src,
        alt: p.title,
        title: `${p.number} · ${p.title}`,
        category: `${p.category} · ${p.year}`,
        description: p.description,
      })),
    []
  );

  const diplomaLightboxItem: LightboxImageItem[] = useMemo(
    () => [
      {
        src: SITE_META.diploma.src,
        alt: SITE_META.diploma.alt,
        title: `${SITE_META.diploma.academy} · ${SITE_META.diploma.number}`,
        category: SITE_META.diploma.cityYear,
        description: `${SITE_META.diploma.course}. ${SITE_META.diploma.grade}.`,
      },
    ],
    []
  );

  // Smooth scroll with Lenis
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

  // Pause Lenis & lock scroll when modal or drawer is open
  useEffect(() => {
    if (modalActive) {
      document.body.classList.add("modal-open");
      lenisRef.current?.stop();
    } else {
      document.body.classList.remove("modal-open");
      lenisRef.current?.start();
    }
    return () => document.body.classList.remove("modal-open");
  }, [modalActive]);

  // Hero scroll parallax: scale 1 -> 0.72, blur 0 -> 12px, hide hero past 100vh
  useEffect(() => {
    const hero = heroRef.current;
    const stage = heroStageRef.current;
    if (!hero || !stage) return;

    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 1;
      const docHeight = Math.max(document.documentElement.scrollHeight - vh, vh);
      const progress = Math.min(Math.max(y / (docHeight * 0.2), 0), 1);

      const scale = 1 - progress * 0.28;
      const blur = progress * 12;
      stage.style.transform = `scale(${scale.toFixed(4)})`;
      stage.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";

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
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    setMobileMenuOpen(false);
    if (selector === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4, offset: -24 });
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
          FIXED 100DVH HERO — PDF COVER DNA + SWISS EDITORIAL GRID
          =================================================== */}
      <header ref={heroRef} id="hero" className="hero">
        {/* Halftone dot matrix & organic wave backdrop */}
        <div className="hero-halftone" aria-hidden="true" />
        <HeroOrganicBackdrop className="hero-organic-bg" />

        {/* Desktop 4-column Swiss Topbar */}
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
              <AlterStarSigil className="hero-brand-star" />
              <span>{SITE_META.fullName}</span>
            </a>
            <nav className="main-nav" aria-label="Основная навигация">
              <a
                href="#works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#works");
                }}
              >
                Проекты
              </a>
              <a
                href="#posters"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#posters");
                }}
              >
                Posters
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
                href="#team"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#team");
                }}
              >
                Навыки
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
                  {s.external ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wa-link"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <a
                      href={s.href}
                      onClick={(e) => {
                        e.preventDefault();
                        openContact();
                      }}
                    >
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="topbar-col right">
            <RollButton label={SITE_META.ctaLabel} href={WHATSAPP_URL} external />
          </div>
        </div>

        {/* Mobile top bar (< 860px) */}
        <div className="m-bar">
          <a
            href="#top"
            className="m-brand"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#top");
            }}
          >
            <AlterStarSigil className="hero-brand-star" />
            <span>{SITE_META.fullName}</span>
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

        {/* Composed Experimental Hero Centerpiece */}
        <div ref={heroStageRef} className="hero-stage">
          {/* Editorial Meta Strip: Graphic Designer + Caliper Bar + Spec + Works CTA */}
          <div className="hero-meta-band">
            <div className="hero-role-cluster">
              <div className="hero-role-badge">
                <ReticleTarget className="hero-reticle" />
                <span className="hero-role-en">{SITE_META.roleEn}</span>
                <span className="hero-role-sep">/</span>
                <span className="hero-role-ru">{SITE_META.role}</span>
              </div>
              <CaliperBar className="hero-caliper" />
            </div>

            <div className="hero-spec-cluster">
              <p className="hero-spec-copy">{SITE_META.heroTaglineShort}</p>
              <RollButton
                label="Смотреть проекты"
                className="lime"
                onClick={() => scrollToTarget("#works")}
              />
            </div>
          </div>

          {/* Giant Display Name + Perched Star Sigil + Experimental Framing */}
          <div className="hero-display-wrap">
            <AlterStarSigil outlined className="hero-perched-star" />
            <FitText
              text={SITE_META.firstName}
              as="h1"
              id="heroName"
              className="hero-name"
              maxViewportHeightRatio={0.34}
            />
          </div>

          {/* Bottom Strip: Tracked Full Name + 4 PDF-Cover Plaques with #D5FF38 Underline */}
          <div className="hero-foot-strip">
            <div className="hero-surname-track">
              <span>{SITE_META.lastName}</span>
              <span className="hero-year-stamp">· 2026</span>
            </div>

            <div className="hero-plaques" aria-label="Ключевые направления">
              {SITE_META.heroPlaques.map((item) => (
                <span key={item} className="hero-plaque">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      <div className={`m-drawer ${mobileMenuOpen ? "open" : ""}`} aria-hidden={!mobileMenuOpen}>
        <button
          type="button"
          className="m-drawer-close"
          aria-label="Закрыть меню"
          onClick={() => setMobileMenuOpen(false)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <nav className="m-drawer-nav" aria-label="Мобильное меню">
          <a
            href="#works"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#works");
            }}
          >
            Проекты
          </a>
          <a
            href="#posters"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#posters");
            }}
          >
            Posters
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
            href="#team"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#team");
            }}
          >
            Навыки
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#contact");
            }}
          >
            Контакты
          </a>
        </nav>

        <div className="m-drawer-foot">
          <div className="m-drawer-socials">
            {SITE_META.socials.map((s) =>
              s.external ? (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.shortLabel}
                </a>
              ) : (
                <a
                  key={s.label}
                  href={s.href}
                  onClick={(e) => {
                    e.preventDefault();
                    openContact();
                  }}
                >
                  {s.shortLabel}
                </a>
              )
            )}
          </div>
          <RollButton
            label={SITE_META.ctaLabel}
            href={WHATSAPP_URL}
            external
            className="lime"
          />
        </div>
      </div>

      {/* Spacer matching fixed 100dvh Hero */}
      <div className="hero-spacer" aria-hidden="true" />

      {/* ===================================================
          MAIN CONTENT CURTAIN
          =================================================== */}
      <main className="page">
        {/* Intro Lead Statement */}
        <SplitText text={SITE_META.introLead} as="p" className="lead" indent />

        {/* Neo-Tribal Vector Divider */}
        <VectorSectionDivider className="vector-divider" />

        {/* ===================================================
            SELECTED PROJECTS — 5 CONSOLIDATED BRAND CASES
            =================================================== */}
        <section id="works" className="block">
          <div className="section-head" data-reveal>
            <div className="section-title-group">
              <AlterStarSigil className="section-star" />
              <h2 className="h2">Избранные проекты</h2>
              <span className="section-serif">Selected Works</span>
            </div>
            <span className="section-meta">05 кейсов · {SITE_META.tagline}</span>
          </div>

          <div className="works-grid">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className={`project-card ${project.featured ? "is-featured" : ""}`}
                style={
                  {
                    "--card-accent": project.theme.accent,
                    "--card-accent-ink": project.theme.accentInk,
                  } as React.CSSProperties
                }
                data-reveal
              >
                <div className="project-visual-col">
                  <div className="project-cover-wrap">
                    <img
                      src={project.cover.src}
                      alt={project.cover.alt}
                      loading={project.featured ? "eager" : "lazy"}
                    />
                    <span className="project-index-badge">
                      PROJECT {project.number}
                    </span>
                    {project.badgeText && (
                      <span className="project-featured-badge">
                        {project.badgeText}
                      </span>
                    )}
                  </div>

                  {project.previewGallery.length > 0 && (
                    <div
                      className="project-thumbs"
                      style={{
                        gridTemplateColumns: `repeat(${project.previewGallery.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {project.previewGallery.map((thumb) => (
                        <div key={thumb.src} className="project-thumb">
                          <img src={thumb.src} alt={thumb.alt} loading="lazy" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <div>
                    <div className="project-meta-top">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="project-card-title">
                      {project.displayTitle}
                    </h3>

                    <p className="project-summary">{project.summary}</p>

                    <div className="project-deliverables">
                      {project.deliverables.map((item) => (
                        <span key={item} className="deliverable-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="project-card-footer">
                    <div className="palette-dots" aria-label="Палитра проекта">
                      {project.palette.map((c) => (
                        <span
                          key={c.hex}
                          className="palette-dot"
                          title={`${c.name} (${c.hex})`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>

                    <span className="open-case-cta">
                      <span>Открыть кейс</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================================================
            POSTERS — 5 STANDALONE POSTERS
            =================================================== */}
        <section id="posters" className="block">
          <div className="section-head" data-reveal>
            <div className="section-title-group">
              <AlterStarSigil className="section-star" />
              <h2 className="h2">Posters</h2>
              <span className="section-serif">Плакатная графика</span>
            </div>
            <span className="section-meta">
              Самостоятельные плакаты · Оригинальные пропорции
            </span>
          </div>

          <div className="posters-gallery">
            {POSTERS.map((poster, idx) => (
              <article
                key={poster.id}
                role="button"
                tabIndex={0}
                aria-label={`Увеличить плакат ${poster.title}`}
                className={`poster-card poster-slot-${idx}`}
                onClick={() =>
                  setLightbox({ items: posterLightboxItems, index: idx })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightbox({ items: posterLightboxItems, index: idx });
                  }
                }}
                data-reveal
              >
                <div
                  className="poster-frame"
                  style={{ aspectRatio: `${poster.width} / ${poster.height}` }}
                >
                  <img src={poster.src} alt={poster.title} loading="lazy" />
                  <span className="poster-zoom-chip">Увеличить</span>
                </div>
                <div className="poster-caption">
                  <div className="poster-title-group">
                    <span className="poster-num">{poster.number}</span>
                    <span className="poster-name">{poster.title}</span>
                  </div>
                  <span className="poster-cat">{poster.category}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================================
            ABOUT ME + OFFICIAL DIPLOMA
            =================================================== */}
        <section id="about" className="about">
          <SplitText text={SITE_META.aboutLead} as="p" className="lead" indent />

          <div className="rows">
            {SITE_META.aboutRows.map((row, idx) => (
              <div key={row.heading} className="row">
                <h3 data-reveal style={{ transitionDelay: `${idx * 50}ms` }}>
                  {row.heading}
                </h3>

                {idx === 0 ? (
                  <div
                    className="row-bio-grid"
                    data-reveal
                    style={{ transitionDelay: "100ms" }}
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
                    style={{ transitionDelay: `${idx * 50 + 60}ms` }}
                  >
                    {row.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* 5th Editorial Row: Education & Official Diploma */}
            <div className="row">
              <h3 data-reveal>Образование и диплом.</h3>

              <div className="row-diploma-grid" data-reveal>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Увеличить диплом Компьютерной Академии ШАГ"
                  className="diploma-frame"
                  onClick={() =>
                    setLightbox({ items: diplomaLightboxItem, index: 0 })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightbox({ items: diplomaLightboxItem, index: 0 });
                    }
                  }}
                >
                  <img
                    src={SITE_META.diploma.src}
                    alt={SITE_META.diploma.alt}
                    loading="lazy"
                  />
                  <span className="diploma-zoom-badge">Открыть диплом</span>
                </div>

                <div className="diploma-info">
                  <span className="diploma-pill">
                    <AlterStarSigil width={13} height={15} />
                    <span>{SITE_META.diploma.grade}</span>
                  </span>
                  <h4 className="diploma-academy">
                    {SITE_META.diploma.academy}
                  </h4>
                  <p className="diploma-line">
                    {SITE_META.diploma.number} · {SITE_META.diploma.course}
                  </p>
                  <p className="diploma-line muted">
                    {SITE_META.diploma.cityYear}
                  </p>
                  <div className="diploma-divider" />
                  <p className="diploma-line">{SITE_META.diploma.college}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================
            SKILLS, DIRECTIONS & TEAM VALUE (Elevated Editorial Stage)
            =================================================== */}
        <section id="team" className="block skills-stage">
          <div className="skills-halftone" aria-hidden="true" />

          <div className="section-head skills-head" data-reveal>
            <div className="skills-head-left">
              <div className="skills-kicker">
                <ReticleTarget className="skills-reticle" />
                <span>DIRECTIONS &amp; CAPABILITIES</span>
              </div>
              <div className="section-title-group">
                <h2 className="h2 skills-title">Направления и навыки</h2>
                <span className="section-serif">Skills &amp; Team Value</span>
              </div>
              <CaliperBar className="skills-caliper" />
            </div>
            <p className="skills-intro-lead">{SITE_META.teamIntro}</p>
          </div>

          {/* 6 Core Directions — Large Bold 3x2 Plaques */}
          <div className="directions-plaques" data-reveal>
            {SITE_META.services.map((service, i) => (
              <div key={service} className="direction-plaque">
                <div className="direction-plaque-top">
                  <span className="direction-plaque-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <AlterStarSigil className="direction-plaque-star" />
                </div>
                <h3 className="direction-plaque-label">{service}</h3>
              </div>
            ))}
          </div>

          {/* Subheader separating Directions from Team Value */}
          <div className="team-subhead" data-reveal>
            <span className="team-subhead-label">
              ЧЕМ Я ПОЛЕЗНА ДИЗАЙН-КОМАНДЕ
            </span>
            <span className="team-subhead-count">09 ЗАДАЧ И КОМПЕТЕНЦИЙ</span>
          </div>

          {/* 9 Bigger Stylish Neo-Tribal Capability Cards */}
          <div className="team-grid">
            {SITE_META.teamCapabilities.map((cap, idx) => (
              <div
                key={cap.number}
                className={`team-card accent-${cap.accent}`}
                data-reveal
              >
                <div className="team-card-top">
                  <div className="team-glyph-box">
                    <TeamGlyph index={idx} className="team-glyph" />
                  </div>
                  <span className="team-num">{cap.number}</span>
                </div>
                <div className="team-card-copy">
                  <h3 className="team-card-title">{cap.title}</h3>
                  <p className="team-card-detail">{cap.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter
        onOpenContact={openContact}
        onScrollTop={() => scrollToTarget("#top")}
      />

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          index={lightbox.index}
          onChangeIndex={(nextIdx) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
          onClose={() => setLightbox(null)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}
