import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const fraunces = localFont({
  src: [
    {
      path: "../public/fonts/Fraunces-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Fraunces-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Fraunces-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Fraunces-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const workSans = localFont({
  src: [
    {
      path: "../public/fonts/WorkSans-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/WorkSans-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/WorkSans-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/WorkSans-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KPSMUN 2026 — Krishna Public School, Raipur",
  description: "A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world — chaired by a trained Executive Board.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${workSans.variable} font-sans antialiased bg-[var(--paper)] text-[var(--ink)]`}
      >
        <div className="grain"></div>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
