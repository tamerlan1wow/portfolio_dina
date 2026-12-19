import type { SVGProps } from "react";

type VectorProps = SVGProps<SVGSVGElement> & {
  chrome?: boolean;
};

/**
 * Sharp asymmetric double-star motif directly echoing Dina's original ALTER brand mark.
 */
export function AlterStarSigil({
  chrome = false,
  className = "",
  ...props
}: VectorProps) {
  const gradId = "alter-star-chrome-v2";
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
          <linearGradient
            id={gradId}
            x1="15"
            y1="8"
            x2="105"
            y2="132"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#D2D6DE" />
            <stop offset="55%" stopColor="#6B707B" />
            <stop offset="80%" stopColor="#F2F4F8" />
            <stop offset="100%" stopColor="#9DA3AF" />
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
 * Monumental experimental "PORTFOLIO" art-directed display graphic inspired directly
 * by Dina's signature silver-halftone / liquid-chrome / neo-tribal cover aesthetic.
 */
export function HeroPortfolioWordmark({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="PORTFOLIO — Дина Шаймергенова"
      {...props}
    >
      <defs>
        <linearGradient id="pf-metal-fill" x1="0" y1="0" x2="1280" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1B1E" />
          <stop offset="16%" stopColor="#3B3D42" />
          <stop offset="28%" stopColor="#141517" />
          <stop offset="44%" stopColor="#464950" />
          <stop offset="56%" stopColor="#16171A" />
          <stop offset="72%" stopColor="#34373D" />
          <stop offset="86%" stopColor="#191A1D" />
          <stop offset="100%" stopColor="#2E3035" />
        </linearGradient>

        <linearGradient id="pf-chrome-sheen" x1="80" y1="20" x2="1120" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="22%" stopColor="#D7DBE2" stopOpacity="0.18" />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.62" />
          <stop offset="75%" stopColor="#A2A7B2" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.55" />
        </linearGradient>

        <pattern id="pf-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill="#FFFFFF" fillOpacity="0.12" />
        </pattern>

        <pattern id="pf-brush" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="#FFFFFF" strokeWidth="0.7" strokeOpacity="0.08" />
        </pattern>

        <clipPath id="pf-letters-clip">
          <text
            x="640"
            y="228"
            textAnchor="middle"
            fontFamily="var(--font-condensed), 'Arial Narrow', Impact, sans-serif"
            fontWeight="800"
            fontSize="266"
            letterSpacing="16"
          >
            PORTFOLIO
          </text>
        </clipPath>
      </defs>

      <g stroke="#1C1D20" strokeOpacity="0.22" strokeWidth="1.25">
        <path d="M18 118C92 48 194 40 278 102C362 164 440 232 542 184C644 136 726 32 848 56C970 80 1044 218 1172 198C1220 190 1252 166 1272 142" />
        <path d="M40 164C132 106 218 228 338 220C458 212 512 62 638 42C764 22 864 236 996 228C1110 220 1184 114 1266 86" strokeOpacity="0.16" />
        <path d="M262 24C294 94 252 174 304 252" strokeOpacity="0.18" />
        <path d="M896 18C942 86 908 188 962 262" strokeOpacity="0.18" />
      </g>

      <g stroke="#18191C" strokeWidth="3.2" strokeLinecap="round" opacity="0.86">
        <path d="M776 74L756 64M772 96L748 92M770 118L744 120M770 140L744 146M773 162L748 172M780 184L758 196M790 202L772 218" />
        <path d="M892 74L912 64M896 96L920 92M898 118L924 120M898 140L924 146M895 162L920 172M888 184L910 196M878 202L896 218" />
        <path d="M1116 74L1096 64M1112 96L1088 92M1110 118L1084 120M1110 140L1084 146M1113 162L1088 172M1120 184L1098 196" />
        <path d="M1230 74L1250 64M1234 96L1258 92M1236 118L1262 120M1236 140L1262 146M1233 162L1258 172M1226 184L1248 196" />
      </g>

      <g clipPath="url(#pf-letters-clip)">
        <rect x="0" y="0" width="1280" height="280" fill="url(#pf-metal-fill)" />
        <rect x="0" y="0" width="1280" height="280" fill="url(#pf-dots)" />
        <rect x="0" y="0" width="1280" height="280" fill="url(#pf-brush)" />

        <path
          d="M-40 180C120 90 210 20 340 85C470 150 560 40 720 95C880 150 960 20 1120 75C1200 105 1260 60 1320 40"
          stroke="url(#pf-chrome-sheen)"
          strokeWidth="34"
          strokeLinecap="round"
        />
        <path
          d="M-20 235C160 155 280 245 450 160C620 75 740 230 920 155C1080 90 1180 210 1300 165"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M40 70C120 120 150 180 110 245"
          stroke="#FFFFFF"
          strokeOpacity="0.32"
          strokeWidth="5"
        />
        <path
          d="M210 55C290 110 240 190 315 245"
          stroke="#C8FF00"
          strokeOpacity="0.22"
          strokeWidth="3"
        />
      </g>

      <text
        x="640"
        y="228"
        textAnchor="middle"
        fontFamily="var(--font-condensed), 'Arial Narrow', Impact, sans-serif"
        fontWeight="800"
        fontSize="266"
        letterSpacing="16"
        fill="none"
        stroke="#101113"
        strokeWidth="1.6"
        strokeOpacity="0.7"
      >
        PORTFOLIO
      </text>

      <g stroke="#141517" strokeWidth="1.9" strokeLinecap="round" opacity="0.72">
        <path d="M56 76C86 78 106 96 106 122C106 148 84 166 56 172" />
        <path d="M56 92C78 94 94 108 94 126C94 144 78 156 56 162" />
        <path d="M56 108C70 110 82 118 82 130C82 142 70 148 56 152" />
        <path d="M948 82C980 68 1016 74 1036 98C1056 122 1044 176 1062 194" />
        <path d="M960 198C994 188 1022 196 1048 184" />
      </g>

      <path
        d="M472 34C475 56 483 66 510 70C483 74 475 84 472 114C469 84 461 74 434 70C461 66 469 56 472 34Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <path
        d="M472 34C475 56 483 66 510 70C483 74 475 84 472 114C469 84 461 74 434 70C461 66 469 56 472 34Z"
        stroke="#141517"
        strokeWidth="1.2"
      />

      <g transform="translate(652, 168)">
        <circle cx="0" cy="0" r="24" stroke="#C8FF00" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="16" stroke="#C8FF00" strokeWidth="1.2" opacity="0.7" />
        <circle cx="0" cy="0" r="7" stroke="#C8FF00" strokeWidth="2" />
        <line x1="-30" y1="0" x2="-19" y2="0" stroke="#C8FF00" strokeWidth="1.4" />
        <line x1="19" y1="0" x2="30" y2="0" stroke="#C8FF00" strokeWidth="1.4" />
        <line x1="0" y1="-30" x2="0" y2="-19" stroke="#C8FF00" strokeWidth="1.4" />
        <line x1="0" y1="19" x2="0" y2="30" stroke="#C8FF00" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/**
 * Full-bleed liquid chrome silver wave & contour background from Photo #1.
 */
export function LiquidChromeBackdrop({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1440 760"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id="lc-ribbon-1" x1="0" y1="0" x2="1440" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="28%" stopColor="#B8BCC4" stopOpacity="0.55" />
          <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="76%" stopColor="#9499A3" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="lc-ribbon-2" x1="1440" y1="80" x2="0" y2="640" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="40%" stopColor="#7C818C" stopOpacity="0.28" />
          <stop offset="72%" stopColor="#F5F7FA" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#A9AEB8" stopOpacity="0.3" />
        </linearGradient>
        <filter id="lc-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g filter="url(#lc-soft)">
        <path
          d="M-80 120C140 240 280 -40 520 70C760 180 940 -20 1190 95C1310 150 1410 110 1520 40"
          stroke="url(#lc-ribbon-1)"
          strokeWidth="62"
          strokeLinecap="round"
        />
        <path
          d="M-60 220C210 95 380 280 680 150C980 20 1180 240 1500 130"
          stroke="url(#lc-ribbon-2)"
          strokeWidth="44"
          strokeLinecap="round"
        />
        <path
          d="M-100 560C180 420 420 630 740 500C1060 370 1240 590 1520 470"
          stroke="url(#lc-ribbon-2)"
          strokeWidth="36"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      <path
        d="M-80 114C140 234 280 -46 520 64C760 174 940 -26 1190 89C1310 144 1410 104 1520 34"
        stroke="#FFFFFF"
        strokeOpacity="0.68"
        strokeWidth="3.5"
      />
      <path
        d="M-60 216C210 91 380 276 680 146C980 16 1180 236 1500 126"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2"
      />

      <g stroke="#1A1B1E" strokeOpacity="0.16" strokeWidth="1.2">
        <path d="M-40 310C180 220 320 430 560 350C800 270 960 470 1220 370C1340 324 1410 350 1480 390" />
        <path d="M120 -20C240 160 160 320 340 480C490 612 620 690 710 780" strokeOpacity="0.12" />
        <path d="M1290 -20C1150 170 1260 330 1070 500C920 634 840 700 790 780" strokeOpacity="0.12" />
      </g>
    </svg>
  );
}

/**
 * Organic white wireframe mesh ribbon + sharp acid-lime horizon strip
 * matching the bottom band of Photo #1.
 */
export function WireframeMeshDivider({
  className = "",
  withLimeRule = true,
  ...props
}: SVGProps<SVGSVGElement> & { withLimeRule?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 84"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <pattern id="mesh-hex" width="22" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 9L6 1H16L22 9L16 17H6L0 9Z"
            stroke="#FFFFFF"
            strokeOpacity="0.78"
            strokeWidth="0.95"
            fill="none"
          />
        </pattern>
        <clipPath id="mesh-wave-clip">
          <path d="M0 24C140 4 280 48 440 22C600 -4 760 46 920 20C1080 -6 1260 44 1440 18V66C1260 48 1100 78 920 56C740 34 580 76 420 54C260 32 130 74 0 56V24Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#mesh-wave-clip)">
        <rect x="0" y="0" width="1440" height="84" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="0" y="0" width="1440" height="84" fill="url(#mesh-hex)" />
      </g>

      <path
        d="M0 30C150 10 290 54 450 28C610 2 770 50 930 24C1090 -2 1270 46 1440 22"
        stroke="#FFFFFF"
        strokeOpacity="0.88"
        strokeWidth="1.4"
      />
      <path
        d="M0 48C160 66 300 22 470 46C640 70 800 20 960 46C1120 72 1280 28 1440 50"
        stroke="#FFFFFF"
        strokeOpacity="0.72"
        strokeWidth="1.1"
      />

      {withLimeRule && (
        <rect x="0" y="79" width="1440" height="5" fill="#C8FF00" />
      )}
    </svg>
  );
}

export function NeoTribalWing({
  chrome = false,
  className = "",
  ...props
}: VectorProps) {
  const gradId = "neo-wing-chrome-v2";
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
          <linearGradient
            id={gradId}
            x1="0"
            y1="48"
            x2="420"
            y2="48"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9EA3AE" />
            <stop offset="28%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#848996" />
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
      <path
        d="M90 8L93 74L154 90L93 106L90 172L87 106L26 90L87 74L90 8Z"
        fill="currentColor"
      />
      <circle cx="90" cy="90" r="8" fill="var(--orb-core, #D6D8DC)" />
    </svg>
  );
}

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
        <linearGradient id="chrome-badge-grad-v2" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#BFC4CE" />
          <stop offset="60%" stopColor="#5F6470" />
          <stop offset="88%" stopColor="#EEF0F6" />
          <stop offset="100%" stopColor="#9DA2AE" />
        </linearGradient>
      </defs>
      <path
        d="M18 1C19.4 11.4 24.6 16.6 35 18C24.6 19.4 19.4 24.6 18 35C16.6 24.6 11.4 19.4 1 18C11.4 16.6 16.6 11.4 18 1Z"
        fill="url(#chrome-badge-grad-v2)"
      />
    </svg>
  );
}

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
