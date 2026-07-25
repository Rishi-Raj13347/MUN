import { Reveal } from "../ui/Reveal";
import { StatCard } from "../ui/StatCard";

export function About() {
  return (
    <section id="about" className="py-[120px]">
      <Reveal className="wrap grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-[80px] items-start">
        <div className="font-serif italic font-normal text-[1.7rem] leading-[1.35] text-[var(--navy-800)] border-t-2 md:border-t-0 md:border-l-2 border-[var(--gold-500)] pt-5 md:pt-0 pl-0 md:pl-[28px]">
          “MUN doesn&apos;t just teach you to debate — it teaches you to listen, to negotiate, and to represent a position that isn&apos;t your own.”
        </div>
        
        <div>
          <p className="eyebrow mb-4">About the Conference</p>
          <p className="text-[var(--ink-soft)] mb-[18px]">
            KPSMUN brings together delegates from across Raipur&apos;s schools for two days of committee sessions modelled on real diplomatic proceedings — the UN Security Council, human rights bodies, and India&apos;s own legislative process among them.
          </p>
          <p className="text-[var(--ink-soft)] mb-[18px]">
            Whether you&apos;re stepping into your first committee or returning as a seasoned delegate, KPSMUN is built to sharpen public speaking, policy research, and collaborative negotiation — skills that outlast the conference itself.
          </p>
          
          <div className="grid grid-cols-3 gap-6 mt-9 pt-9 border-t border-[var(--paper-dim)]">
            <StatCard num="6" label="Committees" />
            <StatCard num="2" label="Conference Days" />
            <StatCard num="4th" label="Edition" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
