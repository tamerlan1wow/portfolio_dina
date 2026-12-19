"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_META } from "@/data/portfolio";
import { AlterStarSigil } from "./NeoVectors";

interface LanyardState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
}

export function LanyardCard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const dragStartRef = useRef({ ptrX: 0, ptrY: 0, startX: 0, startY: 0 });
  const physRef = useRef<LanyardState>({
    x: 18,
    y: 0,
    vx: -4.2,
    vy: 0,
    rot: 7,
    vrot: -1.4,
  });

  const [renderPos, setRenderPos] = useState({ x: 0, y: 0, rot: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const stiffness = 0.082;
    const damping = 0.89;

    const tick = () => {
      const s = physRef.current;

      if (!draggingRef.current) {
        const ax = -stiffness * s.x;
        const ay = -stiffness * s.y;
        s.vx = (s.vx + ax) * damping;
        s.vy = (s.vy + ay) * damping;
        s.x += s.vx;
        s.y += s.vy;

        const targetRot = Math.max(-24, Math.min(24, s.x * 0.22 + s.vx * 1.15));
        const arot = (targetRot - s.rot) * 0.14;
        s.vrot = (s.vrot + arot) * 0.84;
        s.rot += s.vrot;
      }

      setRenderPos({
        x: Math.round(s.x * 100) / 100,
        y: Math.round(s.y * 100) / 100,
        rot: Math.round(s.rot * 100) / 100,
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setIsDragging(true);
    setInteracted(true);
    dragStartRef.current = {
      ptrX: e.clientX,
      ptrY: e.clientY,
      startX: physRef.current.x,
      startY: physRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.ptrX;
    const dy = e.clientY - dragStartRef.current.ptrY;

    const nextX = Math.max(-96, Math.min(96, dragStartRef.current.startX + dx));
    const nextY = Math.max(-36, Math.min(72, dragStartRef.current.startY + dy));

    const prevX = physRef.current.x;
    const prevY = physRef.current.y;
    physRef.current.vx = (nextX - prevX) * 0.65;
    physRef.current.vy = (nextY - prevY) * 0.65;
    physRef.current.x = nextX;
    physRef.current.y = nextY;
    physRef.current.rot = Math.max(-26, Math.min(26, nextX * 0.24));
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
  };

  const anchorX = 140;
  const anchorY = 0;
  const endX = 140 + renderPos.x;
  const endY = 82 + renderPos.y;
  const ctrlX = 140 + renderPos.x * 0.32;
  const ctrlY = 44 + renderPos.y * 0.4;

  return (
    <div ref={containerRef} className="lanyard-stage">
      <svg
        className="lanyard-strap-svg"
        viewBox="0 0 280 180"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="strap-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#A6ACB8" />
            <stop offset="100%" stopColor="#3B3E45" />
          </linearGradient>
        </defs>
        <rect x="116" y="0" width="48" height="7" rx="2" fill="#18191C" />
        <rect x="122" y="5" width="36" height="2" fill="#C8FF00" />
        <path
          d={`M${anchorX - 11} ${anchorY + 4} Q${ctrlX - 10} ${ctrlY} ${endX - 9} ${endY}`}
          stroke="#18191C"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={`M${anchorX + 11} ${anchorY + 4} Q${ctrlX + 10} ${ctrlY} ${endX + 9} ${endY}`}
          stroke="#25272C"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={`M${anchorX} ${anchorY + 6} Q${ctrlX} ${ctrlY} ${endX} ${endY}`}
          stroke="#C8FF00"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          opacity="0.85"
        />
        <rect
          x={endX - 13}
          y={endY - 6}
          width="26"
          height="14"
          rx="4"
          fill="url(#strap-metal)"
          stroke="#18191C"
          strokeWidth="1.5"
        />
      </svg>

      <div
        className={`lanyard-card ${isDragging ? "is-dragging" : ""}`}
        style={{
          transform: `translate3d(${renderPos.x}px, ${renderPos.y}px, 0) rotate(${renderPos.rot}deg)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="group"
        aria-label="Интерактивный бейдж дизайнера Дины Шаймергеновой — можно потянуть"
      >
        <div className="lanyard-slot" aria-hidden="true" />

        <div className="lanyard-card-head">
          <span className="lanyard-brand">
            <AlterStarSigil width={14} height={16} />
            <span>DINA · ID 2026</span>
          </span>
          <span className="lanyard-status-dot" title="Открыта к проектам" />
        </div>

        <div className="lanyard-photo-wrap">
          <img
            src={SITE_META.portrait.src}
            alt={SITE_META.portrait.alt}
            draggable={false}
          />
          <div
            className="lanyard-glare"
            style={{
              backgroundPosition: `${50 + renderPos.rot * 2}% 50%`,
            }}
          />
        </div>

        <div className="lanyard-card-body">
          <div className="lanyard-name">ДИНА ШАЙМЕРГЕНОВА</div>
          <div className="lanyard-role">GRAPHIC DESIGNER</div>
          <div className="lanyard-bar">
            <span>АЙДЕНТИКА · УПАКОВКА</span>
            <span className="lanyard-code">KZ / 26</span>
          </div>
        </div>

        {!interacted && (
          <span className="lanyard-drag-hint">Потяни бейдж</span>
        )}
      </div>
    </div>
  );
}
