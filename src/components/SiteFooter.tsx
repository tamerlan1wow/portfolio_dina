"use client";

import { SITE_META, TRAIL_IMAGES, WHATSAPP_URL } from "@/data/portfolio";
import { CursorTrail } from "./CursorTrail";
import { FitText } from "./FitText";
import { NeoTribalWing } from "./NeoVectors";
import { RollButton } from "./RollButton";

interface SiteFooterProps {
  onOpenContact: () => void;
  onScrollTop: () => void;
}

export function SiteFooter({ onOpenContact, onScrollTop }: SiteFooterProps) {
  return (
    <footer id="contact" className="footer">
      <div className="footer-wing-wrap" data-reveal>
        <NeoTribalWing chrome className="footer-wing-svg" />
      </div>

      <div className="grid4 footer-top">
        <div data-reveal>
          <span className="col-title">Направления</span>
          <ul className="col-list">
            {SITE_META.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div data-reveal style={{ transitionDelay: "90ms" }}>
          <span className="col-title">Образование и диплом</span>
          <ul className="col-list">
            {SITE_META.educationSummary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div data-reveal style={{ transitionDelay: "180ms" }}>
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
                    {s.label} ↗
                  </a>
                ) : (
                  <a
                    href={s.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenContact();
                    }}
                  >
                    {s.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="right footer-cta-col" data-reveal style={{ transitionDelay: "260ms" }}>
          <RollButton label={SITE_META.ctaLabel} href={WHATSAPP_URL} external />
          <button
            type="button"
            className="footer-brief-link"
            onClick={onOpenContact}
          >
            Или заполнить короткий бриф ↗
          </button>
        </div>
      </div>

      {/* Interactive 3D poster trail over surname */}
      <CursorTrail images={TRAIL_IMAGES} className="footer-trail" />

      {/* Giant edge-to-edge display surname */}
      <FitText text={SITE_META.lastName} as="p" className="footer-name" />

      {/* Footer bottom bar */}
      <div className="grid4 footer-bottom">
        <span>© 2026 {SITE_META.fullName}</span>
        <span>{SITE_META.updatedLabel}</span>
        <a
          href="#top"
          className="last-col right"
          onClick={(e) => {
            e.preventDefault();
            onScrollTop();
          }}
        >
          Наверх ↑
        </a>
      </div>
    </footer>
  );
}
