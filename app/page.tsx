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
import { Navbar } from "@/components/layout/Navbar";
import dynamic from "next/dynamic";
const TacticalGlobe = dynamic(() => import("@/components/sections/TacticalGlobe").then(mod => mod.TacticalGlobe), { ssr: false });

const NAV_SECTIONS = ["committees", "executive-board", "schedule", "venue"] as const;
const NAV_LABELS: Record<string, string> = {
  "committees": "Committees",
  "executive-board": "Executive Board",
  "schedule": "Schedule",
  "venue": "Venue",
};

export default function LandingPage() {
  const [showMobileCta, setShowMobileCta] = useState(false);

  // §6 — Show sticky mobile CTA once user scrolls past hero
  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div className="relative w-full min-h-screen overflow-y-auto overflow-x-hidden bg-slate-50 dark:bg-black selection:bg-slate-200 dark:selection:bg-white/30 selection:text-slate-900 dark:selection:text-white">
      {/* §3 — Skip to main content */}
      <a href="#main-content" className="skip-to-content">Skip to main content</a>

      {/* Persistent Globe Background */}
      <div className="fixed inset-0 -z-20 w-full h-full opacity-60 mix-blend-multiply dark:mix-blend-normal bg-slate-50 dark:bg-black">
        <TacticalGlobe />
      </div>

      <Navbar />

      {/* Hero Content — §8 h1 wrapper */}
      <main id="main-content" className="relative z-30 min-h-[calc(100vh-80px)] flex flex-col justify-center px-6 sm:px-10 lg:px-16 pb-20 pt-8 overflow-hidden">
        {/* Background Video scoped to Hero */}
        <div className="absolute inset-0 -z-10">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-40 dark:opacity-60 pointer-events-none"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/60 via-slate-50/20 to-slate-50 dark:from-black/80 dark:via-black/40 dark:to-black pointer-events-none" />
        </div>

        <div className="flex flex-col max-w-4xl w-full z-10 relative">
          <div className="animate-fade-up mb-6 lg:mb-8 flex items-center gap-3">
              <Crown className="w-4 h-4 text-slate-600 dark:text-white/70" />
              <span className="text-slate-600 dark:text-white/70 text-xs sm:text-sm font-inter tracking-[0.3em] uppercase">
                Global Model United Nations, Geneva
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1">
              <TextGenerateEffect 
                words="Model \n United \n Nations." 
                className="font-podium text-slate-900 dark:text-white uppercase leading-[0.8] tracking-tight text-[clamp(2.8rem,8vw,7rem)]"
              />
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 lg:mt-8 text-slate-600 dark:text-white/70 text-sm sm:text-base font-inter leading-relaxed max-w-md">
              A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world — <strong className="text-slate-900 dark:text-white font-semibold">chaired by a trained Executive Board.</strong>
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
                className="flex items-center gap-2 bg-transparent hover:bg-slate-100 dark:hover:bg-white/5 border border-slate-300 dark:border-white/30 px-5 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase text-slate-900 dark:text-white transition-colors group"
              >
                VIEW COMMITTEES
              </a>
            </div>

            <div className="animate-fade-up-delay-4 mt-8 sm:mt-10 lg:mt-14 flex flex-wrap gap-6 sm:gap-12 lg:gap-16 border-t border-slate-200 dark:border-white/10 pt-8 max-w-3xl">
              {[
                { value: "300+", label: "Delegates Expected" },
                { value: "10+", label: "Committees" },
                { value: "25+", label: "EB Members" },
                { value: "₹1,500", label: "Starting Fee" }, 
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="font-inter text-slate-900 dark:text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-slate-500 dark:text-white/60 text-[9px] sm:text-xs tracking-widest uppercase mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
        </div>
      </main>

      {/* OFF-HERO SECTIONS */}
      <div className="relative z-40 bg-slate-50 dark:bg-black dark:backdrop-blur-md">
        
        {/* Static Content Sections from Components */}
        <EBProfiles />
        
        <RulesOfProcedure />

        <VenueMap />

        <CountryMatrix preview={true} />

        {/* Existing Sections Below (Committees, Schedule, Fees) */}
        <section id="committees" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-4 uppercase">THE COMMITTEES</h2>
            <p className="font-inter text-slate-500 dark:text-white/60 max-w-[65ch] mb-16">Explore the diverse councils simulating global diplomacy. Each committee is designed to challenge delegates on pressing international issues.</p>
            
            <HoverEffect 
              items={[
                { 
                  link: "#", 
                  title: "General Assembly", 
                  description: "The United Nations General Assembly (UNGA) is the main deliberative, policymaking, and representative organ of the UN. In this session, delegates will address the geopolitical implications of artificial intelligence in warfare, exploring the balance between technological innovation and international humanitarian law. Emphasis will be placed on establishing robust regulatory frameworks to prevent an autonomous arms race while ensuring that AI serves global peace and security.", 
                  code: "UNGA", 
                  diff: "Beginner" 
                },
                { 
                  link: "#", 
                  title: "Security Council", 
                  description: "The Security Council has primary responsibility for the maintenance of international peace and security. This emergency session focuses on the rapidly escalating crisis in the South China Sea. Delegates representing the P5 and non-permanent members will be tested on their crisis management, negotiation tactics, and ability to draft decisive resolutions under immense pressure. Expect fast-paced updates, high stakes, and the constant threat of the veto.", 
                  code: "UNSC", 
                  diff: "Advanced" 
                },
                { 
                  link: "#", 
                  title: "Human Rights Council", 
                  description: "The UNHRC is an inter-governmental body responsible for promoting and protecting human rights around the globe. The current agenda addresses the urgent need to protect the rights of climate refugees globally. With millions displaced by extreme weather and rising sea levels, delegates must navigate complex legal definitions of statehood, asylum, and international responsibility to forge a comprehensive framework protecting the most vulnerable populations.", 
                  code: "UNHRC", 
                  diff: "Intermediate" 
                },
                { 
                  link: "#", 
                  title: "World Health Org", 
                  description: "The World Health Organization directs and coordinates international health matters within the UN system. The committee is tasked with formulating a global response framework for antibiotic resistance (AMR), a silent pandemic threatening modern medicine. Delegates must synthesize scientific data with socio-economic policies, addressing pharmaceutical regulations, agricultural practices, and equitable access to healthcare in developing nations.", 
                  code: "WHO", 
                  diff: "Intermediate" 
                },
                { 
                  link: "#", 
                  title: "All India Political Parties Meet", 
                  description: "The AIPPM is a specialized domestic committee that simulates a dynamic forum of Indian political leaders. The primary agenda involves reviewing the Uniform Civil Code and its socio-political impact across the diverse demographic landscape of India. Delegates will have to balance their political party manifestos, constitutional precedents, and public sentiment to navigate this highly polarized and deeply nuanced debate.", 
                  code: "AIPPM", 
                  diff: "Advanced" 
                },
                { 
                  link: "#", 
                  title: "Int. Press Corps", 
                  description: "The International Press Corps is the beating heart of the conference, documenting proceedings through rigorous journalism, photography, and editorial analysis. Reporters will be assigned to various committees to provide live updates, conduct press conferences, and uncover hidden alliances. The IPC holds delegates accountable, shaping the narrative of the conference and adding a layer of transparency and pressure to the substantive debates.", 
                  code: "IPC", 
                  diff: "All Levels" 
                },
              ]}
            />
          </div>
        </section>

        <section id="schedule" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-4 uppercase">ITINERARY</h2>
              <p className="font-inter text-slate-500 dark:text-white/60 max-w-[65ch]">A strict schedule will be followed to ensure maximum productivity across all sessions. Note: Timings are subject to minor adjustments.</p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-white/10 pb-4 tracking-widest uppercase">DAY ONE</h3>
                <ul className="space-y-6 font-inter text-sm">
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">08:00 AM</span><span className="text-slate-900 dark:text-white">Registrations & Breakfast</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">09:30 AM</span><span className="text-slate-900 dark:text-white">Opening Ceremony</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">11:00 AM</span><span className="text-slate-900 dark:text-white">Committee Session I</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">02:00 PM</span><span className="text-slate-900 dark:text-white">Lunch Break</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">03:00 PM</span><span className="text-slate-900 dark:text-white">Committee Session II</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">06:00 PM</span><span className="text-slate-900 dark:text-white">High Tea & Dispersal</span></li>
                </ul>
              </div>
              <div>
                <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-6 border-b border-slate-200 dark:border-white/10 pb-4 tracking-widest uppercase">DAY TWO</h3>
                <ul className="space-y-6 font-inter text-sm">
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">09:00 AM</span><span className="text-slate-900 dark:text-white">Committee Session III</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">01:00 PM</span><span className="text-slate-900 dark:text-white">Lunch Break</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">02:00 PM</span><span className="text-slate-900 dark:text-white">Committee Session IV</span></li>
                  <li className="flex gap-4"><span className="text-slate-500 dark:text-white/60 w-20 shrink-0 tracking-widest">04:30 PM</span><span className="text-slate-900 dark:text-white">Closing Ceremony & Awards</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="register" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="relative">
              <h2 className="relative z-20 font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-4 uppercase">REGISTRATION TIERS</h2>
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
            <p className="font-inter text-slate-500 dark:text-white/60 max-w-[65ch] mx-auto mb-16">Choose your registration type. Early registration is recommended as committees fill up quickly.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {[
                { title: "Individual Delegate", price: "₹1,500", desc: "For independent participants not representing a school.", perks: ["Committee placement", "Meals & High Tea", "Delegate Kit & Placard", "Certificate of Participation"] },
                { title: "School Delegation", price: "₹1,200", desc: "Per delegate. Minimum of 10 delegates required.", perks: ["Priority committee placement", "Meals & High Tea", "Delegate Kits", "Faculty Advisor Access"] },
                { title: "Executive Board", price: "Free", desc: "For experienced MUNers applying to chair a committee.", perks: ["Honorarium provided", "Accommodation (Outstation)", "Meals & Transport", "EB Certification"] },
              ].map(tier => (
                <div key={tier.title} className="border border-slate-200 dark:border-white/10 p-8 hover:border-slate-300 dark:hover:border-white/30 bg-slate-100 dark:bg-white/5 flex flex-col">
                  <h3 className="font-podium text-3xl text-slate-900 dark:text-white mb-2 uppercase">{tier.title}</h3>
                  <div className="text-slate-700 dark:text-white/80 font-inter text-2xl font-semibold mb-4 tracking-tight">{tier.price}</div>
                  <p className="text-slate-500 dark:text-white/60 text-sm mb-8 font-inter h-10">{tier.desc}</p>
                  <ul className="space-y-3 font-inter text-sm text-slate-600 dark:text-white/70 mb-8 flex-1">
                    {tier.perks.map(p => (
                      <li key={p} className="flex items-start gap-3">
                        <div className="w-1 h-1 mt-2 bg-black/60 dark:bg-white/60 shrink-0"/> 
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="/register" className="block text-center w-full py-4 border border-slate-300 dark:border-white/20 hover:border-black dark:hover:border-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-900 dark:text-white text-xs tracking-widest uppercase">
                    Select Tier
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative border-t border-slate-200 dark:border-white/10 px-6 sm:px-10 lg:px-16 py-32 text-center overflow-hidden">
          {/* Creative Background Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(8rem,25vw,25rem)] font-podium text-slate-900/[0.02] dark:text-white/[0.02] uppercase select-none pointer-events-none tracking-tighter whitespace-nowrap">
            MUN
          </div>
          
          <div className="relative z-10">
            <div className="font-podium text-slate-900 dark:text-white text-4xl mb-6 uppercase tracking-widest">MUN 2026</div>
            <p className="font-inter text-slate-500 dark:text-white/60 text-sm mb-12">Palais des Nations, 1211 Geneva, Switzerland</p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mb-16">
              {["Instagram", "LinkedIn", "Email"].map(link => (
                <a key={link} href="#" className="font-inter text-xs tracking-[0.2em] uppercase text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center">
                  {link}
                </a>
              ))}
            </div>
            <div className="text-[10px] tracking-widest text-slate-500 dark:text-white/60 uppercase font-inter">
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
            className="flex items-center justify-center gap-2 w-full bg-slate-50 text-slate-900 py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-200 transition-colors min-h-[44px]"
          >
            REGISTER NOW
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
}
