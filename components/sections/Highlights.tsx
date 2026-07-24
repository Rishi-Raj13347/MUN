import { Reveal } from "../ui/Reveal";
import { StatCard } from "../ui/StatCard";

export function Highlights() {
  return (
    <section className="bg-[var(--navy-950)] text-[var(--paper)] py-[90px]">
      <Reveal>
        <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[rgba(244,239,228,0.12)]">
          <div className="bg-[var(--navy-950)] p-[38px_32px]">
            <StatCard num="300+" label="Delegates Expected" variant="dark" />
          </div>
          <div className="bg-[var(--navy-950)] p-[38px_32px]">
            <StatCard num="6" label="Committees" variant="dark" />
          </div>
          <div className="bg-[var(--navy-950)] p-[38px_32px]">
            <StatCard num="15+" label="Trained Executive Board Members" variant="dark" />
          </div>
          <div className="bg-[var(--navy-950)] p-[38px_32px]">
            <StatCard num="₹500" label="Starting Delegate Fee" variant="dark" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
