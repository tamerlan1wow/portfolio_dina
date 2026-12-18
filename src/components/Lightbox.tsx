"use client";

import { useCallback, useEffect, useRef } from "react";
import type { ColorSwatch, MediaItem } from "@/data/portfolio";

export interface LightboxEntry {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  palette?: ColorSwatch[];
  typography?: string[];
  media: MediaItem[];
}

interface LightboxProps {
  items: LightboxEntry[];
  itemIndex: number;
  slideIndex: number;
  onChange: (nextItemIndex: number, nextSlideIndex: number) => void;
  onClose: () => void;
}

export function Lightbox({
  items,
  itemIndex,
  slideIndex,
  onChange,
  onClose,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current = items[itemIndex];
  const slides = current.media;
  const activeSlide = slides[slideIndex] ?? slides[0];

  const goNext = useCallback(() => {
    if (slideIndex < slides.length - 1) {
      onChange(itemIndex, slideIndex + 1);
    } else {
      const nextItem = (itemIndex + 1) % items.length;
      onChange(nextItem, 0);
    }
  }, [itemIndex, items.length, onChange, slideIndex, slides.length]);

  const goPrev = useCallback(() => {
    if (slideIndex > 0) {
      onChange(itemIndex, slideIndex - 1);
    } else {
      const prevItem = (itemIndex - 1 + items.length) % items.length;
      const prevLastSlide = Math.max(0, items[prevItem].media.length - 1);
      onChange(prevItem, prevLastSlide);
    }
  }, [itemIndex, items, onChange, slideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      id="lightbox"
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top-left description column */}
      <aside className="lb-desc">
        <p>{current.description}</p>

        {current.palette && current.palette.length > 0 && (
          <div className="lb-swatches" aria-label="Цветовая палитра">
            {current.palette.map((c) => (
              <span key={c.hex} className="lb-swatch">
                <span
                  className="lb-swatch-dot"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.hex}</span>
              </span>
            ))}
          </div>
        )}

        {current.typography && current.typography.length > 0 && (
          <div className="lb-fonts">
            Шрифты: {current.typography.join(" · ")}
          </div>
        )}
      </aside>

      {/* Close button */}
      <button
        type="button"
        className="round lb-close"
        aria-label="Закрыть просмотр"
        onClick={onClose}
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

      {/* Prev / Next arrows */}
      <button
        type="button"
        className="round lb-prev"
        aria-label="Предыдущий кадр"
        onClick={goPrev}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M10.25 3.25L5.5 8L10.25 12.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <button
        type="button"
        className="round lb-next"
        aria-label="Следующий кадр"
        onClick={goNext}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M5.75 3.25L10.5 8L5.75 12.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Centered media stage */}
      <div
        className="lb-stage"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="lb-media-box">
          <img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.alt}
            onClick={goNext}
          />
        </div>

        {slides.length > 1 && (
          <div className="dots lb-dots" role="tablist" aria-label="Слайды проекта">
            {slides.map((m, i) => (
              <button
                key={m.src}
                type="button"
                role="tab"
                aria-selected={i === slideIndex}
                aria-label={`Слайд ${i + 1} из ${slides.length}`}
                className={`dot ${i === slideIndex ? "on" : ""}`}
                onClick={() => onChange(itemIndex, i)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom metadata bar */}
      <div className="lb-info">
        <div className="lb-title">{current.title}</div>
        <div className="lb-meta">
          {slides.length > 1 && (
            <span className="lb-counter">
              {String(slideIndex + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          )}
          <span>{current.category}</span>
          <span>{current.year}</span>
        </div>
      </div>
    </div>
  );
}
