"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { POSTERS, PROJECTS, SITE_META } from "@/data/portfolio";
import {
  AlterStarSigil,
  ChromeStarBadge,
  CyberSigilOrb,
  HeroPortfolioWordmark,
  LiquidChromeBackdrop,
  NeoTribalWing,
  PortraitAuraVector,
  TeamGlyph,
  VectorSectionDivider,
  WireframeMeshDivider,
} from "./NeoVectors";
import { IntroSplash } from "./IntroSplash";
import { LanyardCard } from "./LanyardCard";
import { TypingRole } from "./TypingRole";
import { SiteHeader } from "./SiteHeader";
import { ContactSection } from "./ContactSection";
import { SiteFooter } from "./SiteFooter";
import { RollButton } from "./RollButton";
import { Lightbox, type LightboxImageItem } from "./Lightbox";
import { ContactModal } from "./ContactModal";

type ShowcaseTab = "projects" | "posters" | "stack";

export function PortfolioClient() {
  const lenisRef = useRef<Lenis | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [posterLightboxIdx, setPosterLightboxIdx] = useState<number | null>(
    null
  );
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>("projects");
  const [activeSection, setActiveSection] = useState("top");
  const [showFloatingTop, setShowFloatingTop] = useState(false);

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

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)")
    );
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
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [showcaseTab]);

  useEffect(() => {
    const sectionIds = [
      "top",
      "about",
      "works",
      "posters",
      "directions",
      "contact",
    ];
    const onScroll = () => {
      const y = window.scrollY;
      setShowFloatingTop(y > 540);

      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    if (selector === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.25 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.25, offset: -68 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div id="top">
      <IntroSplash />

      <SiteHeader
        isHome
        activeSection={activeSection}
        onNavigateHash={scrollToTarget}
        onOpenContact={() => setContactOpen(true)}
      />

      <main>
        <section className="hero-cover">
          <LiquidChromeBackdrop className="hero-chrome-waves" />
          <CyberSigilOrb className="hero-orb spin-slow" />

          <div className="wrap hero-cover-inner">
            <div className="cover-category-bar" aria-label="Основные направления">
              {SITE_META.heroCategories.map((cat) =>
                cat.href.startsWith("#") ? (
                  <a
                    key={cat.label}
                    href={cat.href}
                    className="cover-cat-pill"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(cat.href);
                    }}
                  >
                    <span>{cat.label}</span>
                  </a>
                ) : (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className="cover-cat-pill"
                  >
                    <span>{cat.label}</span>
                  </Link>
                )
              )}
            </div>

            <div className="hero-wordmark-stage">
              <HeroPortfolioWordmark className="hero-portfolio-svg" />

              <div className="hero-identity-center">
                <h1 className="hero-tracked-name">
                  ШАЙМЕРГЕНОВА <span>ДИНА</span>
                </h1>
                <div className="hero-caliper-wrap">
                  <span className="hero-tracked-role">
                    ГРАФИЧЕСКИЙ ДИЗАЙНЕР
                  </span>
                  <div className="hero-lime-caliper" aria-hidden="true">
                    <span className="caliper-cap" />
                    <span className="caliper-line" />
                    <span className="caliper-cap" />
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-interactive-grid">
              <div className="hero-copy-panel">
                <div className="hero-status-row">
                  <span className="hero-live-badge">
                    <span className="hero-live-dot" aria-hidden="true" />
                    <span>ОТКРЫТА К ПРОЕКТАМ И СТАЖИРОВКАМ</span>
                  </span>
                  <span className="hero-typing-pill">
                    <ChromeStarBadge width={15} height={15} />
                    <TypingRole phrases={SITE_META.typingRoles} />
                  </span>
                </div>

                <div className="hero-intro">
                  {SITE_META.heroIntro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="hero-cta-row">
                  <RollButton
                    label={SITE_META.worksCtaLabel}
                    className="lime"
                    onClick={() => scrollToTarget("#works")}
                  />
                  <RollButton
                    label="Обо мне"
                    className="charcoal"
                    onClick={() => scrollToTarget("#about")}
                  />
                  <RollButton
                    label="Написать"
                    className="outline"
                    onClick={() => scrollToTarget("#contact")}
                  />
                </div>

                <div className="hero-fragments-strip">
                  {SITE_META.heroFragments.map((frag) => {
                    const inner = (
                      <>
                        <img src={frag.src} alt={frag.alt} loading="eager" />
                        <span className="hero-frag-label">{frag.label}</span>
                      </>
                    );

                    return frag.href.startsWith("#") ? (
                      <a
                        key={frag.label}
                        href={frag.href}
                        className="hero-frag-tile"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToTarget(frag.href);
                        }}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link
                        key={frag.label}
                        href={frag.href}
                        className="hero-frag-tile"
                      >
                        {inner}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="hero-lanyard-col">
                <LanyardCard />
              </div>
            </div>
          </div>

          <div className="hero-bottom-mesh" aria-hidden="true">
            <WireframeMeshDivider withLimeRule />
          </div>
        </section>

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
                  <span className="sec-serif-sub">Portfolio Showcase</span>
                </div>
              </div>
              <p className="sec-note">
                Пять цельных брендинговых и графических кейсов, а также быстрый
                переход к плакатам и инструментам работы.
              </p>
            </div>

            <div
              className="showcase-tabs"
              role="tablist"
              aria-label="Разделы портфолио"
              data-reveal
            >
              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === "projects"}
                className={`showcase-tab ${showcaseTab === "projects" ? "is-active" : ""}`}
                onClick={() => setShowcaseTab("projects")}
              >
                <span className="tab-dot" aria-hidden="true" />
                <span>Проекты</span>
                <span className="tab-count">05</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === "posters"}
                className={`showcase-tab ${showcaseTab === "posters" ? "is-active" : ""}`}
                onClick={() => setShowcaseTab("posters")}
              >
                <span className="tab-dot" aria-hidden="true" />
                <span>Плакаты</span>
                <span className="tab-count">06</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={showcaseTab === "stack"}
                className={`showcase-tab ${showcaseTab === "stack" ? "is-active" : ""}`}
                onClick={() => setShowcaseTab("stack")}
              >
                <span className="tab-dot" aria-hidden="true" />
                <span>Инструменты и навыки</span>
                <span className="tab-count">10</span>
              </button>
            </div>

            {showcaseTab === "projects" && (
              <div className="works-grid" role="tabpanel">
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
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {showcaseTab === "posters" && (
              <div className="tab-posters-grid" role="tabpanel">
                {POSTERS.map((poster, idx) => (
                  <button
                    key={poster.id}
                    type="button"
                    className="tab-poster-card"
                    onClick={() => setPosterLightboxIdx(idx)}
                  >
                    <div
                      className="tab-poster-media"
                      style={{
                        aspectRatio: `${poster.width} / ${poster.height}`,
                      }}
                    >
                      <img src={poster.src} alt={poster.title} loading="lazy" />
                      <span className="poster-zoom-chip">Увеличить</span>
                    </div>
                    <div className="tab-poster-meta">
                      <span className="tab-poster-num">{poster.number}</span>
                      <span className="tab-poster-name">{poster.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {showcaseTab === "stack" && (
              <div className="stack-grid" role="tabpanel">
                {SITE_META.toolStack.map((tool) => (
                  <div
                    key={tool.name}
                    className={`stack-card accent-${tool.accent}`}
                  >
                    <div className="stack-icon-box">
                      <span>{tool.code}</span>
                    </div>
                    <div className="stack-name">{tool.name}</div>
                    <div className="stack-cat">{tool.category}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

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
                Самостоятельная галерея плакатной графики: оригинальные
                пропорции, нестандартная подача и увеличение с зумом по клику.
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
                    style={{
                      aspectRatio: `${poster.width} / ${poster.height}`,
                    }}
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
          </div>
        </section>

        <div className="divider-band on-milk">
          <VectorSectionDivider className="divider-svg" />
        </div>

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

                <div className="about-actions-row">
                  <RollButton
                    label="Смотреть проекты"
                    className="charcoal"
                    onClick={() => scrollToTarget("#works")}
                  />
                  <RollButton
                    label="Связаться со мной"
                    className="outline"
                    onClick={() => scrollToTarget("#contact")}
                  />
                </div>
              </div>
            </div>

            <div className="about-stats-grid" data-reveal>
              <button
                type="button"
                className="about-stat-card"
                onClick={() => {
                  setShowcaseTab("projects");
                  scrollToTarget("#works");
                }}
              >
                <div className="stat-top">
                  <span className="stat-badge">PROJECTS</span>
                  <span className="stat-num">05</span>
                </div>
                <div className="stat-title">Цельных бренд-кейсов</div>
                <div className="stat-sub">
                  ALTER, AROMA, DRAVIX, VESORA, TYPOMANIA
                </div>
              </button>

              <button
                type="button"
                className="about-stat-card"
                onClick={() => scrollToTarget("#posters")}
              >
                <div className="stat-top">
                  <span className="stat-badge">POSTERS</span>
                  <span className="stat-num">06</span>
                </div>
                <div className="stat-title">Плакатных работ</div>
                <div className="stat-sub">
                  Типографика, фестивали, афиши и реклама
                </div>
              </button>

              <button
                type="button"
                className="about-stat-card"
                onClick={() => scrollToTarget("#directions")}
              >
                <div className="stat-top">
                  <span className="stat-badge">EDUCATION</span>
                  <span className="stat-num">2025</span>
                </div>
                <div className="stat-title">Колледж искусств им. Акана Серэ</div>
                <div className="stat-sub">
                  Дизайн интерьера + графический дизайн
                </div>
              </button>
            </div>
          </div>
        </section>

        <section id="directions" className="team-section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <div className="sec-kicker" style={{ color: "var(--lime)" }}>
                  <AlterStarSigil width={16} height={18} />
                  <span>04 · Направления и полезность для команды</span>
                </div>
                <div className="sec-title-row">
                  <h2 className="sec-title">Направления и задачи</h2>
                  <span className="sec-serif-sub">
                    What I Can Bring to Your Team
                  </span>
                </div>
              </div>
              <p className="sec-note">{SITE_META.teamIntro}</p>
            </div>

            <div className="directions-ribbon" data-reveal>
              {SITE_META.services.map((service) => (
                <span key={service} className="direction-pill-dark">
                  <ChromeStarBadge width={12} height={12} />
                  <span>{service}</span>
                </span>
              ))}
            </div>

            <div className="team-wing-row" data-reveal>
              <NeoTribalWing chrome className="team-wing-svg" />
            </div>

            <div id="team" className="team-grid">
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

        <ContactSection onOpenContactModal={() => setContactOpen(true)} />
      </main>

      <SiteFooter onScrollTop={() => scrollToTarget("#top")} />

      <button
        type="button"
        className={`floating-top-btn ${showFloatingTop ? "is-visible" : ""}`}
        aria-label="Вернуться наверх"
        onClick={() => scrollToTarget("#top")}
      >
        <span>Наверх</span>
      </button>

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
