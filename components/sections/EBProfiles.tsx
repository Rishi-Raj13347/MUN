import { ebMembers } from "@/data/eb-members";
import Image from "next/image";

export function EBProfiles() {
  const secretariat = ebMembers.filter((m) => m.committee_id === null && !m.committee_code);
  const chairs = ebMembers.filter((m) => m.committee_id !== null || m.committee_code);

  return (
    <section id="executive-board" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-black/10 dark:border-white/10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">EXECUTIVE BOARD</h2>
        <p className="font-inter text-black/60 dark:text-white/60 max-w-2xl mb-16">Meet the experienced Secretariat and Committee Directors steering the debate at KPSMUN 2026.</p>
        
        {/* Secretariat */}
        <h3 className="font-podium text-2xl text-black dark:text-white mb-8 border-b border-black/10 dark:border-white/10 pb-4 tracking-widest uppercase">Secretariat</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {secretariat.map((member) => (
            <div key={member.id} className="group border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 overflow-hidden flex flex-col hover:border-black/40 dark:hover:border-white/40 transition-colors">
              <div className="relative w-full aspect-square bg-black/10 dark:bg-white/10">
                {member.photo_url ? (
                  <Image src={member.photo_url} alt={`${member.name} - ${member.role}`} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-podium text-black/20 dark:text-white/20 text-4xl">?</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-podium text-2xl text-black dark:text-white uppercase mb-1">{member.name}</h4>
                <div className="text-[10px] tracking-widest uppercase text-black/50 dark:text-white/50 mb-4">{member.role}</div>
                {member.bio && <p className="font-inter text-sm text-black/70 dark:text-white/70 line-clamp-3">{member.bio}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Committee Directors */}
        <h3 className="font-podium text-2xl text-black dark:text-white mb-8 border-b border-black/10 dark:border-white/10 pb-4 tracking-widest uppercase">Committee Directors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chairs.map((member) => (
            <div key={member.id} className="group border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 overflow-hidden flex flex-col hover:border-black/40 dark:hover:border-white/40 transition-colors">
              <div className="relative w-full aspect-square bg-black/10 dark:bg-white/10">
                {member.photo_url ? (
                  <Image src={member.photo_url} alt={`${member.name} - ${member.role}`} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-podium text-black/20 dark:text-white/20 text-4xl">?</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-[10px] tracking-widest uppercase text-black/40 dark:text-white/40 mb-2">{member.committee_code || "Director"}</div>
                <h4 className="font-podium text-2xl text-black dark:text-white uppercase mb-1">{member.name}</h4>
                <div className="text-[10px] tracking-widest uppercase text-black/50 dark:text-white/50 mb-4">{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
