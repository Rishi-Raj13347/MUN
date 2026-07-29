"use client";

import { ebMembers } from "@/data/eb-members";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EBProfiles() {
  const secretariat = ebMembers.filter((m) => m.committee_id === null && !m.committee_code);
  const chairs = ebMembers.filter((m) => m.committee_id !== null || m.committee_code);

  return (
    <section id="executive-board" className="border-t border-dossier-grid bg-[#eef0f3]">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-dossier-grid">
        
        {/* Header Column */}
        <div className="lg:col-span-3 p-5 sm:p-10 lg:p-16 bg-white">
          <Reveal>
            <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-4 sm:mb-6">
              FILE REF: PERSONNEL
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-dossier-ink mb-4 sm:mb-6">
              Executive <br/> Board.
            </h2>
            <p className="font-inter text-xs text-dossier-ink/70 leading-relaxed">
              Meet the experienced Secretariat and Committee Directors steering the debate at KPSMUN 2026.
            </p>
          </Reveal>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-9 bg-white">
          
          {/* Secretariat */}
          <div className="p-5 sm:p-10 border-b border-dossier-grid bg-dossier-base/50">
            <h3 className="font-mono text-[10px] text-dossier-ink/50 tracking-widest uppercase mb-1 sm:mb-2">CLEARANCE LEVEL 1</h3>
            <h4 className="font-serif text-xl sm:text-2xl text-dossier-ink">Secretariat</h4>
          </div>

          {/* Secretariat Cards — horizontal scroll on mobile */}
          <div className="overflow-x-auto scrollbar-hide scroll-snap-x border-b border-dossier-grid">
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 min-w-max sm:min-w-0 sm:divide-x divide-dossier-grid">
              {secretariat.map((member, i) => (
                <Reveal key={member.id} delay={i * 0.08}>
                  <div className="group hover:bg-dossier-base/30 transition-colors flex flex-col w-[85vw] sm:w-auto snap-start sm:border-r sm:last:border-r-0 border-dossier-grid">
                    <div className="relative w-full aspect-square border-b border-dossier-grid p-3 sm:p-4 pb-0 bg-dossier-base/20">
                      {member.photo_url ? (
                        <Image src={member.photo_url} alt={`${member.name} - ${member.role}`} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border-x border-t border-dossier-grid mx-3 sm:mx-4 mt-3 sm:mt-4" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-dossier-ink/20 text-2xl sm:text-4xl border-x border-t border-dossier-grid mx-3 sm:mx-4 mt-3 sm:mt-4 bg-gradient-to-br from-dossier-base to-dossier-grid/30">[REDACTED]</div>
                      )}
                      {/* Photo corners */}
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 w-2 h-2 border-t border-l border-dossier-ink/40"></div>
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-2 h-2 border-t border-r border-dossier-ink/40"></div>
                    </div>
                    <div className="p-4 sm:p-6 flex-1 flex flex-col">
                      <div className="font-mono text-[9px] text-dossier-cobalt uppercase tracking-widest mb-1">{member.role}</div>
                      <h4 className="font-serif text-xl sm:text-2xl text-dossier-ink uppercase mb-2 sm:mb-3">{member.name}</h4>
                      {member.bio && <p className="font-inter text-[11px] text-dossier-ink/70 line-clamp-3 leading-relaxed border-l border-dossier-grid pl-3">{member.bio}</p>}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Committee Directors */}
          <div className="p-5 sm:p-10 border-b border-dossier-grid bg-dossier-base/50">
            <h3 className="font-mono text-[10px] text-dossier-ink/50 tracking-widest uppercase mb-1 sm:mb-2">CLEARANCE LEVEL 2</h3>
            <h4 className="font-serif text-xl sm:text-2xl text-dossier-ink">Committee Directors</h4>
          </div>

          {/* Director Cards — horizontal scroll on mobile */}
          <div className="overflow-x-auto scrollbar-hide scroll-snap-x border-b border-dossier-grid">
            <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 min-w-max sm:min-w-0 sm:divide-x divide-dossier-grid">
              {chairs.map((member, i) => (
                <Reveal key={member.id} delay={i * 0.08}>
                  <div className="group hover:bg-dossier-base/30 transition-colors flex flex-col w-[75vw] sm:w-auto snap-start sm:border-r sm:last:border-r-0 border-b sm:border-b-0 border-dossier-grid">
                    <div className="relative w-full aspect-[4/3] border-b border-dossier-grid p-3 sm:p-4 pb-0 bg-dossier-base/20">
                      {member.photo_url ? (
                        <Image src={member.photo_url} alt={`${member.name} - ${member.role}`} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border-x border-t border-dossier-grid mx-3 sm:mx-4 mt-3 sm:mt-4" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-dossier-ink/20 text-2xl sm:text-4xl border-x border-t border-dossier-grid mx-3 sm:mx-4 mt-3 sm:mt-4 bg-gradient-to-br from-dossier-base to-dossier-grid/30">[IMG]</div>
                      )}
                    </div>
                    <div className="p-4 sm:p-6 flex-1 flex flex-col relative">
                      <div className="absolute top-0 right-4 sm:right-6 -translate-y-1/2 bg-white px-2 font-mono text-[9px] text-dossier-ink/40 border border-dossier-grid">
                        {member.committee_code || "DIR"}
                      </div>
                      <div className="font-mono text-[9px] text-dossier-ink/50 uppercase tracking-widest mb-1">{member.role}</div>
                      <h4 className="font-serif text-lg sm:text-xl text-dossier-ink uppercase">{member.name}</h4>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
