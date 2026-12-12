import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fonts are bundled with the site (not fetched from Google at build time,
// which made Vercel builds fail intermittently).
const sans = localFont({
  src: "./fonts/SchibstedGrotesk.woff2",
  variable: "--font-sans",
  weight: "400 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/FragmentMono.woff2",
  variable: "--font-mono",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mindinterface.co"),
  title: "Mind Interface Company — Thought to text and action",
  description:
    "Non-invasive brain and muscle interfaces that let you control everyday technology without using your hands.",
  openGraph: {
    title: "Mind Interface Company",
    description: "Thought to text and action.",
    siteName: "Mind Interface Company",
    type: "website",
    locale: "en_SG",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
