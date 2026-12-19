"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface LightboxImageItem {
  src: string;
  alt: string;
  title: string;
  category?: string;
  description?: string;
}

interface LightboxProps {
  items: LightboxImageItem[];
  index: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function Lightbox({
  items,
  index,
  onChangeIndex,
  onClose,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const current = items[index] ?? items[0];

  const goNext = useCallback(() => {
    setZoomed(false);
    onChangeIndex((index + 1) % items.length);
  }, [index, items.length, onChangeIndex]);

  const goPrev = useCallback(() => {
    setZoomed(false);
    onChangeIndex((index - 1 + items.length) % items.length);
  }, [index, items.length, onChangeIndex]);

  useEffect(() => {
    document.body.classList.add("modal-open");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "z" || e.key === "Z") setZoomed((z) => !z);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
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

  if (!current) return null;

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
      <div className="lb-top-actions">
        <button
          type="button"
          className={`lb-zoom-btn ${zoomed ? "is-active" : ""}`}
          aria-label={zoomed ? "Уменьшить масштаб" : "Приблизить изображение"}
          onClick={() => setZoomed((z) => !z)}
        >
          {zoomed ? "100% −" : "160% +"}
        </button>

        <button
          type="button"
          className="round lb-close"
          aria-label="Закрыть просмотр"
          onClick={onClose}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="round lb-prev"
            aria-label="Предыдущее изображение"
            onClick={goPrev}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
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
            aria-label="Следующее изображение"
            onClick={goNext}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5.75 3.25L10.5 8L5.75 12.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </>
      )}

      <div
        className={`lb-stage ${zoomed ? "is-zoomed" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="lb-media-box">
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className={zoomed ? "is-zoomed" : ""}
            onClick={() => setZoomed((z) => !z)}
          />
        </div>
      </div>

      <div className="lb-info">
        <div>
          <div className="lb-title">{current.title}</div>
          {current.description && (
            <p className="lb-desc-inline">{current.description}</p>
          )}
        </div>
        <div className="lb-meta">
          {current.category && <span>{current.category}</span>}
          {items.length > 1 && (
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
