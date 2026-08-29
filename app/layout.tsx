import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://bharatdiplomacyconclave.com"),
  title: "Bharat Diplomacy Conclave 2026 | Negotiate Today. Shape Tomorrow. Lead Bhaarat.",
  description: "Official portal for Bharat Diplomacy Conclave 2026: a premier national diplomatic simulation, crisis war rooms, and executive leadership forum.",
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
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Bharat Diplomacy Conclave 2026",
    description: "Where rigorous policy research meets high-stakes multilateral diplomacy. Join the premier national diplomatic simulation.",
    url: "https://bharatdiplomacyconclave.com",
    siteName: "Bharat Diplomacy Conclave",
    images: [
      {
        url: "/media/logo.png",
        width: 600,
        height: 600,
        alt: "Bharat Diplomacy Conclave 2026 Official Seal",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Diplomacy Conclave 2026",
    description: "Where rigorous policy research meets high-stakes multilateral diplomacy. Join the Bharat Diplomacy Conclave.",
    images: ["/media/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/media/hero-video.mp4" as="video" type="video/mp4" />
      </head>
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
