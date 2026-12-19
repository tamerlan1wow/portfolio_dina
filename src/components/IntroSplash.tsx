"use client";

import { useEffect, useState } from "react";
import { AlterStarSigil, ChromeStarBadge } from "./NeoVectors";

const SPLASH_KEY = "dina_portfolio_intro_seen_v2";

export function IntroSplash() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    try {
      if (sessionStorage.getItem(SPLASH_KEY)) return;
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1550);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2150);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`intro-splash ${exiting ? "is-exiting" : ""}`}
      role="status"
      aria-label="Загрузка портфолио Дины Шаймергеновой"
      onClick={() => {
        setExiting(true);
        window.setTimeout(() => setVisible(false), 450);
      }}
    >
      <div className="intro-splash-inner">
        <div className="intro-badges">
          <span className="intro-badge-icon">
            <AlterStarSigil width={18} height={20} />
          </span>
          <span className="intro-badge-icon is-lime">
            <ChromeStarBadge width={18} height={18} />
          </span>
          <span className="intro-badge-icon">26</span>
        </div>

        <p className="intro-kicker">ДОБРО ПОЖАЛОВАТЬ В ПОРТФОЛИО</p>
        <h2 className="intro-title">PORTFOLIO</h2>
        <div className="intro-caliper">
          <span>ШАЙМЕРГЕНОВА ДИНА · GRAPHIC DESIGN</span>
        </div>
      </div>
    </div>
  );
}
