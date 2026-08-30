"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUpRight, X, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Image from "next/image";

const NAV_SECTIONS = ["principles", "chambers", "journey", "matrix", "fees", "faq"];
const NAV_LABELS: Record<string, string> = {
  principles: "Pillars",
  chambers: "Chambers",
  journey: "Timeline",
  matrix: "Portfolio Matrix",
  fees: "Tiers",
  faq: "FAQ",
};

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuOpenBtnRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Intersection Observer for Active Section
  useEffect(() => {
    if (!isHomePage) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 }
    );

    NAV_SECTIONS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  // Trap focus when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      menuCloseRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuOpenBtnRef.current?.focus();
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-4 lg:py-5 bg-[#040814]/85 backdrop-blur-xl saturate-180 border-b border-[#D4AF37]/20 shadow-2xl transition-all duration-300">
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="relative w-10 h-10 rounded-full border border-[#D4AF37]/60 overflow-hidden shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:border-[#D4AF37] group-hover:scale-105 transition-all duration-300">
            <Image
              src="/media/logo.png"
              alt="Bharat Diplomacy Conclave Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-podium text-gold-gradient font-bold uppercase text-lg sm:text-xl tracking-tight select-none leading-tight">
              BHARAT DIPLOMACY CONCLAVE
            </span>
            <span className="font-inter text-[9px] tracking-[0.25em] text-[#D4AF37]/90 uppercase mt-0.5 font-semibold">
              National Model UN & Strategic Policy Forum
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_SECTIONS.map((id) => {
            const href = id === "matrix" ? "/matrix" : isHomePage ? `#${id}` : `/#${id}`;
            return (
              <a
                key={id}
                href={href}
                className={`font-inter text-xs tracking-wider uppercase transition-all duration-200 ${
                  activeSection === id
                    ? 'text-[#F6E5A6] font-semibold border-b-2 border-[#D4AF37] pb-1'
                    : 'text-[#94A3B8] hover:text-[#F6E5A6]'
                }`}
              >
                {NAV_LABELS[id]}
              </a>
            );
          })}
        </div>

        {/* Right Controls Container (Grouped for Tablet & Mobile) */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden md:flex items-center">
            <Link
              href="/register"
              className="flex items-center gap-2 border border-[#D4AF37]/60 hover:border-[#D4AF37] px-5 sm:px-6 py-2.5 text-[11px] tracking-widest uppercase bg-gradient-to-r from-[#D4AF37]/10 to-[#EABF43]/20 hover:from-[#D4AF37]/20 hover:to-[#EABF43]/30 text-[#FFFDF5] transition-all group font-semibold shadow-[0_0_15px_rgba(212,175,55,0.15)] rounded-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              APPLY NOW
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              ref={menuOpenBtnRef}
              onClick={() => setMenuOpen(true)}
              className="flex flex-col justify-center items-end space-y-1.5 p-2.5 min-w-[44px] min-h-[44px] text-[#D4AF37] group border border-[#D4AF37]/30 bg-[#071022]"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <div className="w-6 h-0.5 bg-[#D4AF37] transition-all group-hover:w-5" />
              <div className="w-6 h-0.5 bg-[#D4AF37]" />
              <div className="w-4 h-0.5 bg-[#D4AF37] transition-all group-hover:w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-50 bg-[#040814]/98 backdrop-blur-md transition-all duration-500 flex flex-col ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/20">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full border border-[#D4AF37]/60 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <Image
                src="/media/logo.png"
                alt="Bharat Diplomacy Conclave Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="font-podium text-gold-gradient uppercase text-base tracking-wider select-none font-bold">
              BHARAT DIPLOMACY CONCLAVE
            </div>
          </div>
          <button
            ref={menuCloseRef}
            onClick={closeMenu}
            className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#D4AF37] hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-7 px-6">
          {NAV_SECTIONS.map((id, i) => {
            const href = id === "matrix" ? "/matrix" : isHomePage ? `#${id}` : `/#${id}`;
            return (
              <a
                key={id}
                href={href}
                onClick={closeMenu}
                className="font-podium text-3xl text-[#E2E8F0] hover:text-[#D4AF37] uppercase transition-all duration-300 min-h-[44px] flex items-center"
                style={{
                  transitionDelay: `${i * 60 + 80}ms`,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                {NAV_LABELS[id]}
              </a>
            );
          })}
          <a
            href="/register"
            onClick={closeMenu}
            className="mt-6 flex items-center gap-2 border border-[#D4AF37] px-8 py-3.5 text-xs tracking-widest uppercase bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#FFFDF5] font-semibold min-h-[44px] shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            APPLY TO REGISTER
            <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
          </a>
        </div>
      </div>
    </>
  );
}
