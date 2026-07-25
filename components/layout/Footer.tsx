import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-950)] text-[var(--paper-dim)] pt-[70px] pb-[30px]">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12 pb-12 border-b border-[rgba(244,239,228,0.1)]">
          <div>
            <div className="flex gap-3 text-[var(--paper)]">
              <svg className="w-9 h-9 shrink-0" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" stroke="#c9a24b" strokeWidth="1.2" />
                <text x="24" y="29" textAnchor="middle" className="font-serif text-[13px]" fill="#c9a24b">
                  KPS
                </text>
              </svg>
              <div className="leading-[1.15]">
                <div className="text-[0.95rem] font-semibold tracking-[0.02em]">Krishna Public School</div>
                <div className="text-[0.65rem] tracking-[0.18em] text-[var(--gold-400)] uppercase">Raipur · MUN 2026</div>
              </div>
            </div>
            <p className="mt-4 text-[0.85rem] max-w-[280px] text-[var(--paper-dim)]">
              An annual conference in diplomacy, debate, and policy — organized by the students of Krishna Public School, Raipur.
            </p>
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-[0.72rem] tracking-[0.1em] uppercase text-[var(--gold-400)] mb-4">Conference</h4>
            {["About", "Committees", "Agenda", "FAQ"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-[0.88rem] py-1.5 text-[var(--paper-dim)] hover:text-[var(--paper)] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
          
          <div className="flex flex-col">
            <h4 className="text-[0.72rem] tracking-[0.1em] uppercase text-[var(--gold-400)] mb-4">Contact</h4>
            <a href="mailto:mun@kpsraipur.edu.in" className="block text-[0.88rem] py-1.5 text-[var(--paper-dim)] hover:text-[var(--paper)] transition-colors">
              mun@kpsraipur.edu.in
            </a>
            <a href="#" className="block text-[0.88rem] py-1.5 text-[var(--paper-dim)] hover:text-[var(--paper)] transition-colors">
              Instagram
            </a>
            <a href="#" className="block text-[0.88rem] py-1.5 text-[var(--paper-dim)] hover:text-[var(--paper)] transition-colors">
              School Website
            </a>
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-6 text-[0.75rem] text-[rgba(244,239,228,0.4)] flex-wrap gap-2.5">
          <span>© 2026 Krishna Public School, Raipur. All rights reserved.</span>
          <span>Design example — content is placeholder</span>
        </div>
      </div>
    </footer>
  );
}
