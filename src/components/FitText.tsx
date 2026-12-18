"use client";

import { useEffect, useRef } from "react";

interface FitTextProps {
  text: string;
  as?: "h1" | "p";
  className?: string;
  id?: string;
  /** Optional fraction of viewport height to cap font height so giant text never overlaps topbar on short screens */
  maxViewportHeightRatio?: number;
}

export function FitText({
  text,
  as = "p",
  className = "",
  id,
  maxViewportHeightRatio,
}: FitTextProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    const span = spanRef.current;
    if (!el || !span) return;

    const fit = () => {
      const targetWidth = el.clientWidth - 4;
      if (targetWidth <= 0) return;

      el.style.fontSize = "100px";
      const rect = span.getBoundingClientRect();
      if (rect.width > 0) {
        let nextSize = (targetWidth / rect.width) * 100;
        if (maxViewportHeightRatio && rect.height > 0) {
          const maxH = window.innerHeight * maxViewportHeightRatio;
          const heightCapped = (maxH / rect.height) * 100;
          nextSize = Math.min(nextSize, heightCapped);
        }
        el.style.fontSize = `${nextSize}px`;
      }
    };

    fit();

    const ro = new ResizeObserver(() => {
      fit();
    });
    ro.observe(el);
    window.addEventListener("resize", fit);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(fit);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [text, maxViewportHeightRatio]);

  const Tag = as;

  return (
    <Tag ref={containerRef} id={id} className={`fit ${className}`}>
      <span ref={spanRef}>{text}</span>
    </Tag>
  );
}
