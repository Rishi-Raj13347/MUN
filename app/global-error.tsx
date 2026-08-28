"use client";

import Image from "next/image";
import { RefreshCw, Landmark, ShieldAlert } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-center items-center px-6 py-12 text-center font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#FFFDF5] relative overflow-hidden">
        
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

        <div className="max-w-lg mx-auto flex flex-col items-center">
          
          <div className="relative w-20 h-20 rounded-full border-2 border-[#D4AF37] p-0.5 bg-[#040814] shadow-[0_0_25px_rgba(212,175,55,0.35)] overflow-hidden mb-6">
            <Image
              src="/media/logo.png"
              alt="Bharat Diplomacy Conclave Logo"
              fill
              className="object-cover rounded-full"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#071022] border border-red-500/40 text-red-400 text-xs font-mono tracking-widest uppercase mb-4">
            <ShieldAlert className="w-3.5 h-3.5" /> [Critical System Exception]
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight mb-3 text-white">
            Conference System Error
          </h1>

          <p className="text-xs sm:text-sm text-[#94A3B8] mb-8 leading-relaxed max-w-md">
            The platform encountered a system-level disruption. All delegate records and database states remain protected.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => reset()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all shadow-md rounded-sm"
            >
              <RefreshCw className="w-4 h-4" /> Restart Session
            </button>
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D4AF37]/40 px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#D4AF37]/10 transition-colors text-[#FFFDF5] rounded-sm"
            >
              <Landmark className="w-4 h-4 text-[#D4AF37]" /> Return to Grand Plenary
            </a>
          </div>

        </div>

      </body>
    </html>
  );
}
