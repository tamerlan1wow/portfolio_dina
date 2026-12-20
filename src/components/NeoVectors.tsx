import type { SVGProps } from "react";

type VectorProps = SVGProps<SVGSVGElement> & {
  chrome?: boolean;
  outlined?: boolean;
};

/**
 * Sharp asymmetric 4-point star motif echoing the original ALTER mark and PDF cover star.
 */
export function AlterStarSigil({
  chrome = false,
  outlined = false,
  className = "",
  ...props
}: VectorProps) {
  const gradId = "alter-star-chrome-v3";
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
            <stop offset="35%" stopColor="#C4C7CE" />
            <stop offset="60%" stopColor="#6E727D" />
            <stop offset="85%" stopColor="#EFF1F5" />
            <stop offset="100%" stopColor="#9FA4B0" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M66 6C67.5 34 73 50 110 56C74 62 68 78 64 134C59 80 51 64 12 58C49 52 60 35 66 6Z"
        fill={outlined ? "#FFFFFF" : chrome ? `url(#${gradId})` : "currentColor"}
        stroke={outlined ? "#111111" : "none"}
        strokeWidth={outlined ? "2.4" : undefined}
      />
      {!outlined && (
        <path
          d="M27 64C28 77 32 84 48 87C32 90 28 97 27 116C25 97 21 90 4 87C21 84 25 77 27 64Z"
          fill={chrome ? `url(#${gradId})` : "currentColor"}
          opacity="0.88"
        />
      )}
    </svg>
  );
}

/**
 * Acid-green technical crosshair reticle inspired by the PDF portfolio cover.
 */
export function ReticleTarget({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
      <line x1="32" y1="2" x2="32" y2="16" stroke="currentColor" strokeWidth="1.4" />
      <line x1="32" y1="48" x2="32" y2="62" stroke="currentColor" strokeWidth="1.4" />
      <line x1="2" y1="32" x2="16" y2="32" stroke="currentColor" strokeWidth="1.4" />
      <line x1="48" y1="32" x2="62" y2="32" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Acid-green dimension caliper bar (`|────────|`) from the PDF portfolio cover.
 */
export function CaliperBar({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 360 16"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="2" y1="8" x2="358" y2="8" stroke="currentColor" strokeWidth="2" />
      <line x1="2" y1="1" x2="2" y2="15" stroke="currentColor" strokeWidth="2" />
      <line x1="358" y1="1" x2="358" y2="15" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/**
 * Flowing organic wave ribbons, orbital coordinate arcs & wireframe waves
 * translating the PDF cover's atmosphere into the dark hero backdrop.
 */
export function HeroOrganicBackdrop({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1440 860"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="hero-ribbon-1" x1="0" y1="180" x2="1440" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="75%" stopColor="#D5FF38" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="hero-ribbon-2" x1="0" y1="740" x2="1440" y2="660" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="35%" stopColor="#D5FF38" stopOpacity="0.2" />
          <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Large sweeping architectural circle arcs */}
      <circle cx="720" cy="430" r="390" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
      <ellipse cx="720" cy="430" rx="640" ry="185" transform="rotate(-8 720 430)" stroke="#FFFFFF" strokeOpacity="0.055" strokeWidth="1" />

      {/* Upper flowing organic chrome wave ribbon */}
      <path
        d="M-40 245C180 120 390 340 690 215C960 105 1190 275 1480 170"
        stroke="url(#hero-ribbon-1)"
        strokeWidth="2.2"
      />
      <path
        d="M-40 285C210 175 430 375 730 250C1010 135 1230 305 1480 210"
        stroke="#FFFFFF"
        strokeOpacity="0.07"
        strokeWidth="1"
      />

      {/* Organic curved hairline loops & radiating spokes (abstract vector motif) */}
      <path
        d="M1120 305C1195 270 1255 325 1230 400C1205 470 1120 465 1105 405"
        stroke="#FFFFFF"
        strokeOpacity="0.13"
        strokeWidth="1.2"
      />
      <g stroke="#D5FF38" strokeOpacity="0.32" strokeWidth="1.2" strokeLinecap="round">
        <line x1="1250" y1="330" x2="1270" y2="322" />
        <line x1="1256" y1="348" x2="1278" y2="346" />
        <line x1="1254" y1="366" x2="1276" y2="371" />
        <line x1="1245" y1="383" x2="1265" y2="394" />
      </g>

      {/* Lower organic woven ribbon wave echoing PDF cover bottom edge */}
      <path
        d="M-40 775C220 715 440 815 720 755C1010 695 1210 795 1480 740"
        stroke="url(#hero-ribbon-2)"
        strokeWidth="1.8"
      />
      <path
        d="M-40 790C240 745 480 825 760 770C1030 718 1240 810 1480 760"
        stroke="#FFFFFF"
        strokeOpacity="0.09"
        strokeWidth="1"
        strokeDasharray="4 6"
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
  const gradId = "neo-wing-chrome-v3";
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
            <stop offset="50%" stopColor="#D5FF38" />
            <stop offset="72%" stopColor="#F5F7FA" />
            <stop offset="100%" stopColor="#9EA3AE" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M210 8C213 32 222 43 246 48C222 53 213 64 210 88C207 64 198 53 174 48C198 43 207 32 210 8Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M174 48C148 48 134 24 98 22C66 20 40 36 8 46C42 42 70 30 98 33C126 36 142 52 174 48Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M178 52C154 57 136 78 102 78C76 78 56 66 36 58C60 62 78 70 102 68C128 66 148 53 178 52Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
        opacity="0.72"
      />
      <path
        d="M246 48C272 48 286 24 322 22C354 20 380 36 412 46C378 42 350 30 322 33C294 36 278 52 246 48Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
      />
      <path
        d="M242 52C266 57 284 78 318 78C344 78 364 66 384 58C360 62 342 70 318 68C292 66 272 53 242 52Z"
        fill={chrome ? `url(#${gradId})` : "currentColor"}
        opacity="0.72"
      />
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
 * Full-width editorial vector divider with tapered linework, organic waves and star node.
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
        fill="#D5FF38"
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
        <linearGradient id="chrome-badge-grad-v3" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#BFC4CE" />
          <stop offset="60%" stopColor="#5F6470" />
          <stop offset="88%" stopColor="#EEF0F6" />
          <stop offset="100%" stopColor="#9DA2AE" />
        </linearGradient>
      </defs>
      <path
        d="M18 1C19.4 11.4 24.6 16.6 35 18C24.6 19.4 19.4 24.6 18 35C16.6 24.6 11.4 19.4 1 18C11.4 16.6 16.6 11.4 18 1Z"
        fill="url(#chrome-badge-grad-v3)"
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
    <>
      <rect x="6" y="6" width="14" height="14" stroke="currentColor" strokeWidth="1.4" />
      <rect x="24" y="6" width="10" height="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 24C14 28.5 16 30 20 31C16 32 14 33.5 13 38C12 33.5 10 32 6 31C10 30 12 28.5 13 24Z" fill="currentColor" />
    </>,
    <>
      <path d="M4 20C10 10 30 10 36 20C30 30 10 30 4 20Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 8C21.2 15 24 18.8 31 20C24 21.2 21.2 25 20 32C18.8 25 16 21.2 9 20C16 18.8 18.8 15 20 8Z" fill="currentColor" />
    </>,
    <>
      <path d="M20 4L34 20L20 36L6 20L20 4Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 11L27 20L20 29L13 20L20 11Z" fill="currentColor" />
    </>,
    <>
      <path d="M22 4C23 14 26 18 36 20C26 22 23 26 22 36C20.5 26 17 22 6 20C17 18 20.5 14 22 4Z" fill="currentColor" />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" opacity="0.6" />
    </>,
    <>
      <path d="M6 32L32 6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 6H34V26" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 14C11 18 13 20 17 21C13 22 11 24 10 28C9 24 7 22 3 21C7 20 9 18 10 14Z" fill="currentColor" />
    </>,
    <>
      <path d="M6 9L19 12V32L6 29V9Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M34 9L21 12V32L34 29V9Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="8" r="2" fill="currentColor" />
    </>,
    <>
      <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 12.5L20 20L33 12.5M20 20V35" stroke="currentColor" strokeWidth="1.4" />
    </>,
    <>
      <rect x="6" y="8" width="22" height="16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 28H34V14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M17 11C17.8 14 19 15.2 22 16C19 16.8 17.8 18 17 21C16.2 18 15 16.8 12 16C15 15.2 16.2 14 17 11Z" fill="currentColor" />
    </>,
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
