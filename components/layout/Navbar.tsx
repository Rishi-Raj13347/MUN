"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";

const NAV_SECTIONS = ["executive-board", "matrix", "schedule", "faq"];
const NAV_LABELS: Record<string, string> = {
  "executive-board": "Secretariat",
  matrix: "Matrix",
  schedule: "Schedule",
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
      {/* Navbar — §3 sticky */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 lg:py-7 bg-slate-50/80 dark:bg-black/80 backdrop-blur-md border-b border-transparent" style={{ borderColor: 'transparent' }}>
        <a href="/" className="font-podium text-slate-900 dark:text-white uppercase text-2xl sm:text-3xl tracking-wider select-none">
          GLOBAL MUN
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_SECTIONS.map((id) => {
            const href = isHomePage ? `#${id}` : `/#${id}`;
            return (
              <a
                key={id}
                href={href}
                className={`font-inter text-sm tracking-widest uppercase transition-colors ${
                  activeSection === id
                    ? 'text-slate-900 dark:text-white border-b-2 border-black dark:border-white pb-0.5'
                    : 'text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {NAV_LABELS[id]}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="/register"
            className="flex items-center gap-2 border border-slate-300 dark:border-white/30 hover:border-black/60 dark:hover:border-white/60 px-6 py-3 text-xs tracking-widest uppercase hover:bg-slate-100 dark:hover:bg-white/10 transition-all text-slate-900 dark:text-white group"
          >
            REGISTER
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <button
            ref={menuOpenBtnRef}
            onClick={() => setMenuOpen(true)}
            className="flex flex-col justify-center items-end space-y-1.5 p-3 min-w-[44px] min-h-[44px] group"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <div className="w-6 h-0.5 bg-black dark:bg-white transition-all group-hover:w-5" />
            <div className="w-6 h-0.5 bg-black dark:bg-white" />
            <div className="w-4 h-0.5 bg-black dark:bg-white transition-all group-hover:w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay — §3 focus trap + aria */}
      <div
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-50 bg-slate-50/95 dark:bg-black/95 backdrop-blur-sm transition-all duration-500 flex flex-col ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 sm:px-10 py-5">
          <div className="font-podium text-slate-900 dark:text-white uppercase text-2xl sm:text-3xl tracking-wider select-none">
            GLOBAL MUN
          </div>
          <button
            ref={menuCloseRef}
            onClick={closeMenu}
            className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-700 dark:text-white/80 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {NAV_SECTIONS.map((id, i) => {
            const href = isHomePage ? `#${id}` : `/#${id}`;
            return (
              <a
                key={id}
                href={href}
                onClick={closeMenu}
                className="font-podium text-4xl sm:text-5xl text-slate-900 dark:text-white uppercase transition-all duration-500 ease-out hover:text-slate-600 dark:hover:text-white/70 min-h-[44px] flex items-center"
                style={{
                  transitionDelay: `${i * 80 + 100}ms`,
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
            className="mt-8 flex items-center gap-2 border border-slate-300 dark:border-white/30 px-8 py-4 text-xs tracking-widest uppercase hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-500 ease-out text-slate-900 dark:text-white min-h-[44px]"
            style={{
              transitionDelay: `${4 * 80 + 100}ms`,
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
            }}
          >
            REGISTER NOW
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
}
