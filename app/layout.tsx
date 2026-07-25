import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KPSMUN 2026 | Krishna Public School",
  description: "A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world.",
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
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
