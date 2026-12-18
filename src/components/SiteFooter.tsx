"use client";

import { SITE_META } from "@/data/portfolio";
import { FitText } from "./FitText";
import { NeoTribalWing } from "./NeoVectors";
import { RollButton } from "./RollButton";

interface SiteFooterProps {
  onOpenContact: () => void;
  onScrollTop: () => void;
}

export function SiteFooter({ onOpenContact, onScrollTop }: SiteFooterProps) {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <div className="footer-wing-center" data-reveal>
          <NeoTribalWing chrome className="footer-wing-svg" />
        </div>

        <div className="footer-cta-panel">
          <div data-reveal>
            <h2 className="footer-headline">
              Открыта к проектам, стажировкам и работе в дизайн-команде
            </h2>
            <p className="footer-sub">
              Если вы ищете начинающего графического дизайнера с интересом к айдентике,
              упаковке, плакатам и векторным экспериментам, напишите мне.
            </p>
          </div>

          <div className="footer-contacts-col" data-reveal>
            <div className="social-cards">
              {SITE_META.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="social-card"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenContact();
                  }}
                >
                  <span>{s.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            <div>
              <RollButton
                label={SITE_META.ctaLabel}
                className="lime"
                onClick={onOpenContact}
              />
            </div>
          </div>
        </div>

        <FitText
          text={SITE_META.lastName}
          as="p"
          className="footer-big-name"
        />

        <div className="footer-bottom">
          <span>© 2026 {SITE_META.fullName}</span>
          <span>{SITE_META.tagline}</span>
          <a
            href="#top"
            className="back-top-btn"
            onClick={(e) => {
              e.preventDefault();
              onScrollTop();
            }}
          >
            <span>Наверх</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
