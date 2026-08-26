"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, HelpCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    console.error("Application Error Boundary caught:", error);
  }, [error]);

  const handleReset = () => {
    setRetrying(true);
    reset();
    setTimeout(() => setRetrying(false), 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-10 relative overflow-hidden">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(10rem,30vw,25rem)] text-red-500/[0.03] dark:text-red-500/[0.04] uppercase select-none pointer-events-none tracking-tighter">
        ERROR
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center max-w-7xl w-full mx-auto">
        <Link 
          href="/" 
          className="font-podium text-2xl uppercase tracking-wider text-slate-900 dark:text-white hover:opacity-80 transition-opacity"
        >
          KPSMUN 2026
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-xl mx-auto text-center my-auto py-12">
        <div className="inline-flex p-3 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 mb-6 border border-red-200 dark:border-red-900">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h1 className="font-podium text-4xl sm:text-6xl uppercase tracking-tight mb-4 text-slate-900 dark:text-white">
          Session Disrupted
        </h1>

        <p className="font-inter text-sm sm:text-base text-slate-600 dark:text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
          An unexpected interruption occurred while processing this chamber request. Your previous submissions remain safe.
        </p>

        {error?.message && (
          <div className="mb-8 p-4 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-left font-mono text-xs text-slate-700 dark:text-white/70 max-h-32 overflow-y-auto">
            <span className="text-[10px] uppercase font-sans tracking-widest text-slate-500 dark:text-white/40 block mb-1">Diagnostic Details:</span>
            {error.message}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleReset}
            disabled={retrying}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm min-w-[200px]"
          >
            <RefreshCw className={`w-4 h-4 ${retrying ? 'animate-spin' : ''}`} />
            {retrying ? "Reconnecting..." : "Re-enter Session"}
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-white/20 px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-semibold hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
          >
            <Home className="w-4 h-4" /> Return to Assembly
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center font-inter text-[10px] uppercase tracking-widest text-slate-400 dark:text-white/40 max-w-7xl w-full mx-auto">
        If the issue persists, please contact the KPSMUN Secretariat at <span className="text-slate-700 dark:text-white/70 font-semibold">mun@kpsraipur.com</span>
      </footer>
    </div>
  );
}
