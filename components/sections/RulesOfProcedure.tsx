import { ropTerms } from "@/data/rop-terms";

export function RulesOfProcedure() {
  return (
    <section id="rop" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-12 text-center uppercase">RULES OF PROCEDURE</h2>
        <dl className="space-y-8">
          {ropTerms.map((term, i) => (
            <div key={term.term} className="group flex gap-6 sm:gap-10 border-b border-slate-200 dark:border-white/10 pb-8 last:border-0 hover:border-slate-300 dark:hover:border-white/30 transition-colors">
              <dt className="w-1/3 shrink-0 font-podium text-lg sm:text-2xl text-slate-900 dark:text-white uppercase leading-tight pt-1 group-hover:text-slate-700 dark:group-hover:text-white/80 transition-colors">
                {term.term}
              </dt>
              <dd className="w-2/3 flex flex-col gap-3 font-inter">
                <p className="text-slate-600 dark:text-white/70 text-sm leading-relaxed">{term.explanation}</p>
                <div className="flex gap-2 items-start mt-2">
                  <span className="text-[9px] uppercase tracking-widest text-slate-500 dark:text-white/60 border border-slate-200 dark:border-white/10 px-2 py-1 shrink-0 mt-0.5">USAGE</span>
                  <p className="text-slate-500 dark:text-white/60 text-xs italic leading-relaxed">{term.usage}</p>
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
