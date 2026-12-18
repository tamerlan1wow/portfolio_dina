"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_META } from "@/data/portfolio";
import { AlterStarSigil } from "./NeoVectors";
import { RollButton } from "./RollButton";

interface SiteHeaderProps {
  dark?: boolean;
  isHome?: boolean;
  onNavigateHash?: (selector: string) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: "Работы", hash: "#works" },
  { label: "Плакаты", hash: "#posters" },
  { label: "Обо мне", hash: "#about" },
  { label: "Команде", hash: "#team" },
  { label: "Контакты", hash: "#contact" },
];

export function SiteHeader({
  dark = false,
  isHome = false,
  onNavigateHash,
  onOpenContact,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    setMenuOpen(false);
    if (isHome && onNavigateHash) {
      e.preventDefault();
      onNavigateHash(hash);
    }
  };

  return (
    <>
      <header className={`site-header ${dark ? "is-dark" : ""}`}>
        <div className="wrap header-inner">
          {isHome ? (
            <a
              href="#top"
              className="brand-mark"
              onClick={(e) => handleNavClick(e, "#top")}
            >
              <AlterStarSigil className="brand-mark-star" />
              <span>{SITE_META.fullName}</span>
            </a>
          ) : (
            <Link href="/" className="brand-mark">
              <AlterStarSigil className="brand-mark-star" />
              <span>{SITE_META.fullName}</span>
            </Link>
          )}

          <nav className="desktop-nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) =>
              isHome ? (
                <a
                  key={item.hash}
                  href={item.hash}
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, item.hash)}
                >
                  {item.label}
                </a>
              ) : (
                <Link key={item.hash} href={`/${item.hash}`} className="nav-link">
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="header-actions">
            <div className="header-cta-desktop">
              <RollButton label={SITE_META.ctaLabel} onClick={onOpenContact} />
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

      <div
        className={`m-drawer ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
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
          {isHome ? (
            <a href="#top" onClick={(e) => handleNavClick(e, "#top")}>
              Главная
            </a>
          ) : (
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Главная
            </Link>
          )}
          {NAV_ITEMS.map((item) =>
            isHome ? (
              <a
                key={item.hash}
                href={item.hash}
                onClick={(e) => handleNavClick(e, item.hash)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.hash}
                href={`/${item.hash}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="m-drawer-foot">
          <div className="m-drawer-socials">
            {SITE_META.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  onOpenContact();
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
          <RollButton
            label={SITE_META.ctaLabel}
            className="lime"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
          />
        </div>
      </div>
    </>
  );
}
