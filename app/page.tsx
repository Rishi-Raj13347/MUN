"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowUpRight, Crown, X } from "lucide-react";
import { EBProfiles } from "@/components/sections/EBProfiles";
import { RulesOfProcedure } from "@/components/sections/RulesOfProcedure";
import { VenueMap } from "@/components/sections/VenueMap";
import { CountryMatrix } from "@/components/sections/CountryMatrix";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/moving-border";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { SparklesCore } from "@/components/ui/sparkles";

const NAV_SECTIONS = ["committees", "executive-board", "schedule", "venue"] as const;
const NAV_LABELS: Record<string, string> = {
  "committees": "Committees",
  "executive-board": "Executive Board",
  "schedule": "Schedule",
  "venue": "Venue",
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuOpenBtnRef = useRef<HTMLButtonElement>(null);

  // §3 — IntersectionObserver for active section highlighting
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // §6 — Show sticky mobile CTA once user scrolls past hero
  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // §3 — Mobile menu: focus trap + Escape key
  useEffect(() => {
    if (!menuOpen) return;

    // Focus the close button when menu opens
    menuCloseRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuOpenBtnRef.current?.focus();
        return;
      }
      // Focus trap
      if (e.key === "Tab" && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    // Prevent body scroll while menu is open
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuOpenBtnRef.current?.focus();
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-y-auto overflow-x-hidden bg-white dark:bg-black selection:bg-black/10 dark:selection:bg-white/30 selection:text-black dark:selection:text-white">
      {/* §3 — Skip to main content */}
      <a href="#main-content" className="skip-to-content">Skip to main content</a>

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 w-full h-full object-cover opacity-30 dark:opacity-60 dark:mix-blend-screen pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
      />
      {/* Video Overlay */}
      <div className="fixed inset-0 bg-gradient-to-t from-white/80 via-white/20 to-white/60 dark:from-black/80 dark:via-black/20 dark:to-black/60 pointer-events-none" />

      {/* Navbar — §3 sticky */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5 lg:py-7 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-transparent" style={{ borderColor: 'transparent' }}>
        <a href="/" className="font-podium text-black dark:text-white uppercase text-2xl sm:text-3xl tracking-wider select-none">
          MUN
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`font-inter text-sm tracking-widest uppercase transition-colors ${
                activeSection === id
                  ? 'text-black dark:text-white border-b-2 border-black dark:border-white pb-0.5'
                  : 'text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white'
              }`}
            >
              {NAV_LABELS[id]}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="/register"
            className="flex items-center gap-2 border border-black/30 dark:border-white/30 hover:border-black/60 dark:hover:border-white/60 px-6 py-3 text-xs tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/10 transition-all text-black dark:text-white group"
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
        className={`fixed inset-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-sm transition-all duration-500 flex flex-col ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 sm:px-10 py-5">
          <div className="font-podium text-black dark:text-white uppercase text-2xl sm:text-3xl tracking-wider select-none">
            MUN
          </div>
          <button
            ref={menuCloseRef}
            onClick={closeMenu}
            className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-black/80 dark:text-white/80 hover:text-black dark:hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-7 h-7" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          {NAV_SECTIONS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className="font-podium text-4xl sm:text-5xl text-black dark:text-white uppercase transition-all duration-500 ease-out hover:text-black/70 dark:hover:text-white/70 min-h-[44px] flex items-center"
              style={{
                transitionDelay: `${i * 80 + 100}ms`,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
              }}
            >
              {NAV_LABELS[id]}
            </a>
          ))}
          <a
            href="/register"
            onClick={closeMenu}
            className="mt-8 flex items-center gap-2 border border-black/30 dark:border-white/30 px-8 py-4 text-xs tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-500 ease-out text-black dark:text-white min-h-[44px]"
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

      {/* Hero Content — §8 h1 wrapper */}
      <main id="main-content" className="relative z-30 min-h-[calc(100vh-80px)] flex flex-col justify-center px-6 sm:px-10 lg:px-16 pb-20 pt-8">
        
        <div className="animate-fade-up mb-6 lg:mb-8 flex items-center gap-3">
          <Crown className="w-4 h-4 text-black/70 dark:text-white/70" />
          <span className="text-black/70 dark:text-white/70 text-xs sm:text-sm font-inter tracking-[0.3em] uppercase">
            Krishna Public School, Raipur
          </span>
        </div>

        <h1 className="animate-fade-up-delay-1">
          <TextGenerateEffect 
            words="Model \n United \n Nations." 
            className="font-podium text-black dark:text-white uppercase leading-[0.92] tracking-tight text-[clamp(2.8rem,8vw,7rem)]"
          />
        </h1>

        <p className="animate-fade-up-delay-2 mt-6 lg:mt-8 text-black/70 dark:text-white/70 text-sm sm:text-base font-inter leading-relaxed max-w-md">
          A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world — <strong className="text-black dark:text-white font-semibold">chaired by a trained Executive Board.</strong>
        </p>

        <div className="animate-fade-up-delay-3 mt-8 lg:mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
          <Button
            as="a"
            href="/register"
            borderRadius="0"
            containerClassName="w-auto h-auto"
            className="flex items-center gap-2 bg-black dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-200 border border-black dark:border-white px-5 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase text-white dark:text-black font-semibold transition-colors group"
          >
            REGISTER NOW
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>

          <a
            href="#committees"
            className="flex items-center gap-2 bg-transparent hover:bg-black/5 dark:hover:bg-white/5 border border-black/30 dark:border-white/30 px-5 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase text-black dark:text-white transition-colors group"
          >
            VIEW COMMITTEES
          </a>
        </div>

        <div className="animate-fade-up-delay-4 mt-8 sm:mt-10 lg:mt-14 flex flex-wrap gap-6 sm:gap-12 lg:gap-16 border-t border-black/10 dark:border-white/10 pt-8 max-w-3xl">
          {[
            { value: "300+", label: "Delegates Expected" },
            { value: "10+", label: "Committees" },
            { value: "25+", label: "EB Members" },
            { value: "₹1,500", label: "Starting Fee" }, 
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-inter text-black dark:text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {stat.value}
              </span>
              <span className="text-black/60 dark:text-white/60 text-[9px] sm:text-xs tracking-widest uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </main>

      {/* OFF-HERO SECTIONS */}
      <div className="relative z-40 bg-white dark:bg-black/50 dark:backdrop-blur-md">
        
        {/* Static Content Sections from Components */}
        <EBProfiles />
        
        <RulesOfProcedure />

        <VenueMap />

        <CountryMatrix />

        {/* Existing Sections Below (Committees, Schedule, Fees) */}
        <section id="committees" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-black/10 dark:border-white/10">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">THE COMMITTEES</h2>
            <p className="font-inter text-black/60 dark:text-white/60 max-w-[65ch] mb-16">Explore the diverse councils simulating global diplomacy. Each committee is designed to challenge delegates on pressing international issues.</p>
            
            <HoverEffect 
              items={[
                { link: "#", title: "General Assembly", description: "Addressing the geopolitical implications of artificial intelligence in warfare.", code: "UNGA", diff: "Beginner" },
                { link: "#", title: "Security Council", description: "Emergency session on the escalating crisis in the South China Sea.", code: "UNSC", diff: "Advanced" },
                { link: "#", title: "Human Rights Council", description: "Protecting the rights of climate refugees globally.", code: "UNHRC", diff: "Intermediate" },
                { link: "#", title: "World Health Org", description: "Formulating a global response framework for antibiotic resistance.", code: "WHO", diff: "Intermediate" },
                { link: "#", title: "All India Political Parties Meet", description: "Reviewing the Uniform Civil Code and its socio-political impact.", code: "AIPPM", diff: "Advanced" },
                { link: "#", title: "Int. Press Corps", description: "Documenting the conference through journalism and photography.", code: "IPC", diff: "All Levels" },
              ]}
            />
          </div>
        </section>

        <section id="schedule" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">ITINERARY</h2>
              <p className="font-inter text-black/60 dark:text-white/60 max-w-[65ch]">A strict schedule will be followed to ensure maximum productivity across all sessions. Note: Timings are subject to minor adjustments.</p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-podium text-2xl text-black dark:text-white mb-6 border-b border-black/10 dark:border-white/10 pb-4 tracking-widest uppercase">DAY ONE</h3>
                <ul className="space-y-6 font-inter text-sm">
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">08:00 AM</span><span className="text-black dark:text-white">Registrations & Breakfast</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">09:30 AM</span><span className="text-black dark:text-white">Opening Ceremony</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">11:00 AM</span><span className="text-black dark:text-white">Committee Session I</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">02:00 PM</span><span className="text-black dark:text-white">Lunch Break</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">03:00 PM</span><span className="text-black dark:text-white">Committee Session II</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">06:00 PM</span><span className="text-black dark:text-white">High Tea & Dispersal</span></li>
                </ul>
              </div>
              <div>
                <h3 className="font-podium text-2xl text-black dark:text-white mb-6 border-b border-black/10 dark:border-white/10 pb-4 tracking-widest uppercase">DAY TWO</h3>
                <ul className="space-y-6 font-inter text-sm">
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">09:00 AM</span><span className="text-black dark:text-white">Committee Session III</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">01:00 PM</span><span className="text-black dark:text-white">Lunch Break</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">02:00 PM</span><span className="text-black dark:text-white">Committee Session IV</span></li>
                  <li className="flex gap-4"><span className="text-black/60 dark:text-white/60 w-20 shrink-0 tracking-widest">04:30 PM</span><span className="text-black dark:text-white">Closing Ceremony & Awards</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="register" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-black/10 dark:border-white/10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="relative">
              <h2 className="relative z-20 font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">REGISTRATION TIERS</h2>
              <div className="w-full max-w-[40rem] h-32 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-difference dark:mix-blend-normal opacity-50 dark:opacity-100">
                <SparklesCore
                  background="transparent"
                  minSize={0.4}
                  maxSize={1.2}
                  particleDensity={80}
                  className="w-full h-full"
                  particleColor="#ffffff"
                />
              </div>
            </div>
            <p className="font-inter text-black/60 dark:text-white/60 max-w-[65ch] mx-auto mb-16">Choose your registration type. Early registration is recommended as committees fill up quickly.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { title: "Individual Delegate", price: "₹1,500", desc: "For independent participants not representing a school.", perks: ["Committee placement", "Meals & High Tea", "Delegate Kit & Placard", "Certificate of Participation"] },
                { title: "School Delegation", price: "₹1,200", desc: "Per delegate. Minimum of 10 delegates required.", perks: ["Priority committee placement", "Meals & High Tea", "Delegate Kits", "Faculty Advisor Access"] },
                { title: "Executive Board", price: "Free", desc: "For experienced MUNers applying to chair a committee.", perks: ["Honorarium provided", "Accommodation (Outstation)", "Meals & Transport", "EB Certification"] },
              ].map(tier => (
                <div key={tier.title} className="border border-black/10 dark:border-white/10 p-8 hover:border-black/30 dark:hover:border-white/30 bg-black/5 dark:bg-white/5 flex flex-col">
                  <h3 className="font-podium text-3xl text-black dark:text-white mb-2 uppercase">{tier.title}</h3>
                  <div className="text-black/80 dark:text-white/80 font-inter text-2xl font-semibold mb-4 tracking-tight">{tier.price}</div>
                  <p className="text-black/60 dark:text-white/60 text-sm mb-8 font-inter h-10">{tier.desc}</p>
                  <ul className="space-y-3 font-inter text-sm text-black/70 dark:text-white/70 mb-8 flex-1">
                    {tier.perks.map(p => (
                      <li key={p} className="flex items-start gap-3">
                        <div className="w-1 h-1 mt-2 bg-black/60 dark:bg-white/60 shrink-0"/> 
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="/register" className="block text-center w-full py-4 border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-black dark:text-white text-xs tracking-widest uppercase">
                    Select Tier
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative border-t border-black/10 dark:border-white/10 px-6 sm:px-10 lg:px-16 py-32 text-center overflow-hidden">
          {/* Creative Background Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(8rem,25vw,25rem)] font-podium text-black/[0.02] dark:text-white/[0.02] uppercase select-none pointer-events-none tracking-tighter whitespace-nowrap">
            MUN
          </div>
          
          <div className="relative z-10">
            <div className="font-podium text-black dark:text-white text-4xl mb-6 uppercase tracking-widest">MUN 2026</div>
            <p className="font-inter text-black/60 dark:text-white/60 text-sm mb-12">Krishna Public School, Sarona, Raipur, Chhattisgarh 492099</p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mb-16">
              {["Instagram", "LinkedIn", "Email"].map(link => (
                <a key={link} href="#" className="font-inter text-xs tracking-[0.2em] uppercase text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center">
                  {link}
                </a>
              ))}
            </div>
            <div className="text-[10px] tracking-widest text-black/60 dark:text-white/60 uppercase font-inter">
              © 2026 MUN. All rights reserved.
            </div>
          </div>
        </footer>
      </div>

      {/* §6 — Sticky mobile register CTA */}
      {showMobileCta && (
        <div className="mobile-register-cta">
          <a
            href="/register"
            className="flex items-center justify-center gap-2 w-full bg-white text-black py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-200 transition-colors min-h-[44px]"
          >
            REGISTER NOW
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
}
