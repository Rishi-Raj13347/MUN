"use client";

import { useState, useRef } from "react";
import { ropTerms } from "@/data/rop-terms";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";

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

export function RulesOfProcedure() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="rop" className="border-t border-dossier-grid bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-dossier-grid">
        
        {/* Header Column */}
        <div className="lg:col-span-4 p-5 sm:p-10 lg:p-16">
          <Reveal>
            <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-4 sm:mb-6">
              FILE REF: R.O.P.
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-dossier-ink mb-4 sm:mb-6">
              Rules of <br/> Procedure.
            </h2>
            <p className="font-inter text-sm text-dossier-ink/70 leading-relaxed">
              Standard operating procedures governing committee sessions. Mastery of these protocols is essential for effective diplomacy.
            </p>
          </Reveal>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-8 p-5 sm:p-10 lg:p-16">
          <dl className="space-y-0">
            {ropTerms.map((term, i) => {
              const isOpen = openIndex === i;
              return (
                <Reveal key={term.term} delay={i * 0.05}>
                  <div className="border-b border-dossier-grid last:border-0">
                    {/* Clickable header — always visible */}
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group touch-target"
                      aria-expanded={isOpen}
                    >
                      <dt className="font-serif text-lg sm:text-2xl text-dossier-ink group-hover:text-dossier-cobalt transition-colors">
                        {term.term}
                      </dt>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-dossier-ink/40 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Collapsible content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.dd
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 sm:pb-8 flex flex-col gap-4 font-inter">
                            <p className="text-dossier-ink/80 text-sm leading-relaxed border-l-2 border-dossier-cobalt pl-4">{term.explanation}</p>
                            
                            <div className="flex flex-col gap-2 bg-dossier-base/50 p-3 sm:p-4 border border-dossier-grid">
                              <span className="font-mono text-[9px] uppercase tracking-widest text-dossier-cobalt">USAGE:</span>
                              <p className="font-mono text-xs text-dossier-ink/70 leading-relaxed">&quot;{term.usage}&quot;</p>
                            </div>
                          </div>
                        </motion.dd>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </dl>
        </div>

      </div>
    </section>
  );
}
