import type { Metadata } from "next";
import { Cormorant_Garamond, Sora } from "next/font/google";

import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Mall of America | Interactive Sales Deck",
  description:
    "A cinematic, non-linear sales deck concept for Mall of America built for leasing, sponsorship, and event conversations.",
  applicationName: "Mall of America Interactive Sales Deck",
  metadataBase: new URL(siteUrl),
  category: "design",
  openGraph: {
    title: "Mall of America | Interactive Sales Deck",
    description:
      "Interactive sales deck prototype for a mega-mall property, built with premium motion and modular storytelling.",
    type: "website",
    url: siteUrl,
    images: ["/media/moa-hero-arrival.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mall of America | Interactive Sales Deck",
    description:
      "Interactive sales deck prototype for a mega-mall property, built with premium motion and modular storytelling.",
    images: ["/media/moa-hero-arrival.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
