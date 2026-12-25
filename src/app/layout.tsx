import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingPromoBar from "@/components/FloatingPromoBar";
import { WebsiteJsonLd, EducationalOrganizationJsonLd } from "@/components/JsonLd";

// All three fonts are stored in src/app/fonts (Latin, variable weight) instead of being
// downloaded from Google Fonts at build time: that download failed twice on Vercel in
// December 2026 and failed the whole deploy each time.
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-latin.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-italic-latin.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

// Weights 500 and 700 only, as before (a 400 request still draws at 500).
const caveat = localFont({
  src: "./fonts/caveat-latin.woff2",
  weight: "500 700",
  variable: "--font-caveat",
  display: "swap",
});

const hanken = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://careertalks.space"),
  title: {
    default: "CareerTalks | Find the work that fits you",
    template: "%s | CareerTalks",
  },
  description:
    "Free career guidance for students and young professionals. Explore 25 career paths, read industry insights, and build your future \u2014 no signups required.",
  keywords: [
    "career guidance",
    "career paths",
    "career advice for students",
    "job market 2026",
    "future careers",
    "career planning",
    "career exploration",
    "Gen Z careers",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://careertalks.space",
    siteName: "CareerTalks",
    title: "CareerTalks | Find the work that fits you",
    description:
      "Free career guidance for students and young professionals. Explore 25 career paths with real industry insights.",
    images: [
      {
        url: "https://careertalks.space/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CareerTalks: find the work that fits you, then get ready for it",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerTalks",
    description: "Free career guidance for students and young professionals.",
    images: ["https://careertalks.space/opengraph-image"],
  },
  alternates: {
    canonical: "https://careertalks.space",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${newsreader.variable} ${hanken.variable} ${caveat.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HNDHCJR8L4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HNDHCJR8L4');
          `}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col bg-paper">
        <WebsiteJsonLd />
        <EducationalOrganizationJsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingPromoBar />
      </body>
    </html>
  );
}
