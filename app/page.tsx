import { 
  ArrowUpRight, 
  Crown, 
  Shield, 
  Sparkles, 
  Brain, 
  Handshake, 
  Trophy, 
  Flame, 
  Award, 
  Users, 
  Building2, 
  Compass, 
  Globe, 
  Calendar, 
  Scale, 
  TrendingUp, 
  FileText, 
  Briefcase, 
  Megaphone, 
  PenTool, 
  Star,
  ChevronRight,
  Mic2,
  Hourglass,
  ScrollText,
  Globe2,
  Zap,
  ShieldCheck,
  FileCheck2,
  GraduationCap,
  UserCheck2,
  Landmark,
  IdCard,
  UtensilsCrossed,
  BookOpenCheck,
  FolderArchive,
  Headset,
  Coins,
  Medal,
  Gavel,
  MessagesSquare,
  Radio,
  FileSignature,
  UserPlus
} from "lucide-react";
import Image from "next/image";
import { RulesOfProcedure } from "@/components/sections/RulesOfProcedure";
import { VenueMap } from "@/components/sections/VenueMap";
import { CountryMatrix } from "@/components/sections/CountryMatrix";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { Navbar } from "@/components/layout/Navbar";
import { FAQ } from "@/components/sections/FAQ";
import { MobileCTA } from "@/components/MobileCTA";
import { siteMetadata } from "@/data/site";

export default function LandingPage() {
  return (
    <div className="relative w-full min-h-screen overflow-y-auto overflow-x-hidden bg-[#040814] text-[#E2E8F0] selection:bg-[#D4AF37]/30 selection:text-[#FFFDF5]">
      {/* Skip to main content for accessibility */}
      <a href="#main-content" className="skip-to-content">Skip to main content</a>

      {/* Global Fixed Background Flags Video (Plays continuously across the whole page) */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/media/hero-poster.jpg"
          className="w-full h-full object-cover opacity-50 sm:opacity-65 filter brightness-[0.9] contrast-[1.15] saturate-[1.2]"
          preload="auto"
        >
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Subtle Ambient Navy Tint & Vignettes */}
        <div className="absolute inset-0 bg-[#040814]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#040814_95%)] opacity-70" />
      </div>

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <main id="main-content" className="relative min-h-[92vh] flex flex-col justify-center px-6 sm:px-10 lg:px-16 pb-20 pt-8 sm:pt-12 overflow-hidden">
          
          {/* Subtle Ambient Radial Glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] bg-[#D4AF37]/15 rounded-full blur-[120px] pointer-events-none -z-10" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0E1E3F]/50 rounded-full blur-[100px] pointer-events-none -z-10" />

          <div className="flex flex-col max-w-5xl w-full z-10 mx-auto text-center items-center">
            
            {/* Floating Official Conclave Emblem */}
            <div className="animate-fade-up mb-6 relative group">
              <div className="absolute inset-0 rounded-full bg-[#D4AF37]/30 blur-xl group-hover:bg-[#D4AF37]/50 transition-all duration-500" />
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#D4AF37] p-1 bg-[#040814]/90 shadow-[0_0_35px_rgba(212,175,55,0.45)] backdrop-blur-md overflow-hidden">
                <Image
                  src="/media/logo.png"
                  alt="Official Bharat Diplomacy Conclave Seal"
                  fill
                  className="object-cover rounded-full"
                  priority
                />
              </div>
            </div>

            {/* Top Diplomatic Badge */}
            <div className="animate-fade-up mb-6 inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#D4AF37]/40 bg-[#071022]/85 backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <Shield className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#F6E5A6] text-xs sm:text-sm font-inter tracking-[0.25em] uppercase font-semibold">
                BHARAT DIPLOMACY CONCLAVE 2026
              </span>
            </div>

            {/* Main Conclave Headline */}
            <h1 className="animate-fade-up-delay-1 font-podium text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-gold-gradient uppercase leading-[0.95] tracking-tight max-w-5xl">
              BHARAT DIPLOMACY<br />
              <span className="text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">CONCLAVE</span>
            </h1>

            {/* Tagline / Subheading */}
            <div className="animate-fade-up-delay-2 mt-6 max-w-3xl">
              <p className="font-serif italic text-[#F6E5A6] text-lg sm:text-2xl font-normal tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                &ldquo;Where rigorous policy research meets high-stakes multilateral diplomacy.&rdquo;
              </p>
              <p className="font-inter text-[#CBD5E1] text-xs sm:text-sm uppercase tracking-[0.3em] mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                NEGOTIATE TODAY • SHAPE TOMORROW • LEAD BHAARAT
              </p>
            </div>

            {/* Action CTAs */}
            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <a
                href="/register"
                className="flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] via-[#EABF43] to-[#D4AF37] hover:brightness-110 text-[#040814] px-8 sm:px-10 py-4 text-xs sm:text-sm tracking-widest uppercase font-bold transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] rounded-sm group"
              >
                <Sparkles className="w-4 h-4 text-[#040814]" />
                APPLY FOR DELEGATION
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="#chambers"
                className="flex items-center gap-2 bg-[#071022]/90 hover:bg-[#0A162F] border border-[#D4AF37]/50 hover:border-[#D4AF37] px-8 sm:px-10 py-4 text-xs sm:text-sm tracking-widest uppercase text-[#F6E5A6] transition-all rounded-sm shadow-lg backdrop-blur-sm"
              >
                EXPLORE CHAMBERS
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="animate-fade-up-delay-4 mt-16 sm:mt-20 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 bg-[#071022]/90 border border-[#D4AF37]/30 shadow-2xl backdrop-blur-md">
              {[
                { value: "06", label: "Specialized Chambers", sub: "National & Global Simulations" },
                { value: "500+", label: "Delegates & Scholars", sub: "Pan-India Participation" },
                { value: "100%", label: "Real-time Matrix Hold", sub: "Live Seat Allocation" },
                { value: "₹1,500", label: "Delegate Access", sub: "All-Inclusive Conference Pass" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center text-center p-2">
                  <span className="font-podium text-gold-gradient text-3xl sm:text-4xl font-bold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[#FFFDF5] text-xs font-semibold tracking-wider uppercase mt-1">
                    {stat.label}
                  </span>
                  <span className="text-[#94A3B8] text-[10px] tracking-widest uppercase mt-0.5">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </main>

        {/* OFF-HERO CONTENT SECTIONS */}
        <div className="relative">
          
          {/* 1. Conference Overview & Vision */}
          <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#040814]/80 backdrop-blur-[2px] relative overflow-hidden">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Overview Column */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <div className="flex items-center gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                    Conference Vision
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase leading-tight">
                  A Premier Diplomatic Forum
                </h2>
                <div className="border-l-2 border-[#D4AF37] pl-6 space-y-4 font-inter text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
                  <p>
                    Bharat Diplomacy Conclave brings together aspiring diplomats, researchers, and student leaders to examine pressing national and international policy challenges.
                  </p>
                  <p>
                    Through structured parliamentary debate and crisis simulations, delegates analyze real-world geopolitical developments, draft actionable resolutions, and negotiate complex multi-party agreements.
                  </p>
                  <p className="text-xs text-[#94A3B8] uppercase tracking-widest">
                    The forum emphasizes research depth, procedural precision, and constructive multilateral problem solving.
                  </p>
                </div>
                <div className="p-4 bg-[#071022]/90 border border-[#D4AF37]/30 shadow-inner backdrop-blur-sm">
                  <p className="font-podium text-sm sm:text-base text-[#F6E5A6] uppercase tracking-widest">
                    Core Conference Objective:
                  </p>
                  <p className="font-serif italic text-lg sm:text-xl text-white mt-1">
                    &ldquo;Developing strategic thinking, policy drafting, and diplomatic leadership for the next generation.&rdquo;
                  </p>
                </div>
              </div>

              {/* Right: What Delegates Experience */}
              <div className="lg:col-span-6 p-8 sm:p-10 bg-[#071022]/90 border border-[#D4AF37]/30 shadow-2xl relative backdrop-blur-sm">
                <h3 className="font-podium text-xl sm:text-2xl text-[#F6E5A6] uppercase tracking-wider mb-6 pb-4 border-b border-[#D4AF37]/20">
                  Core Simulation Standards
                </h3>
                
                <div className="space-y-4 font-inter text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-8">
                  <p>Every committee session is organized around established parliamentary rules of procedure:</p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 bg-[#040814]/90 border border-[#D4AF37]/20 text-[#FFFDF5] flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span className="text-xs">Policy Working Papers</span>
                    </div>
                    <div className="p-3 bg-[#040814]/90 border border-[#D4AF37]/20 text-[#FFFDF5] flex items-center gap-2.5">
                      <MessagesSquare className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span className="text-xs">Multilateral Caucuses</span>
                    </div>
                    <div className="p-3 bg-[#040814]/90 border border-[#D4AF37]/20 text-[#FFFDF5] flex items-center gap-2.5">
                      <Radio className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span className="text-xs">Crisis Directives</span>
                    </div>
                    <div className="p-3 bg-[#040814]/90 border border-[#D4AF37]/20 text-[#FFFDF5] flex items-center gap-2.5">
                      <FileSignature className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span className="text-xs">Draft Resolutions</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#D4AF37]/20">
                  <p className="font-inter text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                    Rigorous Academic & Diplomatic Preparation
                  </p>
                  <p className="font-inter text-sm text-[#CBD5E1]">
                    Delegates receive comprehensive background guides authored by experienced chairs prior to conference commencement.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* 2. Core Pillars */}
          <section id="principles" className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#060E1E]/80 backdrop-blur-[2px] relative">
            <div className="max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022]/90 mb-4 backdrop-blur-sm">
                  <Brain className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                    Foundational Pillars
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
                  Conference Pillars
                </h2>
                <p className="font-inter text-[#94A3B8] text-sm sm:text-base mt-3">
                  The conference curriculum and evaluation criteria are anchored in four essential competencies of diplomacy.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    id: "01",
                    name: "INTELLECT",
                    icon: Brain,
                    rationale: "Comprehensive research and empirical policy depth.",
                    details: "Thorough grounding in international treaties, legal frameworks, historical precedents, and data-backed argumentation."
                  },
                  {
                    id: "02",
                    name: "DIPLOMACY",
                    icon: Handshake,
                    rationale: "Constructive consensus and cross-bloc negotiation.",
                    details: "Building multilateral coalitions, balancing competing sovereign priorities, and navigating diplomatic deadlocks."
                  },
                  {
                    id: "03",
                    name: "STRATEGY",
                    icon: Compass,
                    rationale: "Long-term foresight and contingency planning.",
                    details: "Anticipating counter-arguments, managing time-sensitive crises, and aligning committee directives with state policy."
                  },
                  {
                    id: "04",
                    name: "IMPACT",
                    icon: Crown,
                    rationale: "Actionable and implementable policy resolutions.",
                    details: "Drafting precise, clause-by-clause operative recommendations that can withstand legal, economic, and institutional scrutiny."
                  },
                ].map((item) => (
                  <div 
                    key={item.id}
                    className="p-8 bg-[#071022]/90 border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1 backdrop-blur-sm"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span className="font-podium text-3xl text-gold-gradient font-bold">{item.id}</span>
                        <item.icon className="w-6 h-6 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="font-podium text-xl text-[#FFFDF5] group-hover:text-[#F6E5A6] uppercase tracking-wider mb-3">
                        {item.name}
                      </h3>
                      <p className="font-serif italic text-sm text-[#F6E5A6] mb-4">
                        &ldquo;{item.rationale}&rdquo;
                      </p>
                    </div>
                    <p className="font-inter text-xs text-[#94A3B8] leading-relaxed border-t border-[#D4AF37]/20 pt-4">
                      {item.details}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 3. Simulation Chambers & Agendas */}
          <section id="chambers" className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#040814]/80 backdrop-blur-[2px]">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Flame className="w-5 h-5 text-[#D4AF37]" />
                    <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                      Simulation Chambers
                    </span>
                  </div>
                  <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
                    Committees & Agendas
                  </h2>
                  <p className="font-inter text-[#94A3B8] text-sm sm:text-base max-w-[65ch] mt-2">
                    Select from six specialized committees spanning national governance, international security, defense strategy, and press reporting.
                  </p>
                </div>

                <a
                  href="/matrix"
                  className="self-start md:self-auto flex items-center gap-2 border border-[#D4AF37] px-6 py-3 text-xs tracking-widest uppercase bg-[#D4AF37]/20 hover:bg-[#D4AF37]/35 text-[#FFFDF5] transition-all font-semibold backdrop-blur-sm"
                >
                  VIEW PORTFOLIO MATRIX
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                </a>
              </div>
              
              <HoverEffect 
                items={[
                  { 
                    link: "/register", 
                    title: "National Policy Assembly", 
                    description: "Address domestic governance challenges, federal-state administrative reforms, economic policies, and national legislative disputes.", 
                    code: "NPA", 
                    diff: "Flagship / Advanced" 
                  },
                  { 
                    link: "/register", 
                    title: "Global Security Council", 
                    description: "Deliberate on international nuclear non-proliferation, regional conflict resolution, peace treaties, and collective security architecture.", 
                    code: "GSC", 
                    diff: "Flagship / Advanced" 
                  },
                  { 
                    link: "/register", 
                    title: "Strategic War Room", 
                    description: "A continuous crisis simulation testing real-time strategic decision making, intelligence analysis, and rapid contingency responses.", 
                    code: "SWR", 
                    diff: "Continuous Crisis" 
                  },
                  { 
                    link: "/register", 
                    title: "General Assembly (DISEC)", 
                    description: "Examine international legal frameworks governing autonomous weapons systems, cybersecurity, and artificial intelligence in modern warfare.", 
                    code: "UNGA", 
                    diff: "Intermediate" 
                  },
                  { 
                    link: "/register", 
                    title: "All India Political Parties Meet", 
                    description: "Simulate national parliamentary discourse on the Uniform Civil Code, electoral system reforms, and legislative consensus across party platforms.", 
                    code: "AIPPM", 
                    diff: "Advanced" 
                  },
                  { 
                    link: "/register", 
                    title: "International Press Corps", 
                    description: "Investigate and report on committee proceedings through live press conferences, analytical reporting, editorial columns, and press dispatches.", 
                    code: "IPC", 
                    diff: "All Levels" 
                  },
                ]}
              />
            </div>
          </section>

          {/* 4. Diplomatic Competencies */}
          <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#060E1E]/80 backdrop-blur-[2px]">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                    Pedagogy & Training
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase leading-tight">
                  Key Learning Outcomes
                </h2>
                <p className="font-inter text-[#CBD5E1] text-sm sm:text-base leading-relaxed">
                  Delegates engage in intensive committee sessions designed to cultivate essential skills in advocacy, analytical reasoning, and diplomatic statecraft.
                </p>

                <div className="space-y-3 pt-4">
                  <p className="font-podium text-sm uppercase tracking-widest text-[#F6E5A6]">
                    Core Competencies Developed:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-inter text-xs sm:text-sm text-[#E2E8F0]">
                    {[
                      { title: "Structured public speaking & debate", icon: Mic2 },
                      { title: "Negotiating under tight time constraints", icon: Hourglass },
                      { title: "Drafting policy papers & resolutions", icon: ScrollText },
                      { title: "Synthesizing complex geopolitical research", icon: Globe2 },
                      { title: "Coalition building & consensus formation", icon: Handshake },
                      { title: "Crisis management & rapid adaptation", icon: Zap },
                      { title: "Defending state positions with rigor", icon: ShieldCheck },
                    ].map((skill) => (
                      <div key={skill.title} className="flex items-start gap-2.5 p-2.5 bg-[#071022]/90 border border-[#D4AF37]/20 backdrop-blur-sm">
                        <skill.icon className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{skill.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Institutional Benefits */}
              <div className="lg:col-span-5 p-8 bg-[#071022]/90 border border-[#D4AF37]/40 shadow-2xl space-y-6 backdrop-blur-sm">
                <h3 className="font-podium text-xl text-[#F6E5A6] uppercase tracking-wider">
                  For Institutions & Faculty
                </h3>
                <p className="font-inter text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  Bharat Diplomacy Conclave collaborates closely with participating schools, colleges, and faculty advisors to deliver a high-standard educational experience.
                </p>
                <div className="p-4 bg-[#040814]/90 border-l-2 border-[#D4AF37]">
                  <p className="font-serif italic text-sm text-[#FFFDF5]">
                    &ldquo;A structured platform for students to test their analytical and diplomatic skills in realistic environments.&rdquo;
                  </p>
                </div>
                <ul className="space-y-3 font-inter text-xs text-[#CBD5E1]">
                  <li className="flex items-center gap-2.5">
                    <FileCheck2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Verified delegate performance records</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <GraduationCap className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Experienced Executive Board mentorship</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <UserCheck2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>Delegation coordinator support throughout</span>
                  </li>
                </ul>
              </div>

            </div>
          </section>

          {/* 5. Delegate Recognition & Accreditation */}
          <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#040814]/80 backdrop-blur-[2px]">
            <div className="max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022]/90 mb-4 backdrop-blur-sm">
                  <Award className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                    Accreditation & Awards
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
                  Delegate Recognition & Certification
                </h2>
                <p className="font-inter text-[#94A3B8] text-sm sm:text-base mt-2">
                  All active participants receive official accreditation and are eligible for merit distinctions.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { title: "Official Certification", desc: "Signed certificate of participation with verified committee credentials.", icon: FileText },
                  { title: "Merit Awards", desc: "Best Delegate, High Commendation, and Special Mention awards across chambers.", icon: Trophy },
                  { title: "Diplomatic Networking", desc: "Interact with fellow student leaders, policy researchers, and advisors.", icon: Users },
                  { title: "Research Dossiers", desc: "Access comprehensive background guides and study materials.", icon: Star },
                  { title: "Institutional Honors", desc: "Best Delegation trophies awarded to top-performing school cohorts.", icon: Globe },
                  { title: "Academic Value", desc: "Tangible demonstration of leadership, research, and public speaking skills.", icon: Briefcase },
                  { title: "Press Dispatches", desc: "Featured coverage by the International Press Corps during sessions.", icon: Megaphone },
                  { title: "Delegate Kit", desc: "Official conference folder, committee placard, badge, and writing materials.", icon: PenTool },
                ].map((priv) => (
                  <div 
                    key={priv.title}
                    className="p-6 bg-[#071022]/90 border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col items-start shadow-md hover:-translate-y-1 backdrop-blur-sm"
                  >
                    <priv.icon className="w-6 h-6 text-[#D4AF37] mb-4" />
                    <h3 className="font-podium text-sm sm:text-base text-[#FFFDF5] uppercase tracking-wide mb-2">
                      {priv.title}
                    </h3>
                    <p className="font-inter text-xs text-[#94A3B8] leading-relaxed">
                      {priv.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 6. Delegate Timeline & Process */}
          <section id="journey" className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#060E1E]/80 backdrop-blur-[2px]">
            <div className="max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022]/90 mb-4 backdrop-blur-sm">
                  <Compass className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                    Process & Timeline
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
                  Delegate Preparation Timeline
                </h2>
                <p className="font-inter text-[#94A3B8] text-sm sm:text-base mt-2">
                  Follow these structured phases from initial application through final committee resolutions.
                </p>
              </div>

              {/* 6 Steps Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { step: "01", title: "APPLY", desc: "Submit your preferences for committee chambers and country portfolios." },
                  { step: "02", title: "RESEARCH", desc: "Review background guides, policy dossiers, and state foreign policy papers." },
                  { step: "03", title: "DEBATE", desc: "Engage in formal parliamentary speeches and moderated caucuses." },
                  { step: "04", title: "NEGOTIATE", desc: "Form regional coalitions and author comprehensive working papers." },
                  { step: "05", title: "RESOLVE", desc: "Table draft resolutions and vote on amendments during plenary sessions." },
                  { step: "06", title: "CERTIFY", desc: "Receive official conference certificates and merit awards at the closing ceremony." },
                ].map((s) => (
                  <div key={s.step} className="p-6 bg-[#071022]/90 border border-[#D4AF37]/30 flex flex-col justify-between shadow-lg backdrop-blur-sm">
                    <div>
                      <span className="font-podium text-2xl text-gold-gradient font-bold">{s.step}</span>
                      <h3 className="font-podium text-base text-[#FFFDF5] uppercase tracking-wider my-2">{s.title}</h3>
                    </div>
                    <p className="font-inter text-xs text-[#94A3B8] leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 7. Eligibility & Representation */}
          <section className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#040814]/80 backdrop-blur-[2px]">
            <div className="max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022]/90 mb-4 backdrop-blur-sm">
                  <Users className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                    Eligibility
                  </span>
                </div>
                <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
                  Who Can Participate
                </h2>
                <p className="font-inter text-[#94A3B8] text-sm sm:text-base mt-2">
                  The conference accommodates varied experience levels across five delegate categories.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { title: "HIGH SCHOOL", sub: "Students in Grades 9 through 12 across all academic streams.", icon: Building2 },
                  { title: "UNDERGRADUATES", sub: "College students pursuing law, humanities, sciences, or commerce.", icon: Crown },
                  { title: "POSTGRADUATES", sub: "Scholars specializing in international relations and public policy.", icon: Briefcase },
                  { title: "YOUNG LEADERS", sub: "Independent researchers, debaters, and policy enthusiasts.", icon: Globe },
                  { title: "DELEGATIONS", sub: "School and university cohorts represented by faculty advisors.", icon: Award },
                ].map((who) => (
                  <div key={who.title} className="p-6 bg-[#071022]/90 border border-[#D4AF37]/25 text-center flex flex-col items-center backdrop-blur-sm">
                    <who.icon className="w-6 h-6 text-[#D4AF37] mb-3" />
                    <h3 className="font-podium text-sm text-[#FFFDF5] uppercase tracking-wide mb-2">{who.title}</h3>
                    <p className="font-inter text-xs text-[#94A3B8]">{who.sub}</p>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* 8. Live Country/Portfolio Matrix Component */}
          <CountryMatrix preview={true} />

          {/* 9. Rules of Procedure Component */}
          <RulesOfProcedure />

          {/* 10. Venue & Location Component */}
          <VenueMap />

          {/* 11. Registration & Allocation Tiers */}
          <section id="fees" className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 border-t border-[#D4AF37]/20 bg-[#060E1E]/80 backdrop-blur-[2px] relative">
            <div className="max-w-7xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022]/90 mb-4 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
                  Fee Structure
                </span>
              </div>
              <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide mb-4">
                Registration & Allocation Tiers
              </h2>
              <p className="font-inter text-[#94A3B8] text-sm sm:text-base max-w-[65ch] mx-auto mb-16">
                Early submission secures preferred ranking in the portfolio allotment queue.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {[
                  { 
                    title: "Individual Delegate", 
                    price: "₹1,500", 
                    desc: "For independent scholars, high schoolers, and college students.", 
                    perks: [
                      { text: "Guaranteed chamber placement (NPA, GSC, SWR, UNGA, AIPPM)", icon: Landmark },
                      { text: "Official delegate kit, placard, and conference credentials", icon: IdCard },
                      { text: "Luncheon, high tea, and refreshments during conference days", icon: UtensilsCrossed },
                      { text: "Official certificate of participation", icon: Award },
                      { text: "Access to background guides and delegate portals", icon: BookOpenCheck }
                    ] 
                  },
                  { 
                    title: "Institutional Delegation", 
                    price: "₹1,200", 
                    desc: "Per delegate. For school and college cohorts of 10 or more delegates.", 
                    perks: [
                      { text: "Priority ranked portfolio allotment across chambers", icon: Flame },
                      { text: "Complimentary Faculty Advisor pass and hospitality", icon: UserPlus },
                      { text: "Full delegate kits and institutional participation certificates", icon: FolderArchive },
                      { text: "Eligibility for Best Delegation Championship Trophy", icon: Trophy },
                      { text: "Dedicated delegation coordinator support", icon: Headset }
                    ] 
                  },
                  { 
                    title: "Executive Board / Chair", 
                    price: "By Application", 
                    desc: "For experienced committee chairs, vice-chairs, and directors.", 
                    perks: [
                      { text: "Executive honorarium and accommodation for outstation chairs", icon: Coins },
                      { text: "Official Executive Board certificate and credentials", icon: Medal },
                      { text: "Direct leadership over committee chambers", icon: Gavel },
                      { text: "Networking reception with keynote guests and advisors", icon: Users }
                    ] 
                  },
                ].map(tier => (
                  <div 
                    key={tier.title} 
                    className="border border-[#D4AF37]/30 p-8 hover:border-[#D4AF37] bg-[#071022]/90 flex flex-col justify-between transition-all duration-300 shadow-xl relative group backdrop-blur-sm"
                  >
                    <div>
                      <h3 className="font-podium text-2xl text-[#FFFDF5] group-hover:text-[#F6E5A6] uppercase mb-2">{tier.title}</h3>
                      <div className="font-podium text-3xl text-gold-gradient font-bold mb-3 tracking-tight">{tier.price}</div>
                      <p className="text-[#94A3B8] text-xs font-inter mb-6 min-h-[32px]">{tier.desc}</p>
                      <ul className="space-y-3 font-inter text-xs text-[#CBD5E1] mb-8 border-t border-[#D4AF37]/15 pt-4">
                        {tier.perks.map(p => (
                          <li key={p.text} className="flex items-start gap-2.5">
                            <p.icon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" /> 
                            <span className="leading-relaxed">{p.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a 
                      href="/register" 
                      className="block text-center w-full py-3.5 border border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37] hover:text-[#040814] transition-all text-[#FFFDF5] font-semibold text-xs tracking-widest uppercase rounded-sm shadow-md"
                    >
                      Apply for Allotment
                    </a>
                  </div>
                ))}
              </div>

              {/* Closing Banner */}
              <div className="mt-20 p-8 sm:p-14 bg-gradient-to-b from-[#071022]/95 to-[#040814]/95 border border-[#D4AF37]/40 shadow-2xl text-center max-w-4xl mx-auto backdrop-blur-md">
                <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                  BHARAT DIPLOMACY CONCLAVE 2026
                </span>
                <p className="font-serif italic text-lg sm:text-2xl text-white my-4">
                  &ldquo;Constructive diplomacy and informed leadership begin with thoughtful dialogue.&rdquo;
                </p>
                <div className="my-6 border-t border-b border-[#D4AF37]/20 py-4">
                  <p className="font-podium text-sm sm:text-base text-[#F6E5A6] uppercase tracking-widest">
                    NEGOTIATE TODAY. SHAPE TOMORROW. LEAD BHAARAT.
                  </p>
                </div>
                <a
                  href="/register"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-[#D4AF37] via-[#EABF43] to-[#D4AF37] hover:brightness-110 text-[#040814] px-10 py-4 text-xs sm:text-sm tracking-widest uppercase font-bold transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] rounded-sm mt-4"
                >
                  PROCEED TO DELEGATE REGISTRATION
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

            </div>
          </section>

          {/* 12. FAQ Section */}
          <FAQ />

          {/* 13. Regal Footer */}
          <footer className="relative border-t border-[#D4AF37]/20 bg-[#03060F]/90 backdrop-blur-md px-6 sm:px-10 lg:px-16 py-20 text-center overflow-hidden">
            
            <div className="relative z-10 max-w-5xl mx-auto">
              <div className="flex flex-col items-center justify-center gap-3 mb-4">
                <div className="relative w-16 h-16 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                  <Image
                    src="/media/logo.png"
                    alt="Official Bharat Diplomacy Conclave Seal"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="font-podium text-gold-gradient text-2xl sm:text-3xl uppercase tracking-widest font-bold">
                  BHARAT DIPLOMACY CONCLAVE
                </div>
              </div>
              <p className="font-inter text-[#94A3B8] text-xs sm:text-sm mb-10 tracking-widest uppercase">
                Where Perspectives Meet • Solutions Emerge • 2026 Edition
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-12 border-t border-b border-[#D4AF37]/15 py-6">
                {[
                  { name: "Portfolio Matrix", href: "/matrix" },
                  { name: "Registration", href: "/register" },
                  { name: "Background Guides", href: "/guides" },
                  { name: "Official Export", href: "/export" },
                  { name: "Privacy Policy", href: "/privacy" },
                  { name: "Terms & Conditions", href: "/terms" },
                  { name: "Contact Secretariat", href: siteMetadata.social.email },
                ].map(link => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="font-inter text-xs tracking-widest uppercase text-[#94A3B8] hover:text-[#D4AF37] transition-colors p-1"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-[10px] tracking-widest text-[#94A3B8] uppercase font-inter">
                <span>© 2026 Bharat Diplomacy Conclave. All rights reserved.</span>
                <span className="hidden sm:inline">•</span>
                <span>PCI-DSS & DPDP India Certified</span>
              </div>
            </div>
          </footer>

        </div>
      </div>

      {/* Sticky mobile register CTA */}
      <MobileCTA />
    </div>
  );
}
