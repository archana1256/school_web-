import type { Metadata } from "next";

import {
  Cinzel,
  Cormorant_Garamond,
  Montserrat,
  Manrope,
} from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

import { siteConfig } from "@/config/site.config";

import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName}`,
  },

  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
    >
      <body
        className={`
          ${cinzel.variable}
          ${cormorant.variable}
          ${montserrat.variable}
          ${manrope.variable}
          antialiased
          flex
          min-h-screen
          flex-col
        `}
      >
       <SmoothScroll>
  <Navbar />

  <div className="flex-1">
    {children}
  </div>

  <Footer />
</SmoothScroll>
      </body>
    </html>
  );
}