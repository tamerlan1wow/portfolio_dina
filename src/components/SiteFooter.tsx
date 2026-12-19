"use client";

import { SITE_META } from "@/data/portfolio";
import { FitText } from "./FitText";
import { NeoTribalWing, WireframeMeshDivider } from "./NeoVectors";

interface SiteFooterProps {
  onOpenContact?: () => void;
  onScrollTop: () => void;
  compact?: boolean;
}

export function SiteFooter({
  onOpenContact,
  onScrollTop,
  compact = false,
}: SiteFooterProps) {
  return (
    <footer className={`site-footer ${compact ? "is-compact" : ""}`}>
      <div className="footer-mesh-strip" aria-hidden="true">
        <WireframeMeshDivider withLimeRule={false} />
      </div>

      <div className="wrap">
        <div className="footer-wing-center" data-reveal>
          <NeoTribalWing chrome className="footer-wing-svg" />
        </div>

        {compact && (
          <div className="footer-compact-row">
            <div className="footer-compact-links">
              {SITE_META.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="connect-card"
                  onClick={(e) => {
                    if (s.href === "#contact" && onOpenContact) {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                >
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}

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
          </a>
        </div>
      </div>
    </footer>
  );
}
