import { faqData } from "@/data/misc";

export function FAQ() {
  return (
    <section id="faq" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-black/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-4 uppercase">FAQS</h2>
        <p className="font-inter text-slate-500 dark:text-white/60 mb-12">Frequently asked questions about the conference.</p>
        
        <div className="space-y-4">
          {faqData.map((faq, i) => (
            <details key={i} className="group border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between p-6 text-slate-900 dark:text-white font-podium tracking-widest uppercase">
                {faq.question}
                <span className="ml-4 transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 dark:text-white/70 font-inter text-sm leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
