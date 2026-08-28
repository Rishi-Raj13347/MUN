import { ropTerms } from "@/data/rop-terms";
import { BookOpen, Scale } from "lucide-react";

export function RulesOfProcedure() {
  return (
    <section id="rop" className="px-6 sm:px-10 lg:px-16 py-20 border-t border-[#D4AF37]/20 bg-[#060D1E]/60 relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Scale className="w-5 h-5 text-[#D4AF37]" />
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37]">
            Diplomatic Protocol & Parliamentary Order
          </span>
        </div>
        <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient mb-4 text-center uppercase tracking-wide">
          Rules of Procedure
        </h2>
        <p className="font-inter text-[#94A3B8] text-sm sm:text-base text-center max-w-2xl mx-auto mb-16 leading-relaxed">
          Standardized parliamentary motions and procedures governing debate across all Conclave Chambers.
        </p>

        <dl className="space-y-6">
          {ropTerms.map((term, i) => (
            <div 
              key={term.term} 
              className="group p-6 sm:p-8 bg-[#071022] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-lg relative"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-between items-start">
                <dt className="sm:w-1/3 shrink-0 font-podium text-lg sm:text-xl text-[#F6E5A6] uppercase tracking-wider group-hover:text-gold-gradient transition-colors flex items-center gap-2">
                  <span className="text-xs text-[#D4AF37]/60 font-inter">0{i+1}.</span>
                  {term.term}
                </dt>
                <dd className="sm:w-2/3 flex flex-col gap-3 font-inter">
                  <p className="text-[#CBD5E1] text-sm leading-relaxed">{term.explanation}</p>
                  <div className="flex gap-2 items-start mt-2 p-3 bg-[#040814]/70 border-l-2 border-[#D4AF37] rounded-r">
                    <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold shrink-0 mt-0.5">
                      APPLICATION
                    </span>
                    <p className="text-[#94A3B8] text-xs italic leading-relaxed">{term.usage}</p>
                  </div>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
