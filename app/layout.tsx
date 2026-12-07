import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Fragment_Mono } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

const mono = Fragment_Mono({
  subsets: ["latin"],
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
  },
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
