"use client";

import { RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-6 py-12 text-center font-sans antialiased">
        <div className="max-w-lg mx-auto">
          <div className="text-red-500 font-mono text-sm tracking-widest uppercase mb-4">[SYSTEM LEVEL EXCEPTION]</div>
          <h1 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mb-4">
            Conference System Error
          </h1>
          <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
            The platform encountered an unhandled system-level disruption. All data transactions and records remain protected.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-3.5 text-xs uppercase tracking-widest font-bold hover:bg-neutral-200 transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Restart Session
            </button>
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-neutral-700 px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-neutral-900 transition-colors"
            >
              <Home className="w-4 h-4" /> Return to Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
