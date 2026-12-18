import type { SVGProps } from "react";

type VectorProps = SVGProps<SVGSVGElement> & {
  chrome?: boolean;
};

/**
 * Sharp asymmetric 4-point star motif echoing the original ALTER mark.
 */
export function AlterStarSigil({
  chrome = false,
  className = "",
  ...props
}: VectorProps) {
  const gradId = "alter-star-chrome";
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {chrome && (
        <defs>
          <linearGradient id={gradId} x1="15" y1="8" x2="105" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="32%" stopColor="#C4C7CE" />
            <stop offset="56%" stopColor="#6E727D" />
            <stop offset="82%" stopColor="#EFF1F5" />
            <stop offset="100%" stopColor="#9FA4B0" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M66 4C67.5 34 73 50 112 56C74 62 68 78 64 136C59 80 51 64 10 58C49 52 60 35 66 4Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M27 64C28 77 32 84 48 87C32 90 28 97 27 116C25 97 21 90 4 87C21 84 25 77 27 64Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Flowing symmetrical neo-tribal ornamental wing (cyber-sigilism inspired, balanced & crisp).
 */
export function NeoTribalWing({
  chrome = false,
  className = "",
  ...props
}: VectorProps) {
  const gradId = "neo-wing-chrome";
  return (
    <svg
      viewBox="0 0 420 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {chrome && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="48" x2="420" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9EA3AE" />
            <stop offset="28%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#848996" />
            <stop offset="72%" stopColor="#F5F7FA" />
            <stop offset="100%" stopColor="#9EA3AE" />
          </linearGradient>
        </defs>
      )}
      {/* Central sharp diamond-star */}
      <path
        d="M210 8C213 32 222 43 246 48C222 53 213 64 210 88C207 64 198 53 174 48C198 43 207 32 210 8Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      {/* Left flowing tapered organic curves */}
      <path
        d="M174 48C148 48 134 24 98 22C66 20 40 36 8 46C42 42 70 30 98 33C126 36 142 52 174 48Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M178 52C154 57 136 78 102 78C76 78 56 66 36 58C60 62 78 70 102 68C128 66 148 53 178 52Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
        opacity="0.72"
      />
      {/* Right mirrored flowing tapered organic curves */}
      <path
        d="M246 48C272 48 286 24 322 22C354 20 380 36 412 46C378 42 350 30 322 33C294 36 278 52 246 48Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M242 52C266 57 284 78 318 78C344 78 364 66 384 58C360 62 342 70 318 68C292 66 272 53 242 52Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
        opacity="0.72"
      />
      {/* Delicate outer orbital threads */}
      <path
        d="M126 48C152 34 176 28 210 28C244 28 268 34 294 48"
        stroke={chrome ? `url(#${gradId})` : "currentColor"}
        strokeWidth="1.25"
        opacity="0.55"
      />
      <path
        d="M126 48C152 62 176 68 210 68C244 68 268 62 294 48"
        stroke={chrome ? `url(#${gradId})` : "currentColor"}
        strokeWidth="1.25"
        opacity="0.55"
      />
    </svg>
  );
}

/**
 * Abstract cyber-organic orbital sigil emblem with tilted rings & inner star.
 */
export function CyberSigilOrb({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <ellipse
        cx="90"
        cy="90"
        rx="78"
        ry="28"
        transform="rotate(-24 90 90)"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.65"
      />
      <ellipse
        cx="90"
        cy="90"
        rx="78"
        ry="28"
        transform="rotate(24 90 90)"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.45"
      />
      <circle
        cx="90"
        cy="90"
        r="46"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity="0.5"
      />
      {/* Axial sharp needles */}
      <path
        d="M90 8L93 74L154 90L93 106L90 172L87 106L26 90L87 74L90 8Z"
        fill="currentColor"
      />
      <circle cx="90" cy="90" r="8" fill="var(--orb-core, #F4F2EC)" />
    </svg>
  );
}

/**
 * Full-width editorial vector divider with tapered linework and star node.
 */
export function VectorSectionDivider({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="0" y1="22" x2="548" y2="22" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
      <line x1="652" y1="22" x2="1200" y2="22" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
      <path
        d="M600 3C602 15 609 20 634 22C609 24 602 29 600 41C598 29 591 24 566 22C591 20 598 15 600 3Z"
        fill="currentColor"
      />
      <path
        d="M524 22C542 15 554 14 568 22C554 30 542 29 524 22Z"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M676 22C658 15 646 14 632 22C646 30 658 29 676 22Z"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Compact Y2K chrome diamond-star accent icon.
 */
export function ChromeStarBadge({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="chrome-badge-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#BFC4CE" />
          <stop offset="60%" stopColor="#5F6470" />
          <stop offset="88%" stopColor="#EEF0F6" />
          <stop offset="100%" stopColor="#9DA2AE" />
        </linearGradient>
      </defs>
      <path
        d="M18 1C19.4 11.4 24.6 16.6 35 18C24.6 19.4 19.4 24.6 18 35C16.6 24.6 11.4 19.4 1 18C11.4 16.6 16.6 11.4 18 1Z"
        fill="url(#chrome-badge-grad)"
      />
    </svg>
  );
}

/**
 * Curved neo-tribal contour halo framing Dina's portrait.
 */
export function PortraitAuraVector({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 340 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M22 68C22 30 56 14 112 14H244C294 14 322 42 322 96V334C322 384 290 406 232 406H94C46 406 22 380 22 326"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.35"
      />
      <path
        d="M312 18C314 34 320 40 336 42C320 44 314 50 312 66C310 50 304 44 288 42C304 40 310 34 312 18Z"
        fill="currentColor"
      />
      <path
        d="M28 356C29.5 369 34 374 47 376C34 378 29.5 383 28 396C26.5 383 22 378 9 376C22 374 26.5 369 28 356Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Nine distinct custom neo-tribal / vector graphic marks for the "What I Can Bring to Your Team" grid.
 */
export function TeamGlyph({
  index,
  className = "",
}: {
  index: number;
  className?: string;
}) {
  const paths = [
    // 0: Moodboards & references (organic grid + star)
    <>
      <rect x="6" y="6" width="14" height="14" stroke="currentColor" strokeWidth="1.4" />
      <rect x="24" y="6" width="10" height="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 24C14 28.5 16 30 20 31C16 32 14 33.5 13 38C12 33.5 10 32 6 31C10 30 12 28.5 13 24Z" fill="currentColor" />
    </>,
    // 1: Visual concepts (orbital eye/lens)
    <>
      <path d="M4 20C10 10 30 10 36 20C30 30 10 30 4 20Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 8C21.2 15 24 18.8 31 20C24 21.2 21.2 25 20 32C18.8 25 16 21.2 9 20C16 18.8 18.8 15 20 8Z" fill="currentColor" />
    </>,
    // 2: Brand identity (interlocked diamond lattice)
    <>
      <path d="M20 4L34 20L20 36L6 20L20 4Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 11L27 20L20 29L13 20L20 11Z" fill="currentColor" />
    </>,
    // 3: Logos & signature elements (asymmetric ALTER-inspired star)
    <>
      <path d="M22 4C23 14 26 18 36 20C26 22 23 26 22 36C20.5 26 17 22 6 20C17 18 20.5 14 22 4Z" fill="currentColor" />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" opacity="0.6" />
    </>,
    // 4: Advertising graphics (sharp diagonal ray burst)
    <>
      <path d="M6 32L32 6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 6H34V26" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 14C11 18 13 20 17 21C13 22 11 24 10 28C9 24 7 22 3 21C7 20 9 18 10 14Z" fill="currentColor" />
    </>,
    // 5: Print & editorial (folded spread + axis)
    <>
      <path d="M6 9L19 12V32L6 29V9Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M34 9L21 12V32L34 29V9Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="8" r="2" fill="currentColor" />
    </>,
    // 6: Packaging concepts (isometric cube with star vertex)
    <>
      <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 12.5L20 20L33 12.5M20 20V35" stroke="currentColor" strokeWidth="1.4" />
    </>,
    // 7: Presentations (layered deck slides)
    <>
      <rect x="6" y="8" width="22" height="16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 28H34V14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M17 11C17.8 14 19 15.2 22 16C19 16.8 17.8 18 17 21C16.2 18 15 16.8 12 16C15 15.2 16.2 14 17 11Z" fill="currentColor" />
    </>,
    // 8: Graphic assets & mockups (orbital vector pen / node)
    <>
      <ellipse cx="20" cy="20" rx="15" ry="7" transform="rotate(-30 20 20)" stroke="currentColor" strokeWidth="1.3" />
      <ellipse cx="20" cy="20" rx="15" ry="7" transform="rotate(30 20 20)" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="20" r="3.2" fill="currentColor" />
    </>,
  ];

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {paths[index % paths.length]}
    </svg>
  );
}
