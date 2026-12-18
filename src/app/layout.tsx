import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Golos_Text,
  Sofia_Sans_Extra_Condensed,
  Unbounded,
} from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-condensed",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Дина Шаймергенова · Графический дизайнер",
  description:
    "Портфолио начинающего графического дизайнера Дины Шаймергеновой: айдентика, брендинг, дизайн упаковки, плакатная и экспериментальная графика (ALTER, AROMA, DRAVIX, VESORA, TYPOMANIA).",
};

export const viewport: Viewport = {
  themeColor: "#F4F2EC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${sofiaCondensed.variable} ${golos.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
