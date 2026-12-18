"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PosterItem } from "@/data/portfolio";

interface PosterWallProps {
  posters: PosterItem[];
  onSelectPoster: (posterIndex: number) => void;
}

export function PosterWall({ posters, onSelectPoster }: PosterWallProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<number[]>(() =>
    posters.map((_, i) => i)
  );
  const [inView, setInView] = useState(false);

  const isAnimatingRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const hoveredRef = useRef(false);

  const getStepPx = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return 0;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const stepNext = useCallback(
    (duration = 1200) => {
      const track = trackRef.current;
      if (!track || isAnimatingRef.current) return;
      const step = getStepPx();
      if (!step) return;

      isAnimatingRef.current = true;
      track.style.transition = `transform ${duration}ms cubic-bezier(0.65, 0, 0.35, 1)`;
      track.style.transform = `translate3d(-${step}px, 0, 0)`;

      const finish = () => {
        track.style.transition = "none";
        track.style.transform = "translate3d(0, 0, 0)";
        setOrder((prev) => {
          const [first, ...rest] = prev;
          return [...rest, first];
        });
        isAnimatingRef.current = false;
      };

      window.setTimeout(finish, duration + 20);
    },
    [getStepPx]
  );

  const stepPrev = useCallback(
    (duration = 650) => {
      const track = trackRef.current;
      if (!track || isAnimatingRef.current) return;
      const step = getStepPx();
      if (!step) return;

      isAnimatingRef.current = true;
      setOrder((prev) => {
        const last = prev[prev.length - 1];
        return [last, ...prev.slice(0, -1)];
      });

      requestAnimationFrame(() => {
        if (!trackRef.current) return;
        trackRef.current.style.transition = "none";
        trackRef.current.style.transform = `translate3d(-${step}px, 0, 0)`;
        // Force reflow
        void trackRef.current.offsetWidth;
        trackRef.current.style.transition = `transform ${duration}ms cubic-bezier(0.65, 0, 0.35, 1)`;
        trackRef.current.style.transform = "translate3d(0, 0, 0)";

        window.setTimeout(() => {
          if (trackRef.current) {
            trackRef.current.style.transition = "none";
          }
          isAnimatingRef.current = false;
        }, duration + 20);
      });
    },
    [getStepPx]
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (
        !isAnimatingRef.current &&
        !hoveredRef.current &&
        Date.now() > pauseUntilRef.current
      ) {
        stepNext(1250);
      }
    }, 2200);

    return () => window.clearInterval(timer);
  }, [inView, stepNext]);

  const handleManualPrev = () => {
    pauseUntilRef.current = Date.now() + 2600;
    stepPrev(650);
  };

  const handleManualNext = () => {
    pauseUntilRef.current = Date.now() + 2600;
    stepNext(650);
  };

  return (
    <div
      ref={wrapRef}
      className="wall-wrap"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div className="wall">
        <div ref={trackRef} className="wall-track">
          {order.map((posterIdx) => {
            const poster = posters[posterIdx];
            return (
              <div
                key={poster.id}
                role="button"
                tabIndex={0}
                className="wall-item"
                aria-label={`${poster.title}, ${poster.category}`}
                onClick={() => onSelectPoster(posterIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectPoster(posterIdx);
                  }
                }}
              >
                <img
                  src={poster.src}
                  alt={poster.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="wall-item-caption">{poster.title}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="wall-nav">
        <button
          type="button"
          className="round"
          aria-label="Предыдущий плакат"
          onClick={handleManualPrev}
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
          className="round"
          aria-label="Следующий плакат"
          onClick={handleManualNext}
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
      </div>
    </div>
  );
}
