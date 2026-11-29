import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ClipBlox | Creator Clipping Agency & Campaign Management",
    template: "%s | ClipBlox Agency Portfolio",
  },
  description:
    "ClipBlox is a creator clipping agency and campaign management network connecting brands with content creators to execute short-form promotional campaigns across TikTok, Instagram Reels, and YouTube Shorts.",
  keywords: [
    "ClipBlox",
    "Creator Clipping Agency",
    "Short-Form Content Distribution",
    "Creator Campaign Management",
    "UGC Campaigns",
    "TikTok Clipping Agency",
    "Instagram Reels Distribution",
    "YouTube Shorts Campaigns",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "ClipBlox | Official Business & Partnership Portfolio",
    description:
      "Turn content into reach. ClipBlox helps brands scale their visibility through creator-powered short-form content campaigns across TikTok, Instagram Reels, and YouTube Shorts.",
    url: "https://clipbloxnation.vercel.app/",
    siteName: "ClipBlox",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClipBlox | Creator Clipping Agency & Campaign Management",
    description:
      "Creator campaigns. Community-powered distribution across TikTok, Instagram Reels, and YouTube Shorts.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#0A0A0A] text-white antialiased selection:bg-[#D71920] selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
