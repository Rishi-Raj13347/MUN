"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, Shield } from "lucide-react";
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
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-10 relative overflow-hidden bg-conclave-radial">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(10rem,30vw,25rem)] text-red-500/[0.03] uppercase select-none pointer-events-none tracking-tighter">
        ERROR
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center max-w-7xl w-full mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-2 font-podium text-xl uppercase tracking-wider text-gold-gradient hover:opacity-80 transition-opacity"
        >
          <Shield className="w-5 h-5 text-[#D4AF37]" />
          BHARAT DIPLOMACY CONCLAVE
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-xl mx-auto text-center my-auto py-12">
        <div className="inline-flex p-3 rounded-full bg-red-950/60 text-red-400 mb-6 border border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h1 className="font-podium text-3xl sm:text-5xl uppercase tracking-tight mb-4 text-gold-gradient">
          Session Disrupted
        </h1>

        <p className="font-inter text-sm sm:text-base text-[#94A3B8] mb-8 max-w-md mx-auto leading-relaxed">
          An unexpected interruption occurred while processing this chamber request. Your data submissions remain safely held.
        </p>

        {error?.message && (
          <div className="mb-8 p-4 bg-[#071022] border border-[#D4AF37]/20 text-left font-mono text-xs text-[#CBD5E1] max-h-32 overflow-y-auto">
            <span className="text-[10px] uppercase font-sans tracking-widest text-[#D4AF37] block mb-1">Diagnostic Log:</span>
            {error.message}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleReset}
            disabled={retrying}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all shadow-md min-w-[200px] rounded-sm"
          >
            <RefreshCw className={`w-4 h-4 ${retrying ? 'animate-spin' : ''}`} />
            {retrying ? "Reconnecting..." : "Re-enter Session"}
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D4AF37]/40 px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-semibold hover:bg-[#D4AF37]/10 transition-colors text-[#FFFDF5] rounded-sm"
          >
            <Home className="w-4 h-4 text-[#D4AF37]" /> Return to Grand Plenary
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center font-inter text-[10px] uppercase tracking-widest text-[#94A3B8] max-w-7xl w-full mx-auto">
        If the issue persists, contact the Secretariat at <span className="text-[#D4AF37] font-semibold">secretariat@bharatdiplomacyconclave.com</span>
      </footer>
    </div>
  );
}
