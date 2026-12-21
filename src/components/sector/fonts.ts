import localFont from "next/font/local";

// Used only on the four-tab career pages. Stored here, like the site's other fonts, so builds never download them.
const bricolage = localFont({
  src: "../../app/fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
});
const dmSans = localFont({
  src: "../../app/fonts/dm-sans-latin.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const sectorFonts = `${bricolage.variable} ${dmSans.variable}`;
