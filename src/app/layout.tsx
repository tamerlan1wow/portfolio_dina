import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Дина Шаймергенова · Графический дизайнер",
  description:
    "Портфолио графического дизайнера Дины Шаймергеновой: айдентика, брендинг, дизайн упаковки, полиграфия, плакаты и мерч (ALTER, AROMA, DRAVIX, VESORA, TYPOMANIA).",
};

export const viewport: Viewport = {
  themeColor: "#131313",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
