import { faqData } from "@/data/misc";
import { HelpCircle } from "lucide-react";

export function FAQ() {
  return (
    <section id="faq" className="px-6 sm:px-10 lg:px-16 py-20 border-t border-[#D4AF37]/20 bg-[#040814] relative">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-3">
          <HelpCircle className="w-5 h-5 text-[#D4AF37]" />
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37]">
            Clarity & Guidance
          </span>
        </div>
        <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient mb-4 text-center uppercase tracking-wide">
          Frequently Asked Questions
        </h2>
        <p className="font-inter text-[#94A3B8] text-sm sm:text-base text-center mb-14 max-w-xl mx-auto">
          Essential details regarding delegate applications, simulation formats, and conclave logistics.
        </p>
        
        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <details 
              key={i} 
              className="group border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 bg-[#071022] [&_summary::-webkit-details-marker]:hidden transition-all duration-300 shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between p-6 text-[#FFFDF5] group-hover:text-[#F6E5A6] font-podium tracking-wide text-base sm:text-lg uppercase">
                <span>{faq.question}</span>
                <span className="ml-4 transition-transform duration-300 group-open:rotate-180 text-[#D4AF37]">
                  <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-[#CBD5E1] font-inter text-sm leading-relaxed border-t border-[#D4AF37]/10 pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
