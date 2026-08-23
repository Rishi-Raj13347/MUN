import { ebMembers } from "@/data/eb-members";
import { ExpandableText } from "@/components/ui/expandable-text";
import Image from "next/image";

export function EBProfiles() {
  const secretariat = ebMembers.filter((m) => m.committee_id === null && !m.committee_code);
  const chairs = ebMembers.filter((m) => m.committee_id !== null || m.committee_code);

  return (
    <section id="executive-board" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-slate-200 dark:border-white/10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-podium text-4xl sm:text-6xl text-slate-900 dark:text-white mb-4 uppercase">EXECUTIVE BOARD</h2>
        <p className="font-inter text-slate-500 dark:text-white/60 max-w-[65ch] mb-16">Meet the experienced Secretariat and Committee Directors steering the debate at MUN 2026.</p>
        
        {/* Secretariat */}
        <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 border-b border-slate-200 dark:border-white/10 pb-4 tracking-widest uppercase">Secretariat</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {secretariat.map((member) => (
            <div key={member.id} className="group border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 overflow-hidden flex flex-col transition-colors">
              <div className="relative w-full aspect-square bg-slate-100 dark:bg-white/10">
                {member.photo_url ? (
                  <Image
                    src={member.photo_url}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-podium text-slate-200 dark:text-white/20 text-4xl">?</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="font-podium text-2xl text-slate-900 dark:text-white uppercase mb-1">{member.name}</h4>
                <div className="text-[10px] tracking-widest uppercase text-slate-500 dark:text-white/60 mb-4">{member.role}</div>
                {member.bio && <ExpandableText text={member.bio} className="text-slate-600 dark:text-white/70" limit={100} />}
              </div>
            </div>
          ))}
        </div>

        {/* Committee Directors */}
        <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 border-b border-slate-200 dark:border-white/10 pb-4 tracking-widest uppercase">Committee Directors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chairs.map((member) => (
            <div key={member.id} className="group border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 overflow-hidden flex flex-col transition-colors">
              <div className="relative w-full aspect-square bg-slate-100 dark:bg-white/10">
                {member.photo_url ? (
                  <Image
                    src={member.photo_url}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-podium text-slate-200 dark:text-white/20 text-4xl">?</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-[10px] tracking-widest uppercase text-slate-500 dark:text-white/60 mb-2">{member.committee_code || "Director"}</div>
                <h4 className="font-podium text-2xl text-slate-900 dark:text-white uppercase mb-1">{member.name}</h4>
                <div className="text-[10px] tracking-widest uppercase text-slate-500 dark:text-white/60 mb-4">{member.role}</div>
                {member.bio && <ExpandableText text={member.bio} className="text-slate-600 dark:text-white/70" limit={100} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
