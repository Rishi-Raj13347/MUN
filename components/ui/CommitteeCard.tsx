import { cn } from "@/lib/utils";
import { Committee } from "@/lib/types";

interface CommitteeCardProps {
  committee: Committee;
  className?: string;
}

export function CommitteeCard({ committee, className }: CommitteeCardProps) {
  return (
    <div 
      className={cn(
        "bg-[var(--paper)] p-[38px_32px] relative transition-colors duration-300 ease-[cubic-bezier(0.16,0.84,0.44,1)] group hover:bg-white",
        className
      )}
    >
      <div className="absolute top-0 left-0 w-0 h-[3px] bg-[var(--gold-500)] transition-all duration-350 ease-[cubic-bezier(0.16,0.84,0.44,1)] group-hover:w-full" />
      <p className="text-[0.7rem] tracking-[0.14em] text-[var(--gold-500)] font-semibold">{committee.code}</p>
      <h3 className="font-serif text-[1.35rem] mt-2.5 text-[var(--navy-800)]">{committee.name}</h3>
      <p className="mt-3 text-[0.88rem] text-[var(--ink-soft)] leading-[1.55]">{committee.agenda}</p>
      <span className="inline-block mt-4 text-[0.68rem] tracking-[0.06em] uppercase px-3 py-1.5 border border-[var(--navy-600)] text-[var(--navy-700)]">
        {committee.level}
      </span>
    </div>
  );
}
