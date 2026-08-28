import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Bharat Diplomacy Conclave 2026 | Negotiate Today. Shape Tomorrow. Lead Bhaarat.",
  description: "Official portal for Bharat Diplomacy Conclave 2026 — an elite diplomatic simulation, crisis war rooms, and executive leadership engineering.",
  keywords: [
    "Bharat Diplomacy Conclave",
    "BDC 2026",
    "Model United Nations India",
    "National Policy Assembly",
    "Global Security Council",
    "Strategic War Room",
    "Diplomacy Conclave",
    "Executive Leadership Simulation"
  ],
  openGraph: {
    title: "Bharat Diplomacy Conclave 2026",
    description: "Not everyone is meant to lead nations. Some are chosen to shape them. Join the premier diplomatic simulation.",
    url: "https://bharatdiplomacyconclave.com",
    siteName: "Bharat Diplomacy Conclave",
    images: [
      {
        url: "https://bharatdiplomacyconclave.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bharat Diplomacy Conclave 2026",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Diplomacy Conclave 2026",
    description: "The future is never inherited. It is negotiated. Join the Bharat Diplomacy Conclave.",
    images: ["https://bharatdiplomacyconclave.com/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="antialiased font-inter overflow-x-hidden bg-[#040814] text-[#E2E8F0] selection:bg-[#D4AF37]/30 selection:text-[#FFFDF5] min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
