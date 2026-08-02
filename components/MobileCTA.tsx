"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export function MobileCTA() {
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!showMobileCta) return null;

  return (
    <div className="mobile-register-cta">
      <a
        href="/register"
        className="flex items-center justify-center gap-2 w-full bg-slate-50 dark:bg-black text-slate-900 dark:text-white py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors min-h-[44px] border-t border-slate-200 dark:border-white/10"
      >
        REGISTER NOW
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  );
}
