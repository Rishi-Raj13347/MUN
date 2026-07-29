"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Crown, X, FileText, ChevronRight } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { EBProfiles } from "@/components/sections/EBProfiles";
import { RulesOfProcedure } from "@/components/sections/RulesOfProcedure";
import { VenueMap } from "@/components/sections/VenueMap";
import { CountryMatrix } from "@/components/sections/CountryMatrix";
import { TacticalGlobe } from "@/components/sections/TacticalGlobe";

/* ── Scroll-triggered reveal wrapper ──────────────────────── */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated Counter ──────────────────────────────────────── */
function AnimatedStat({ value, label, id }: { value: string; label: string; id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: parseInt(id) * 0.1 }}
      className="p-5 sm:p-6 lg:p-8 flex flex-col relative group"
    >
      <span className="absolute top-2 left-3 sm:top-3 font-mono text-[9px] text-dossier-ink/30 group-hover:text-dossier-cobalt transition-colors">
        [SEC.{id}]
      </span>
      <span className="font-mono text-2xl sm:text-3xl lg:text-5xl text-dossier-ink font-medium tracking-tighter mt-4">
        {value}
      </span>
      <span className="font-mono text-[9px] sm:text-[10px] text-dossier-ink/60 tracking-widest uppercase mt-2">
        {label}
      </span>
    </motion.div>
  );
}

/* ── Mobile nav menu items ─────────────────────────────────── */
const navItems = ["Committees", "Executive Board", "Schedule", "Venue"];

const menuVariants = {
  closed: { opacity: 0, x: "100%" },
  open: {
    opacity: 1,
    x: "0%",
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94], staggerChildren: 0.06, delayChildren: 0.15 },
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};
const menuItemVariants = {
  closed: { opacity: 0, x: 40 },
  open: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Track scroll for sticky navbar background */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <div className="relative w-full min-h-screen">
      
      {/* Structural Grid lines (fixed background) */}
      <div className="fixed inset-0 pointer-events-none hidden sm:flex justify-between px-6 sm:px-10 lg:px-16 z-0">
        <div className="w-[1px] h-full bg-dossier-grid/50" />
        <div className="w-[1px] h-full bg-dossier-grid/50" />
      </div>

      {/* ─── Navbar ─── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-10 lg:px-16 py-3 sm:py-4 border-b border-dossier-grid transition-all duration-300 ${
          scrolled
            ? "bg-dossier-base/95 backdrop-blur-md shadow-sm"
            : "bg-dossier-base/80 backdrop-blur-sm"
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-9 h-9 sm:w-8 sm:h-8 border border-dossier-ink flex items-center justify-center">
            <Crown className="w-4 h-4 text-dossier-ink" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg sm:text-xl leading-none text-dossier-ink">KPSMUN</span>
            <span className="font-mono text-[8px] sm:text-[9px] tracking-widest text-dossier-ink/50 uppercase mt-0.5">Ref: 2026.CONF</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-widest uppercase">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-dossier-ink/70 hover:text-dossier-ink transition-colors py-2"
            >
              [{item}]
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <a
            href="/register"
            className="flex items-center gap-2 bg-dossier-ink text-dossier-base px-6 py-3 font-mono text-[11px] tracking-widest uppercase hover:bg-dossier-cobalt transition-colors group touch-target"
          >
            INITIALIZE REGISTRATION
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2.5 border border-dossier-ink text-dossier-ink touch-target flex items-center justify-center active:bg-dossier-ink/5"
            aria-label="Open menu"
          >
            <div className="flex flex-col gap-[5px]">
              <div className="w-5 h-0.5 bg-current" />
              <div className="w-5 h-0.5 bg-current" />
              <div className="w-3.5 h-0.5 bg-current" />
            </div>
          </button>
        </div>
      </nav>

      {/* ─── Mobile Menu Overlay ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 z-50 bg-dossier-base flex flex-col"
          >
            <div className="flex items-center justify-between px-4 sm:px-10 py-3 border-b border-dossier-grid">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 border border-dossier-ink flex items-center justify-center bg-dossier-ink text-dossier-base">
                  <Crown className="w-4 h-4" />
                </div>
                <div className="font-serif font-bold text-lg leading-none text-dossier-ink">KPSMUN</div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2.5 border border-dossier-ink text-dossier-ink touch-target flex items-center justify-center active:bg-dossier-ink/5"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col p-6 sm:p-10 font-mono text-sm tracking-widest uppercase gap-2">
              {navItems.map((item) => (
                <motion.a
                  key={item}
                  variants={menuItemVariants}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-dossier-grid py-5 text-dossier-ink flex justify-between items-center active:bg-dossier-ink/5 -mx-6 px-6 touch-target"
                >
                  {item}
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </motion.a>
              ))}
              <motion.a
                variants={menuItemVariants}
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="mt-auto bg-dossier-ink text-dossier-base py-5 text-center font-mono text-xs tracking-widest uppercase flex justify-center items-center gap-2 touch-target active:bg-dossier-cobalt"
              >
                INITIALIZE REGISTRATION
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Hero Section ─── */}
      <div className="relative z-30 flex flex-col lg:flex-row min-h-[calc(100vh-57px)] sm:min-h-[calc(100vh-73px)] border-b border-dossier-grid mt-[57px] sm:mt-[73px]">
        
        {/* Left Column: Briefing Text */}
        <div className="w-full lg:w-1/2 p-5 sm:p-10 lg:p-16 flex flex-col justify-center border-r-0 lg:border-r border-dossier-grid">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <div className="font-mono text-[9px] sm:text-[10px] text-dossier-wax border border-dossier-wax px-2 py-0.5 uppercase tracking-widest">
              CLASS: UNCLASSIFIED
            </div>
            <div className="w-8 sm:w-12 h-[1px] bg-dossier-grid" />
            <div className="font-mono text-[9px] sm:text-[10px] text-dossier-ink/50 uppercase tracking-widest hidden sm:block">
              DATE: {new Date().toISOString().split('T')[0]}
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif font-semibold text-[2.5rem] leading-[0.92] sm:text-6xl lg:text-7xl text-dossier-ink tracking-tight mb-6 sm:mb-8"
          >
            A New Paradigm <br /> in Global <br /> Diplomacy.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="font-inter text-dossier-ink/80 text-sm sm:text-base leading-relaxed max-w-md mb-8 sm:mb-10 border-l-2 border-dossier-cobalt pl-4"
          >
            A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world — chaired by a rigorously trained Executive Board.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <a
              href="/register"
              className="flex justify-center items-center gap-3 bg-dossier-ink text-dossier-base px-6 py-4 font-mono text-[11px] tracking-widest uppercase hover:bg-dossier-cobalt transition-colors group touch-target active:scale-[0.98]"
            >
              ACCESS CREDENTIALS
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#committees"
              className="flex justify-center items-center gap-3 border border-dossier-ink text-dossier-ink px-6 py-4 font-mono text-[11px] tracking-widest uppercase hover:bg-dossier-ink/5 transition-colors touch-target active:scale-[0.98]"
            >
              <FileText className="w-4 h-4" />
              VIEW DOSSIERS
            </a>
          </motion.div>

        </div>

        {/* Right Column: Tactical Globe */}
        <div className="w-full lg:w-1/2 h-[40vh] sm:h-[50vh] lg:h-auto relative bg-[#eef0f3]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-dossier-base)_100%)] pointer-events-none z-10 opacity-50" />
          <TacticalGlobe />
        </div>
      </div>

      {/* ─── Stats Ledger ─── */}
      <div className="border-b border-dossier-grid bg-white relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-dossier-grid border-l border-r border-dossier-grid mx-4 sm:mx-10 lg:mx-16">
          {[
            { value: "300+", label: "Delegates Expected", id: "01" },
            { value: "10+", label: "Committees", id: "02" },
            { value: "25+", label: "EB Members", id: "03" },
            { value: "₹1,500", label: "Starting Fee", id: "04" }, 
          ].map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      <div className="relative z-40 bg-dossier-base">
        
        {/* Dynamic / React Components */}
        <EBProfiles />
        <RulesOfProcedure />
        <VenueMap />
        <CountryMatrix />

        {/* ─── Committees Dossier Section ─── */}
        <section id="committees" className="border-t border-dossier-grid">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Section Header */}
            <div className="lg:col-span-4 p-5 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r border-dossier-grid bg-white">
              <Reveal>
                <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-4 sm:mb-6">
                  FILE REF: COMMITTEES
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dossier-ink mb-4 sm:mb-6">
                  The <br/> Councils.
                </h2>
                <p className="font-inter text-sm text-dossier-ink/70 leading-relaxed mb-6 sm:mb-8">
                  Explore the diverse councils simulating global diplomacy. Each committee is designed to challenge delegates on pressing international issues.
                </p>
                <div className="w-8 h-[2px] bg-dossier-cobalt" />
              </Reveal>
            </div>

            {/* Committee Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-dossier-grid border-b border-dossier-grid">
              
              {[
                { title: "General Assembly", desc: "Geopolitical implications of AI in warfare.", code: "UNGA", diff: "L1_BEGINNER" },
                { title: "Security Council", desc: "Emergency session: South China Sea crisis.", code: "UNSC", diff: "L3_ADVANCED" },
                { title: "Human Rights", desc: "Protecting rights of climate refugees globally.", code: "UNHRC", diff: "L2_INTERMEDIATE" },
                { title: "World Health", desc: "Global response framework for antibiotic resistance.", code: "WHO", diff: "L2_INTERMEDIATE" },
                { title: "AIPPM", desc: "Reviewing the Uniform Civil Code and socio-political impact.", code: "AIPPM", diff: "L3_ADVANCED" },
                { title: "Press Corps", desc: "Documenting the conference via journalism.", code: "IPC", diff: "L0_ALL" },
              ].map((c, i) => (
                <Reveal key={c.code} delay={i * 0.06}>
                  <div className="p-5 sm:p-6 lg:p-8 hover:bg-white transition-colors group cursor-crosshair border-b sm:border-b border-dossier-grid relative flex flex-col h-full border-l-2 border-l-transparent hover:border-l-dossier-cobalt active:bg-dossier-base/50">
                    <div className="flex justify-between items-start mb-8 sm:mb-12">
                      <span className="font-mono text-xs font-bold text-dossier-ink border border-dossier-ink px-2 py-1">
                        {c.code}
                      </span>
                      <span className="font-mono text-[8px] sm:text-[9px] text-dossier-ink/40 uppercase tracking-widest text-right">
                        {c.diff}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-dossier-ink mb-2 sm:mb-3 group-hover:text-dossier-cobalt transition-colors">
                      {c.title}
                    </h3>
                    <p className="font-inter text-xs text-dossier-ink/70 leading-relaxed mb-4 sm:mb-6 flex-1">
                      {c.desc}
                    </p>
                    <div className="font-mono text-[10px] text-dossier-ink/40 uppercase tracking-widest border-t border-dossier-grid/50 pt-3 sm:pt-4 flex justify-between items-center">
                      <span>VIEW BRIEFING</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </Reveal>
              ))}
              
            </div>
          </div>
        </section>

        {/* ─── Schedule / Agenda ─── */}
        <section id="schedule" className="border-t border-dossier-grid bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-dossier-grid">
            
            <div className="lg:col-span-3 p-5 sm:p-10 lg:p-16">
              <Reveal>
                <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-4 sm:mb-6">
                  FILE REF: ITINERARY
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-dossier-ink mb-4 sm:mb-6">
                  Official <br/> Agenda.
                </h2>
                <p className="font-inter text-xs text-dossier-ink/70 leading-relaxed">
                  A strict schedule will be followed to ensure maximum productivity across all sessions. Timings subject to clearance.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-dossier-grid">
              {/* Day 1 */}
              <div className="p-5 sm:p-10 lg:p-16">
                <Reveal>
                  <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 border-b border-dossier-ink pb-3 sm:pb-4">
                    <div className="font-mono text-lg sm:text-xl text-dossier-ink font-bold">DAY 01</div>
                    <div className="font-mono text-[9px] sm:text-[10px] text-dossier-ink/50 tracking-widest uppercase">Initial Proceedings</div>
                  </div>
                </Reveal>
                <ul className="space-y-0">
                  {[
                    { time: "0800 HRS", event: "Registrations & Breakfast" },
                    { time: "0930 HRS", event: "Opening Ceremony" },
                    { time: "1100 HRS", event: "Committee Session I" },
                    { time: "1400 HRS", event: "Lunch Break" },
                    { time: "1500 HRS", event: "Committee Session II" },
                    { time: "1800 HRS", event: "High Tea & Dispersal" },
                  ].map((s, i) => (
                    <Reveal key={s.time} delay={i * 0.05}>
                      <li className="flex items-baseline gap-3 sm:gap-6 group py-3 border-l-2 border-dossier-grid pl-4 hover:border-l-dossier-cobalt transition-colors">
                        <span className="font-mono text-[11px] sm:text-xs text-dossier-ink/40 w-20 sm:w-24 shrink-0 group-hover:text-dossier-cobalt transition-colors">{s.time}</span>
                        <span className="font-inter text-sm text-dossier-ink font-medium">{s.event}</span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>

              {/* Day 2 */}
              <div className="p-5 sm:p-10 lg:p-16 bg-dossier-base/30">
                <Reveal>
                  <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 border-b border-dossier-ink pb-3 sm:pb-4">
                    <div className="font-mono text-lg sm:text-xl text-dossier-ink font-bold">DAY 02</div>
                    <div className="font-mono text-[9px] sm:text-[10px] text-dossier-ink/50 tracking-widest uppercase">Resolution & Closure</div>
                  </div>
                </Reveal>
                <ul className="space-y-0">
                  {[
                    { time: "0900 HRS", event: "Committee Session III" },
                    { time: "1300 HRS", event: "Lunch Break" },
                    { time: "1400 HRS", event: "Committee Session IV" },
                    { time: "1630 HRS", event: "Closing Ceremony & Awards" },
                  ].map((s, i) => (
                    <Reveal key={s.time} delay={i * 0.05}>
                      <li className="flex items-baseline gap-3 sm:gap-6 group py-3 border-l-2 border-dossier-grid pl-4 hover:border-l-dossier-cobalt transition-colors">
                        <span className="font-mono text-[11px] sm:text-xs text-dossier-ink/40 w-20 sm:w-24 shrink-0 group-hover:text-dossier-cobalt transition-colors">{s.time}</span>
                        <span className="font-inter text-sm text-dossier-ink font-medium">{s.event}</span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* ─── Registration Credentials ─── */}
        <section id="register" className="border-t border-dossier-grid p-5 sm:p-10 lg:p-16 bg-[#eef0f3]">
          <div className="max-w-7xl mx-auto">
            
            <Reveal>
              <div className="flex flex-col items-center text-center mb-10 sm:mb-16">
                <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-dossier-ink flex items-center justify-center mb-5 sm:mb-6">
                  <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-dossier-ink" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dossier-ink mb-3 sm:mb-4">
                  Delegate Credentials
                </h2>
                <p className="font-inter text-sm text-dossier-ink/70 max-w-xl">
                  Choose your registration classification. Processing of applications is handled strictly on a rolling basis.
                </p>
              </div>
            </Reveal>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-dossier-grid bg-white">
              {[
                { title: "Independent", price: "₹1,500", desc: "For independent participants not representing a school.", perks: ["Committee placement", "Meals & High Tea", "Delegate Kit & Placard", "Certificate of Participation"], featured: false },
                { title: "Delegation", price: "₹1,200", desc: "Per delegate. Minimum of 10 delegates required.", perks: ["Priority placement", "Meals & High Tea", "Delegate Kits", "Faculty Advisor Access"], featured: true },
                { title: "Executive", price: "N/A", desc: "For experienced MUNers applying to chair a committee.", perks: ["Honorarium provided", "Accommodation (Outstation)", "Meals & Transport", "EB Certification"], featured: false },
              ].map((tier, i) => (
                <Reveal key={tier.title} delay={i * 0.1}>
                  <div className={`p-6 sm:p-8 flex flex-col ${i !== 2 ? 'border-b md:border-b-0 md:border-r border-dossier-grid' : ''} ${tier.featured ? 'bg-dossier-ink/[0.02] ring-1 ring-inset ring-dossier-cobalt/20' : ''}`}>
                    <div className="font-mono text-[10px] text-dossier-ink/40 uppercase tracking-widest mb-3 sm:mb-4">
                      FORM {i+1}A
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-dossier-ink mb-2">{tier.title}</h3>
                    {tier.featured && (
                      <div className="font-mono text-[8px] text-dossier-cobalt uppercase tracking-widest mb-2 border border-dossier-cobalt/30 px-2 py-0.5 w-fit">RECOMMENDED</div>
                    )}
                    <div className="font-mono text-lg sm:text-xl font-bold text-dossier-ink mb-3 sm:mb-4">{tier.price}</div>
                    <p className="font-inter text-xs text-dossier-ink/70 mb-6 sm:mb-8 min-h-[2rem]">{tier.desc}</p>
                    
                    <div className="flex-1 mb-6 sm:mb-8">
                      <div className="font-mono text-[9px] text-dossier-ink/50 uppercase tracking-widest mb-3 sm:mb-4 border-b border-dossier-grid/50 pb-2">
                        Clearance Level Includes:
                      </div>
                      <ul className="space-y-2.5 sm:space-y-3 font-inter text-xs text-dossier-ink/80">
                        {tier.perks.map(p => (
                          <li key={p} className="flex items-start gap-2">
                            <span className="font-mono text-dossier-cobalt mt-0.5">»</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a href="/register" className="block text-center w-full py-4 border border-dossier-ink bg-white hover:bg-dossier-ink text-dossier-ink hover:text-white transition-colors font-mono text-[10px] tracking-widest uppercase touch-target active:scale-[0.98]">
                      PROCESS FORM
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Footer ─── */}
        <footer className="border-t border-dossier-ink bg-dossier-ink text-dossier-base px-4 sm:px-10 lg:px-16 py-14 sm:py-20 text-center relative overflow-hidden">
          
          <div className="relative z-10 max-w-4xl mx-auto">
            <Reveal>
              <div className="w-10 h-10 sm:w-12 sm:h-12 border border-dossier-base/30 flex items-center justify-center mx-auto mb-6 sm:mb-8">
                <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-dossier-base" />
              </div>
            </Reveal>
            
            <Reveal delay={0.1}>
              <div className="font-serif text-2xl sm:text-3xl lg:text-4xl mb-4 sm:mb-6">KPSMUN 2026</div>
            </Reveal>
            
            <Reveal delay={0.15}>
              <div className="font-mono text-[9px] sm:text-[10px] tracking-widest text-dossier-base/50 uppercase mb-8 sm:mb-12 flex flex-col md:flex-row justify-center items-center gap-1.5 md:gap-6">
                <span>Krishna Public School</span>
                <span className="hidden md:block w-1 h-1 bg-dossier-base/30 rounded-full" />
                <span>Sarona, Raipur, CG 492099</span>
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-12 sm:mb-16 font-mono text-[11px] tracking-[0.2em] uppercase">
                {["Instagram", "LinkedIn", "Email"].map(link => (
                  <a key={link} href="#" className="text-dossier-base/60 hover:text-dossier-base transition-colors border-b border-transparent hover:border-dossier-base pb-1 py-2 touch-target flex items-center">
                    {link}
                  </a>
                ))}
              </div>
            </Reveal>
            
            <div className="font-mono text-[8px] sm:text-[9px] tracking-widest text-dossier-base/30 uppercase border-t border-dossier-base/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
              <span>© 2026 KPSMUN. All rights reserved.</span>
              <span>END OF TRANSMISSION</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
