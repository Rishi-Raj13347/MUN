import { Reveal } from "../ui/Reveal";
import { scheduleData } from "@/data/schedule";

export function Agenda() {
  return (
    <section id="agenda" className="py-[120px] bg-[var(--paper)]">
      <Reveal className="wrap">
        <div className="max-w-[640px] mb-[64px]">
          <p className="eyebrow mb-4">Schedule</p>
          <h2 className="text-[clamp(2.1rem,4vw,3rem)] font-medium leading-[1.1]">Two days, start to finish.</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[600px]">
            <caption className="text-left text-[0.78rem] text-[var(--ink-soft)] mb-[14px]">
              All timings IST · venue confirmed on registration
            </caption>
            <thead>
              <tr>
                <th scope="col" className="text-left text-[0.72rem] tracking-[0.08em] uppercase text-[var(--navy-800)] p-[14px_20px] border-b-2 border-[var(--gold-500)] font-semibold">Day</th>
                <th scope="col" className="text-left text-[0.72rem] tracking-[0.08em] uppercase text-[var(--navy-800)] p-[14px_20px] border-b-2 border-[var(--gold-500)] font-semibold">Time</th>
                <th scope="col" className="text-left text-[0.72rem] tracking-[0.08em] uppercase text-[var(--navy-800)] p-[14px_20px] border-b-2 border-[var(--gold-500)] font-semibold">Session</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((item, index) => (
                <tr key={index} className="hover:bg-[rgba(201,162,75,0.06)] group">
                  <td className="p-[18px_20px] border-b border-[var(--paper-dim)] text-[0.92rem] text-[var(--navy-800)] font-semibold font-serif">
                    {item.day}
                  </td>
                  <td className="p-[18px_20px] border-b border-[var(--paper-dim)] text-[0.92rem] text-[var(--ink-soft)] group-hover:text-[var(--ink)]">
                    <time dateTime={item.dateTime}>{item.time}</time>
                  </td>
                  <td className="p-[18px_20px] border-b border-[var(--paper-dim)] text-[0.92rem] text-[var(--ink-soft)] group-hover:text-[var(--ink)]">
                    {item.session}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
