"use client";

import { useEffect, useRef } from "react";

interface CursorTrailProps {
  images: string[];
  className?: string;
  /** Restrict trail spawning to top hero viewport scroll range */
  heroOnly?: boolean;
}

export function CursorTrail({
  images,
  className = "",
  heroOnly = false,
}: CursorTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || images.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Preload trail images quietly
    images.forEach((src) => {
      const pre = new Image();
      pre.src = src;
    });

    let lastX = -999;
    let lastY = -999;
    let index = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (heroOnly && window.scrollY > window.innerHeight * 0.6) return;

      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Avoid covering the top nav links inside the hero
      if (heroOnly && y < 170) return;

      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist < 80) return;

      lastX = x;
      lastY = y;

      const src = images[index % images.length];
      index += 1;

      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.className = "trail-item";
      const isSmall = window.innerWidth <= 810;
      const w = isSmall ? 140 : 200;
      const h = isSmall ? 175 : 250;
      img.style.left = `${x - w / 2}px`;
      img.style.top = `${y - h / 2}px`;

      container.appendChild(img);

      const enterAnim = img.animate(
        [
          {
            opacity: 0,
            transform: "scale(0.5) rotateX(50deg)",
            filter: "blur(5px)",
          },
          {
            opacity: 1,
            transform: "scale(1) rotateX(0deg)",
            filter: "blur(0px)",
          },
        ],
        {
          duration: 450,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      enterAnim.onfinish = () => {
        setTimeout(() => {
          const exitAnim = img.animate(
            [
              {
                opacity: 1,
                transform: "scale(1)",
                filter: "blur(0px)",
              },
              {
                opacity: 0,
                transform: "scale(0.5)",
                filter: "blur(10px)",
              },
            ],
            {
              duration: 400,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "forwards",
            }
          );
          exitAnim.onfinish = () => {
            img.remove();
          };
        }, 500);
      };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [images, heroOnly]);

  return <div ref={containerRef} className={`trail ${className}`} aria-hidden="true" />;
}
