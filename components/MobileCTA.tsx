"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function MobileCTA() {
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!showMobileCta) return null;

  return (
    <div className="mobile-register-cta border-t border-[#D4AF37]/30 bg-[#040814]/95 backdrop-blur-md">
      <a
        href="/register"
        className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] py-3.5 font-inter text-xs tracking-widest uppercase font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)] rounded-sm min-h-[44px]"
      >
        <Sparkles className="w-4 h-4" />
        APPLY FOR CONCLAVE 2026
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  );
}
