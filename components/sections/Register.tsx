import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { feesData } from "@/data/misc";

export function Register() {
  return (
    <section id="register" className="relative overflow-hidden bg-[linear-gradient(120deg,var(--navy-900),var(--navy-700))] text-[var(--paper)] py-[120px]">
      <div className="absolute inset-0 border border-[rgba(201,162,75,0.15)] m-6 pointer-events-none" />
      
      <Reveal className="wrap grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-[60px] items-center relative z-10">
        <div>
          <p className="eyebrow mb-4 !text-[var(--gold-400)]">Registration</p>
          <h2 className="text-[clamp(2rem,4vw,2.8rem)] font-medium leading-[1.15]">Secure your seat on the floor.</h2>
          <p className="mt-[18px] text-[var(--paper-dim)] max-w-[440px]">
            Individual delegate spots and school delegations are both open. Places are allotted committee-first-come, so early registration gets preference on committee choice.
          </p>
          <Button className="mt-[32px]">Register via Google Form</Button>
        </div>
        
        <div className="border border-[rgba(244,239,228,0.18)]">
          {feesData.map((fee, index) => (
            <div 
              key={index} 
              className="flex justify-between p-[20px_26px] border-b border-[rgba(244,239,228,0.14)] text-[0.9rem] last:border-b-0"
            >
              <span>{fee.type}</span>
              <span className="font-serif text-[var(--gold-400)] text-[1.1rem]">{fee.price}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
