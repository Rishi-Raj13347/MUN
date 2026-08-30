"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  AlertTriangle, 
  RefreshCw, 
  Landmark, 
  ShieldAlert, 
  ArrowLeft,
  Mail,
  ChevronDown
} from "lucide-react";
import { siteMetadata } from "@/data/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [retrying, setRetrying] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    console.error("Conclave Application Error:", error);
  }, [error]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (retrying) {
      timer = setTimeout(() => setRetrying(false), 1000);
    }
    return () => clearTimeout(timer);
  }, [retrying]);

  const handleReset = () => {
    setRetrying(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8 sm:py-12 relative overflow-hidden selection:bg-[#D4AF37]/30 selection:text-[#FFFDF5]">
      
      {/* Background Ambient Glows & Watermark */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(12rem,32vw,28rem)] text-red-500/[0.03] uppercase select-none pointer-events-none tracking-tighter leading-none -z-10">
        500
      </div>

      {/* Top Header */}
      <header className="relative z-10 flex justify-between items-center max-w-6xl w-full mx-auto border-b border-[#D4AF37]/20 pb-4">
        <Link 
          href="/" 
          className="flex items-center gap-3 group"
        >
          <div className="relative w-8 h-8 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_12px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-transform">
            <Image
              src="/media/logo.png"
              alt="Bharat Diplomacy Conclave Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-podium text-gold-gradient text-sm sm:text-base tracking-wider uppercase font-bold select-none">
            BHARAT DIPLOMACY CONCLAVE
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-inter text-xs text-[#94A3B8] hover:text-[#D4AF37] uppercase tracking-widest transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
          Conclave Home
        </Link>
      </header>

      {/* Main Error Hero Section */}
      <main className="relative z-10 max-w-2xl mx-auto text-center my-auto py-12 flex flex-col items-center">
        
        {/* Warning Icon Badge */}
        <div className="relative mb-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-red-500/50 bg-red-950/60 flex items-center justify-center text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            <ShieldAlert className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#071022] border border-red-500/40 text-xs font-inter uppercase tracking-[0.25em] text-red-400 mb-4">
          <AlertTriangle className="w-3.5 h-3.5" /> Status 500: Parliamentary Suspension
        </div>

        <h1 className="font-podium text-4xl sm:text-5xl text-gold-gradient uppercase tracking-tight mb-3">
          Session Interrupted
        </h1>

        <p className="font-inter text-sm sm:text-base text-[#94A3B8] mb-8 max-w-lg mx-auto leading-relaxed">
          An unexpected procedural error occurred while processing this chamber request. Your seat allocations and form data remain safely held.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-8">
          <button
            onClick={handleReset}
            disabled={retrying}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] min-w-[210px] rounded-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${retrying ? 'animate-spin' : ''}`} />
            {retrying ? "Reconnecting..." : "Re-establish Session"}
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D4AF37]/40 px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-semibold hover:bg-[#D4AF37]/10 transition-colors text-[#FFFDF5] rounded-sm min-w-[210px]"
          >
            <Landmark className="w-4 h-4 text-[#D4AF37]" /> Return to Grand Plenary
          </Link>
        </div>

        {/* Diagnostic Accordion */}
        {error?.message && (
          <div className="w-full max-w-lg border border-[#D4AF37]/25 bg-[#071022] p-4 text-left shadow-lg">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between text-xs font-inter uppercase tracking-widest text-[#D4AF37] font-semibold"
            >
              <span>Diagnostic Information</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
            </button>
            {showDetails && (
              <div className="mt-3 pt-3 border-t border-[#D4AF37]/15 font-mono text-xs text-[#CBD5E1] break-all max-h-36 overflow-y-auto">
                <p className="text-[#94A3B8] mb-1">Message: {error.message}</p>
                {error.digest && <p className="text-[#94A3B8]">Digest: {error.digest}</p>}
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer Support */}
      <footer className="relative z-10 text-center font-inter text-[11px] uppercase tracking-widest text-[#94A3B8] max-w-6xl w-full mx-auto border-t border-[#D4AF37]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>Bharat Diplomacy Conclave 2026</span>
        <a 
          href={`mailto:${siteMetadata.social.email}`}
          className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:underline"
        >
          <Mail className="w-3.5 h-3.5" /> Contact Secretariat Support
        </a>
      </footer>

    </div>
  );
}
