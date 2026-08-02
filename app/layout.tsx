import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUN 2026 | Global Model United Nations",
  description: "Official Model United Nations Conference",
  openGraph: {
    title: "MUN 2026 | Global Model United Nations",
    description: "Official Model United Nations Conference",
    url: "https://kpsmun.example.com",
    siteName: "KPSMUN",
    images: [
      {
        url: "https://kpsmun.example.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MUN 2026",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MUN 2026 | Global Model United Nations",
    description: "Official Model United Nations Conference",
    images: ["https://kpsmun.example.com/og-image.jpg"],
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="antialiased font-inter overflow-x-hidden bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
