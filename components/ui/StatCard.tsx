import { cn } from "@/lib/utils";

interface StatCardProps {
  num: string;
  label: string;
  className?: string;
  variant?: "light" | "dark";
}

export function StatCard({ num, label, className, variant = "light" }: StatCardProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div 
        className={cn(
          "font-serif font-medium leading-none",
          variant === "light" ? "text-[2.1rem] text-[var(--navy-800)]" : "text-[2.6rem] text-[var(--gold-400)]"
        )}
      >
        {num}
      </div>
      <div 
        className={cn(
          "mt-2",
          variant === "light" 
            ? "text-[0.72rem] tracking-[0.06em] uppercase text-[var(--ink-soft)]" 
            : "text-[0.8rem] tracking-[0.03em] text-[var(--paper-dim)]"
        )}
      >
        {label}
      </div>
    </div>
  );
}
