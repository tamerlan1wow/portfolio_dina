"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { WorkItem } from "@/data/portfolio";

interface WorksMasonryProps {
  works: WorkItem[];
  onSelectWork: (workIndex: number, slideIndex: number) => void;
}

interface CardProps {
  work: WorkItem;
  workIndex: number;
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  onOpen: (workIndex: number, slideIndex: number) => void;
}

function MasonryCard({
  work,
  workIndex,
  isHovered,
  onHoverChange,
  onOpen,
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const primary = work.media[0];
  const isSlideshow = work.media.length > 1;
  // Cap displayed dots in card pill so wide slideshows stay clean like reference
  const previewSlides = useMemo(() => work.media.slice(0, 5), [work.media]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) {
            setRevealed(true);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isSlideshow || !inView) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % previewSlides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isSlideshow, inView, previewSlides.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(workIndex, slideIdx);
    }
  };

  return (
    <article
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`${work.title}, ${work.category}`}
      className={`card ${revealed ? "in" : ""} ${isHovered ? "is-hover" : ""} ${
        isSlideshow ? "has-dots" : ""
      }`}
      style={{
        transitionDelay: revealed ? `${(workIndex % 3) * 90}ms` : "0ms",
      }}
      onMouseEnter={() => onHoverChange(work.id)}
      onMouseLeave={() => onHoverChange(null)}
      onClick={() => onOpen(workIndex, slideIdx)}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`card-media ${loaded ? "is-loaded" : ""}`}
        style={{
          aspectRatio: `${primary.width} / ${primary.height}`,
        }}
      >
        {isSlideshow ? (
          previewSlides.map((m, i) => (
            <img
              key={m.src}
              src={m.src}
              alt={m.alt}
              loading={workIndex < 6 && i === 0 ? "eager" : "lazy"}
              decoding="async"
              onLoad={i === 0 ? () => setLoaded(true) : undefined}
              className={`card-slide ${i === slideIdx ? "active" : ""}`}
            />
          ))
        ) : (
          <img
            src={primary.src}
            alt={primary.alt}
            loading={workIndex < 6 ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`card-img ${loaded ? "loaded" : ""}`}
          />
        )}

        <div className="card-scrim" aria-hidden="true" />
        <div className="card-title">{work.title}</div>

        {isSlideshow && (
          <div
            className="dots"
            onClick={(e) => e.stopPropagation()}
            role="tablist"
            aria-label={`Слайды проекта ${work.title}`}
          >
            {previewSlides.map((m, i) => (
              <button
                key={m.src}
                type="button"
                role="tab"
                aria-selected={i === slideIdx}
                aria-label={`Слайд ${i + 1}`}
                className={`dot ${i === slideIdx ? "on" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIdx(i);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function WorksMasonry({ works, onSelectWork }: WorksMasonryProps) {
  const [colsCount, setColsCount] = useState(3);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w >= 1200) setColsCount(3);
      else if (w >= 810) setColsCount(2);
      else setColsCount(1);
    };

    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  useEffect(() => {
    let timeout: number | undefined;
    const onScroll = () => {
      setIsScrolling(true);
      setHoveredId(null);
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        setIsScrolling(false);
      }, 160);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timeout);
    };
  }, []);

  // Distribute items sequentially into the shortest column by aspect ratio
  const columns = useMemo(() => {
    const cols: Array<Array<{ work: WorkItem; index: number }>> = Array.from(
      { length: colsCount },
      () => []
    );
    const heights = new Array<number>(colsCount).fill(0);

    works.forEach((work, index) => {
      const first = work.media[0];
      const ratio = first.height / first.width;
      let shortest = 0;
      for (let i = 1; i < colsCount; i++) {
        if (heights[i] < heights[shortest]) {
          shortest = i;
        }
      }
      cols[shortest].push({ work, index });
      heights[shortest] += ratio + 0.06;
    });

    return cols;
  }, [works, colsCount]);

  const activeHover = isScrolling ? null : hoveredId;

  return (
    <div id="masonry" className={`masonry ${activeHover ? "hovering" : ""}`}>
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="masonry-col">
          {col.map(({ work, index }) => (
            <MasonryCard
              key={work.id}
              work={work}
              workIndex={index}
              isHovered={activeHover === work.id}
              onHoverChange={(id) => {
                if (!isScrolling) setHoveredId(id);
              }}
              onOpen={onSelectWork}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
