import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A1128",
};

export const metadata: Metadata = {
  title: "KPSMUN 2026 | Krishna Public School Model United Nations",
  description: "A two-day Model United Nations conference at Krishna Public School, Raipur. 300+ delegates, 10+ committees, world-class debate. Register now for KPSMUN 2026.",
  keywords: ["MUN", "Model United Nations", "KPSMUN", "Krishna Public School", "Raipur", "debate", "diplomacy", "2026"],
  openGraph: {
    title: "KPSMUN 2026 | A New Paradigm in Global Diplomacy",
    description: "Two days of intense debate, negotiation, and resolution-drafting on the issues shaping the world.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased font-inter overflow-x-hidden selection:bg-dossier-cobalt/20 selection:text-dossier-ink noise-overlay">
        {children}
      </body>
    </html>
  );
}
