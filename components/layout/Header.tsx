"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] py-5 transition-all duration-500 border-b border-transparent",
        scrolled && "bg-[rgba(10,14,26,0.92)] backdrop-blur-[10px] py-3.5 border-[rgba(201,162,75,0.2)]"
      )}
    >
      <nav className="wrap flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-[var(--paper)]">
          <svg className="w-9 h-9 shrink-0" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke="#c9a24b" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="16" stroke="#c9a24b" strokeWidth="0.6" />
            <text x="24" y="29" textAnchor="middle" className="font-serif text-[13px]" fill="#c9a24b">
              KPS
            </text>
          </svg>
          <div className="leading-[1.15]">
            <div className="text-[0.95rem] font-semibold tracking-[0.02em]">Krishna Public School</div>
            <div className="text-[0.65rem] tracking-[0.18em] text-[var(--gold-400)] uppercase">Raipur · MUN</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-9">
          {["About", "Committees", "Agenda", "FAQ"].map((item) => (
            <li key={item}>
              <Link
                href={`#${item.toLowerCase()}`}
                className="text-[0.78rem] tracking-[0.05em] uppercase text-[var(--paper-dim)] relative pb-1 group"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-px bg-[var(--gold-400)] transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
          <li>
            <Button variant="ghost" asChild>
              <Link href="#register">Register</Link>
            </Button>
          </li>
        </ul>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-[var(--paper)] p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Mobile Nav Menu */}
        <div
          className={cn(
            "fixed inset-y-0 right-0 w-[280px] bg-[var(--navy-950)] flex flex-col justify-center items-start p-10 gap-6 transform transition-transform duration-400 z-[110] md:hidden",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <button
            className="absolute top-5 right-5 text-[var(--paper)] p-2"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
          <ul className="flex flex-col gap-6 w-full">
            {["About", "Committees", "Agenda", "FAQ"].map((item) => (
              <li key={item}>
                <Link
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg tracking-[0.05em] uppercase text-[var(--paper-dim)]"
                >
                  {item}
                </Link>
              </li>
            ))}
            <li className="pt-4 border-t border-[rgba(244,239,228,0.1)] w-full">
              <Button variant="ghost" asChild className="w-full">
                <Link href="#register" onClick={() => setMobileOpen(false)}>Register</Link>
              </Button>
            </li>
          </ul>
        </div>
        
        {/* Mobile Overlay */}
        {mobileOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-[105] md:hidden" 
            onClick={() => setMobileOpen(false)}
          />
        )}
      </nav>
    </header>
  );
}
