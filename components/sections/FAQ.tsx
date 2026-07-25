import { Reveal } from "../ui/Reveal";
import { faqData } from "@/data/misc";

export function FAQ() {
  return (
    <section id="faq" className="py-[120px] bg-[var(--paper)]">
      <Reveal className="wrap">
        <div className="max-w-[640px] mb-[64px]">
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="text-[clamp(2.1rem,4vw,3rem)] font-medium leading-[1.1]">Before you register.</h2>
        </div>
        
        <div className="max-w-[760px] border-t border-[var(--paper-dim)]">
          {faqData.map((faq, index) => (
            <details key={index} className="border-b border-[var(--paper-dim)] py-6 group">
              <summary className="cursor-pointer list-none flex justify-between items-center font-serif text-[1.1rem] text-[var(--navy-800)] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="text-[1.3rem] text-[var(--gold-500)] font-sans transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-[14px] text-[var(--ink-soft)] text-[0.92rem] max-w-[600px] leading-[1.6]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
