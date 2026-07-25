import { Reveal } from "../ui/Reveal";
import { CommitteeCard } from "../ui/CommitteeCard";
import { committeesData } from "@/data/committees";

export function Committees() {
  return (
    <section id="committees" className="py-[120px] bg-[var(--paper)]">
      <Reveal className="wrap">
        <div className="max-w-[640px] mb-[64px]">
          <p className="eyebrow mb-4">Committees</p>
          <h2 className="text-[clamp(2.1rem,4vw,3rem)] font-medium leading-[1.1]">Six committees, six kinds of debate.</h2>
          <p className="mt-[18px] text-[var(--ink-soft)] text-[1rem] max-w-[520px]">
            From crisis diplomacy to domestic legislation — pick the room where your argument belongs.
          </p>
        </div>
        
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--paper-dim)] border border-[var(--paper-dim)]">
          {committeesData.map((committee) => (
            <li key={committee.code}>
              <CommitteeCard committee={committee} className="h-full" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
