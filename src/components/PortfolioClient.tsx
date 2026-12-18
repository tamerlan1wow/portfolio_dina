"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { POSTERS, PROJECTS, SITE_META } from "@/data/portfolio";
import {
  AlterStarSigil,
  ChromeStarBadge,
  CyberSigilOrb,
  NeoTribalWing,
  PortraitAuraVector,
  TeamGlyph,
  VectorSectionDivider,
} from "./NeoVectors";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { RollButton } from "./RollButton";
import { Lightbox, type LightboxImageItem } from "./Lightbox";
import { ContactModal } from "./ContactModal";

export function PortfolioClient() {
  const lenisRef = useRef<Lenis | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [posterLightboxIdx, setPosterLightboxIdx] = useState<number | null>(null);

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

  // Smooth scroll with Lenis
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.92,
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

  // Pause Lenis while a modal is open
  useEffect(() => {
    if (contactOpen || posterLightboxIdx !== null) {
      document.body.classList.add("modal-open");
      lenisRef.current?.stop();
    } else {
      document.body.classList.remove("modal-open");
      lenisRef.current?.start();
    }
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [contactOpen, posterLightboxIdx]);

  // Scroll-reveal observer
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
    if (selector === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.3 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.3, offset: -64 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div id="top">
      <SiteHeader
        isHome
        onNavigateHash={scrollToTarget}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        {/* =======================================================
            HERO — ALTERNATIVE VECTOR EDITORIAL OPENING
            ======================================================= */}
        <section className="hero">
          <CyberSigilOrb className="hero-orb spin-slow" />

          <div className="wrap hero-inner">
            <div className="hero-eyebrow">
              <span className="eyebrow-pill eyebrow-pill-accent">
                <ChromeStarBadge width={18} height={18} />
                <span>{SITE_META.role}</span>
              </span>
              <div className="hero-meta-right">
                <span>PORTFOLIO 2026</span>
                <span>·</span>
                <span>VISUAL COMMUNICATION</span>
              </div>
            </div>

            <div className="hero-title-block">
              <div className="hero-name-row">
                <h1 className="hero-display-first">{SITE_META.firstName}</h1>
                <AlterStarSigil className="hero-star-inline float-gentle" />
                <span className="hero-serif-tag">Graphic Designer</span>
              </div>
              <p className="hero-display-last">{SITE_META.lastName}</p>
            </div>

            <div className="hero-grid">
              <div className="hero-copy-col">
                <div className="hero-intro">
                  {SITE_META.heroIntro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="hero-cta-row">
                  <RollButton
                    label={`${SITE_META.worksCtaLabel} ↓`}
                    className="lime"
                    onClick={() => scrollToTarget("#works")}
                  />
                  <RollButton
                    label="Обо мне"
                    className="outline"
                    onClick={() => scrollToTarget("#about")}
                  />
                </div>

                <div className="hero-wing-strip">
                  <NeoTribalWing className="hero-wing-svg" />
                  <div className="hero-tags">
                    <span className="tag-chip">Айдентика</span>
                    <span className="tag-chip">Упаковка</span>
                    <span className="tag-chip">Типографика</span>
                    <span className="tag-chip">Плакаты</span>
                  </div>
                </div>
              </div>

              {/* Fragments of original portfolio works */}
              <div className="hero-collage">
                {SITE_META.heroFragments.map((frag, idx) => {
                  const className = `fragment-card fragment-card-${idx + 1}`;
                  const content = (
                    <>
                      <img src={frag.src} alt={frag.alt} loading="eager" />
                      <span className="fragment-stamp">{frag.label}</span>
                    </>
                  );

                  return frag.href.startsWith("#") ? (
                    <a
                      key={frag.label}
                      href={frag.href}
                      className={className}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(frag.href);
                      }}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link key={frag.label} href={frag.href} className={className}>
                      {content}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className="divider-band on-milk">
          <VectorSectionDivider className="divider-svg" />
        </div>

        {/* =======================================================
            SECTION 01: WORKS — 5 CONSOLIDATED BRAND PROJECTS
            ======================================================= */}
        <section id="works" className="works-section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <div className="sec-kicker" style={{ color: "var(--lime)" }}>
                  <AlterStarSigil width={16} height={18} />
                  <span>01 · Избранные проекты</span>
                </div>
                <div className="sec-title-row">
                  <h2 className="sec-title">Работы</h2>
                  <span className="sec-serif-sub">Selected Works</span>
                </div>
              </div>
              <p className="sec-note">
                Пять цельных проектов: от дипломной айдентики бренда одежды ALTER и
                кофейни AROMA до упаковки DRAVIX, спортивного стиля VESORA и
                фестивальной графики TYPOMANIA.
              </p>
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
                      {project.featured && (
                        <span className="project-featured-badge">
                          ДИПЛОМНЫЙ КЕЙС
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
                            <img
                              src={thumb.src}
                              alt={thumb.alt}
                              loading="lazy"
                            />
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
                      <div
                        className="palette-dots"
                        aria-label="Палитра проекта"
                      >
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
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =======================================================
            SECTION 02: POSTER DESIGN — ASYMMETRIC EDITORIAL GALLERY
            ======================================================= */}
        <section id="posters" className="posters-section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <div className="sec-kicker" style={{ color: "var(--cobalt)" }}>
                  <AlterStarSigil width={16} height={18} />
                  <span>02 · Плакатная графика</span>
                </div>
                <div className="sec-title-row">
                  <h2 className="sec-title">Плакаты</h2>
                  <span className="sec-serif-sub">Poster Design</span>
                </div>
              </div>
              <p className="sec-note">
                Эксперименты с композицией, типографикой и фактурой. Каждый плакат
                представлен в оригинальных пропорциях: нажмите на любой, чтобы
                рассмотреть в увеличенном виде.
              </p>
            </div>

            <div className="posters-asymmetric">
              {POSTERS.map((poster, idx) => (
                <article
                  key={poster.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Увеличить плакат ${poster.title}`}
                  className={`poster-card poster-slot-${idx}`}
                  onClick={() => setPosterLightboxIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPosterLightboxIdx(idx);
                    }
                  }}
                  data-reveal
                >
                  <div
                    className="poster-frame"
                    style={{ aspectRatio: `${poster.width} / ${poster.height}` }}
                  >
                    <img src={poster.src} alt={poster.title} loading="lazy" />
                    <span className="poster-zoom-chip">Увеличить ↗</span>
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
          </div>
        </section>

        {/* =======================================================
            SECTION 03: ABOUT ME — PORTRAIT, EDUCATION & PHILOSOPHY
            ======================================================= */}
        <section id="about" className="about-section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <div className="sec-kicker" style={{ color: "var(--cobalt)" }}>
                  <AlterStarSigil width={16} height={18} />
                  <span>03 · Обо мне</span>
                </div>
                <div className="sec-title-row">
                  <h2 className="sec-title">Обо мне</h2>
                  <span className="sec-serif-sub">About Me</span>
                </div>
              </div>
            </div>

            <div className="about-grid">
              <div className="about-left" data-reveal>
                <div className="portrait-wrapper">
                  <PortraitAuraVector className="portrait-aura" />
                  <div className="portrait-box">
                    <img
                      src={SITE_META.portrait.src}
                      alt={SITE_META.portrait.alt}
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="edu-card">
                  <span className="edu-label">ОБРАЗОВАНИЕ</span>
                  <h3 className="edu-school">
                    {SITE_META.about.education.institution}
                  </h3>
                  <p className="edu-meta">
                    Специальность: {SITE_META.about.education.major} · Выпуск{" "}
                    {SITE_META.about.education.graduationYear}
                  </p>
                  <p className="edu-meta">
                    {SITE_META.about.education.additional}
                  </p>
                </div>
              </div>

              <div className="about-right" data-reveal>
                <span className="about-status-pill">
                  <AlterStarSigil width={14} height={16} />
                  <span>{SITE_META.about.status}</span>
                </span>

                <blockquote className="about-pull">
                  «В своей работе я стремлюсь объединять выразительность,
                  продуманность и функциональность»
                </blockquote>

                <div className="about-paragraphs">
                  {SITE_META.about.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>

                <div id="services" className="directions-block">
                  <span className="directions-title">
                    НАПРАВЛЕНИЯ ИНТЕРЕСОВ
                  </span>
                  <div className="directions-chips">
                    {SITE_META.services.map((service) => (
                      <span key={service} className="direction-chip">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SECTION 04: WHAT I CAN BRING TO YOUR TEAM (9 BLOCKS)
            ======================================================= */}
        <section id="team" className="team-section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <div className="sec-kicker" style={{ color: "var(--lime)" }}>
                  <AlterStarSigil width={16} height={18} />
                  <span>04 · Полезность для команды</span>
                </div>
                <div className="sec-title-row">
                  <h2 className="sec-title">Чем я полезна команде</h2>
                  <span className="sec-serif-sub">
                    What I Can Bring to Your Team
                  </span>
                </div>
              </div>
              <p className="sec-note">{SITE_META.teamIntro}</p>
            </div>

            <div className="team-grid">
              {SITE_META.teamCapabilities.map((cap, idx) => (
                <div
                  key={cap.number}
                  className={`team-card accent-${cap.accent}`}
                  data-reveal
                >
                  <div className="team-card-top">
                    <TeamGlyph index={idx} className="team-glyph" />
                    <span className="team-num">{cap.number}</span>
                  </div>
                  <h3 className="team-card-title">{cap.title}</h3>
                  <p className="team-card-detail">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        onOpenContact={() => setContactOpen(true)}
        onScrollTop={() => scrollToTarget("#top")}
      />

      {posterLightboxIdx !== null && (
        <Lightbox
          items={posterLightboxItems}
          index={posterLightboxIdx}
          onChangeIndex={setPosterLightboxIdx}
          onClose={() => setPosterLightboxIdx(null)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}
