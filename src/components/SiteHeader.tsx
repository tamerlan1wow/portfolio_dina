"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_META, WHATSAPP_URL } from "@/data/portfolio";
import { AlterStarSigil } from "./NeoVectors";
import { RollButton } from "./RollButton";

interface SiteHeaderProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: "Проекты", href: "/#works" },
  { label: "Posters", href: "/#posters" },
  { label: "Обо мне", href: "/#about" },
  { label: "Навыки", href: "/#team" },
  { label: "Контакты", href: "/#contact" },
];

export function SiteHeader({ onOpenContact }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand-mark">
            <AlterStarSigil className="brand-mark-star" />
            <span>{SITE_META.fullName}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Навигация по портфолио">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <div className="header-cta-desktop">
              <RollButton label={SITE_META.ctaLabel} href={WHATSAPP_URL} external />
            </div>

            <button
              type="button"
              className={`burger ${menuOpen ? "open" : ""}`}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`m-drawer ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button
          type="button"
          className="m-drawer-close"
          aria-label="Закрыть меню"
          onClick={() => setMenuOpen(false)}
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
          <Link href="/" onClick={() => setMenuOpen(false)}>
            Главная
          </Link>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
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
                  {s.shortLabel} ↗
                </a>
              ) : (
                <a
                  key={s.label}
                  href={s.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    onOpenContact();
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
    </>
  );
}
