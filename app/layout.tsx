import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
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
