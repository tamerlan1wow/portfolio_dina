"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { BrandProject } from "@/data/portfolio";
import { AlterStarSigil, ReticleTarget } from "./NeoVectors";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { Lightbox, type LightboxImageItem } from "./Lightbox";
import { ContactModal } from "./ContactModal";

interface ProjectCaseClientProps {
  project: BrandProject;
  prevProject: BrandProject;
  nextProject: BrandProject;
}

export function ProjectCaseClient({
  project,
  prevProject,
  nextProject,
}: ProjectCaseClientProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const { allImages, srcToIndex } = useMemo(() => {
    const list: LightboxImageItem[] = [];
    const map = new Map<string, number>();

    project.sections.forEach((sec) => {
      sec.media.forEach((m) => {
        if (!map.has(m.src)) {
          map.set(m.src, list.length);
          list.push({
            src: m.src,
            alt: m.alt,
            title: `${project.displayTitle} · ${sec.title}`,
            category: `${sec.number} · ${project.year}`,
            description: m.caption ?? sec.subtitle,
          });
        }
      });
    });

    return { allImages: list, srcToIndex: map };
  }, [project]);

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
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const openImage = (src: string) => {
    const idx = srcToIndex.get(src);
    if (idx !== undefined) {
      setLightboxIdx(idx);
    }
  };

  return (
    <div id="top">
      <SiteHeader onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* Project-branded Hero */}
        <section
          className="case-hero"
          style={
            {
              "--case-bg": project.theme.bg,
              "--case-surface": project.theme.surface,
              "--case-ink": project.theme.ink,
              "--case-accent": project.theme.accent,
              "--case-accent-ink": project.theme.accentInk,
            } as React.CSSProperties
          }
        >
          <div className="wrap">
            <div className="case-back-row">
              <Link href="/#works" className="case-back-link">
                <span aria-hidden="true">←</span>
                <span>Все проекты</span>
              </Link>
              <span className="font-condensed" style={{ opacity: 0.72 }}>
                {project.category} · {project.year}
              </span>
            </div>

            <div className="case-hero-grid">
              <div>
                <div className="case-number-tag">
                  <AlterStarSigil width={16} height={18} />
                  <span>PROJECT {project.number}</span>
                  {project.badgeText && (
                    <span className="case-scope-pill">{project.badgeText}</span>
                  )}
                </div>
                <h1 className="case-title">{project.displayTitle}</h1>
                <p className="case-summary">{project.summary}</p>
              </div>

              <div className="case-meta-box">
                <div className="case-meta-row">
                  <span className="case-meta-label">ФОРМАТ РАБОТЫ</span>
                  <span className="case-meta-val">{project.role}</span>
                </div>

                <div className="case-meta-row">
                  <span className="case-meta-label">СОСТАВ ПРОЕКТА</span>
                  <span className="case-meta-val">
                    {project.deliverables.join(" · ")}
                  </span>
                </div>

                <div className="case-meta-row">
                  <span className="case-meta-label">ОРИГИНАЛЬНАЯ ПАЛИТРА</span>
                  <div className="case-swatches">
                    {project.palette.map((c) => (
                      <span key={c.hex} className="case-swatch-chip">
                        <span
                          className="case-swatch-color"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.hex}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {project.scopeNote && (
              <div className="case-scope-callout">
                <ReticleTarget className="scope-reticle" />
                <p>{project.scopeNote}</p>
              </div>
            )}

            {project.manifesto && (
              <blockquote className="case-manifesto">
                {project.manifesto}
              </blockquote>
            )}
          </div>
        </section>

        {/* Sequential Visual Chapters */}
        <section className="case-chapters">
          <div className="wrap case-chapters-inner">
            {project.sections.map((section) => {
              const layoutClass =
                section.layout === "grid-3"
                  ? "chapter-media-grid-3"
                  : section.layout === "showcase"
                    ? "chapter-media-showcase"
                    : section.layout === "banner"
                      ? "chapter-media-banner"
                      : section.layout === "logo-stage"
                        ? "chapter-media-logo-stage"
                        : section.layout === "series-equal"
                          ? "chapter-media-series-equal"
                          : "chapter-media-grid-2";

              const showPaletteBoard =
                section.layout === "palette" ||
                (project.slug === "alter" && section.number === "02") ||
                (project.slug === "dravix" && section.number === "01");

              return (
                <article
                  key={section.number}
                  className="chapter-block"
                  data-reveal
                >
                  <div className="chapter-head">
                    <div>
                      <div className="chapter-num">BLOCK {section.number}</div>
                      <h2 className="chapter-title">{section.title}</h2>
                      {section.subtitle && (
                        <p className="chapter-subtitle">{section.subtitle}</p>
                      )}
                    </div>
                    <p className="chapter-text">{section.text}</p>
                  </div>

                  {section.media.length > 0 && (
                    <div className={layoutClass}>
                      {section.media.map((item) => {
                        const isLogoStage = Boolean(item.lightStage || item.maxDisplayWidth);
                        return (
                          <figure
                            key={item.src}
                            className="case-figure"
                            role="button"
                            tabIndex={0}
                            aria-label={`Увеличить: ${item.alt}`}
                            onClick={() => openImage(item.src)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openImage(item.src);
                              }
                            }}
                          >
                            <div
                              className={`case-img-frame ${
                                isLogoStage ? "is-logo-stage" : ""
                              }`}
                              style={
                                item.lightStage
                                  ? { backgroundColor: item.lightStage }
                                  : undefined
                              }
                            >
                              <img
                                src={item.src}
                                alt={item.alt}
                                width={item.width}
                                height={item.height}
                                loading="lazy"
                                style={
                                  item.maxDisplayWidth
                                    ? {
                                        maxWidth: `${item.maxDisplayWidth}px`,
                                        margin: "0 auto",
                                      }
                                    : undefined
                                }
                              />
                            </div>
                            {item.caption && (
                              <figcaption className="case-figcaption">
                                <span>{item.caption}</span>
                                <span aria-hidden="true">↗</span>
                              </figcaption>
                            )}
                          </figure>
                        );
                      })}
                    </div>
                  )}

                  {showPaletteBoard && (
                    <div className="palette-board">
                      {project.palette.map((swatch) => (
                        <div key={swatch.hex} className="palette-tile">
                          <div
                            className="palette-tile-color"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="palette-tile-info">
                            <span className="palette-tile-name">
                              {swatch.name}
                            </span>
                            <span className="palette-tile-hex">
                              {swatch.hex}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.slug === "alter" &&
                    section.number === "02" &&
                    project.typography && (
                      <div className="type-specimen-row">
                        {project.typography.map((fontName) => (
                          <div key={fontName} className="type-specimen-card">
                            <span className="type-specimen-abc">
                              АБВ · ABC · 0123
                            </span>
                            <span className="type-specimen-name">
                              Фирменный шрифт: {fontName}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <section className="case-next-nav">
          <div className="wrap">
            <div className="case-next-grid">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="case-nav-card"
              >
                <span className="case-nav-dir">
                  ← ПРЕДЫДУЩИЙ ПРОЕКТ · {prevProject.number}
                </span>
                <span className="case-nav-title">
                  {prevProject.displayTitle}
                </span>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="case-nav-card is-right"
              >
                <span className="case-nav-dir">
                  СЛЕДУЮЩИЙ ПРОЕКТ · {nextProject.number} →
                </span>
                <span className="case-nav-title">
                  {nextProject.displayTitle}
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        onOpenContact={() => setContactOpen(true)}
        onScrollTop={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      />

      {lightboxIdx !== null && (
        <Lightbox
          items={allImages}
          index={lightboxIdx}
          onChangeIndex={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}
