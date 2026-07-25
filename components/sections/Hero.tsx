import { Button } from "../ui/Button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen bg-[radial-gradient(ellipse_900px_500px_at_78%_15%,rgba(201,162,75,0.14),transparent_60%),linear-gradient(160deg,var(--navy-950)_0%,var(--navy-900)_45%,var(--navy-700)_100%)] text-[var(--paper)] flex items-center overflow-hidden pt-[100px]" aria-label="Introduction">
      <div className="absolute inset-0 opacity-[0.35] bg-[repeating-linear-gradient(90deg,rgba(201,162,75,0.08)_0_1px,transparent_1px_90px),repeating-linear-gradient(0deg,rgba(201,162,75,0.06)_0_1px,transparent_1px_90px)]" />
      
      <svg className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[640px] h-[640px] opacity-50 max-md:opacity-20 max-md:w-[420px] max-md:h-[420px]" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="95" stroke="#c9a24b" strokeWidth="0.5" />
        <ellipse cx="100" cy="100" rx="95" ry="38" stroke="#c9a24b" strokeWidth="0.4" />
        <ellipse cx="100" cy="100" rx="95" ry="65" stroke="#c9a24b" strokeWidth="0.4" />
        <line x1="5" y1="100" x2="195" y2="100" stroke="#c9a24b" strokeWidth="0.4" />
        <line x1="100" y1="5" x2="100" y2="195" stroke="#c9a24b" strokeWidth="0.4" />
      </svg>
      
      <div className="wrap relative z-10 py-[60px]">
        <p className="eyebrow mb-[22px] flex items-center gap-[14px] before:content-[''] before:w-[34px] before:h-px before:bg-[var(--gold-500)]">
          Krishna Public School · Raipur
        </p>
        <h1 className="text-[clamp(3.2rem,8vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.01em] max-w-[820px]">
          Model United<br />Nations
          <em className="not-italic font-light text-[var(--gold-300)] block">Fourth Edition — 2026</em>
        </h1>
        <p className="max-w-[480px] mt-[28px] text-[1.05rem] text-[var(--paper-dim)] font-light">
          A two-day conference where delegates debate, negotiate, and draft resolutions on the issues shaping the world — chaired by a trained Executive Board.
        </p>
        
        <div className="flex flex-wrap gap-[14px] mt-[38px]">
          <span className="border border-[rgba(244,239,228,0.22)] px-[18px] py-[10px] text-[0.78rem] tracking-[0.04em] text-[var(--paper-dim)] flex items-center gap-2">
            📅 <b className="text-[var(--paper)] font-medium">12–13 September 2026</b>
          </span>
          <span className="border border-[rgba(244,239,228,0.22)] px-[18px] py-[10px] text-[0.78rem] tracking-[0.04em] text-[var(--paper-dim)] flex items-center gap-2">
            📍 <b className="text-[var(--paper)] font-medium">KPS Main Auditorium, Raipur</b>
          </span>
          <span className="border border-[rgba(244,239,228,0.22)] px-[18px] py-[10px] text-[0.78rem] tracking-[0.04em] text-[var(--paper-dim)] flex items-center gap-2">
            👥 <b className="text-[var(--paper)] font-medium">300+ Delegates</b>
          </span>
        </div>
        
        <div className="flex gap-4 mt-[42px] flex-wrap">
          <Button asChild>
            <Link href="#register">Register Now</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="#committees">View Committees</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
