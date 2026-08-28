import Image from "next/image";
import { cookies } from "next/headers";
import { PasscodeForm } from "./PasscodeForm";
import { ArrowLeft, Download, FileText } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { verifyGuidesSessionToken } from "@/lib/session";

export default async function GuidesPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("bdc_guides_session");
  const isAuthorized = await verifyGuidesSessionToken(sessionCookie?.value);

  // 1. Soft Gate
  if (!isAuthorized) {
    return <PasscodeForm />;
  }

  // 2. Mock Data for Chambers & Background Guides
  const guidesWithUrls = [
    {
      id: "g1",
      title: "National Policy Assembly: Governance & Electoral Reform Guide",
      file_path: "npa-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "NPA", name: "National Policy Assembly" },
      downloadUrl: "#"
    },
    {
      id: "g2",
      title: "Global Security Council: Geopolitical Deterrence Brief",
      file_path: "gsc-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "GSC", name: "Global Security Council" },
      downloadUrl: "#"
    },
    {
      id: "g3",
      title: "Strategic War Room: Crisis Escalation Manual",
      file_path: "swr-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "SWR", name: "Strategic War Room" },
      downloadUrl: "#"
    },
    {
      id: "g4",
      title: "UNGA DISEC: AI & Autonomous Weapons Brief",
      file_path: "unga-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "UNGA", name: "General Assembly (DISEC)" },
      downloadUrl: "#"
    },
    {
      id: "g5",
      title: "AIPPM: Uniform Civil Code & Legislative Dossier",
      file_path: "aippm-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "AIPPM", name: "All India Political Parties Meet" },
      downloadUrl: "#"
    },
    {
      id: "g6",
      title: "International Press Corps: Journalist Handbook & Dispatches",
      file_path: "ipc-guide.pdf",
      uploaded_at: new Date().toISOString(),
      committee: { code: "IPC", name: "International Press Corps" },
      downloadUrl: "#"
    }
  ];

  // Group by committee
  const groupedGuides = guidesWithUrls.reduce((acc, guide) => {
    const comm: any = guide.committee;
    const commCode = comm?.code || comm?.[0]?.code || "UNKNOWN";
    if (!acc[commCode]) acc[commCode] = [];
    acc[commCode].push(guide);
    return acc;
  }, {} as Record<string, typeof guidesWithUrls>);

  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12 border-b border-[#D4AF37]/20 pb-4">
          <Link href="/" className="inline-flex items-center gap-2 text-[#94A3B8] hover:text-[#D4AF37] transition-colors font-inter text-xs uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" /> Back to Conclave Home
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_10px_rgba(212,175,55,0.3)]">
              <Image
                src="/media/logo.png"
                alt="Bharat Diplomacy Conclave Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-podium text-gold-gradient text-sm tracking-wider uppercase font-semibold">
              BHARAT DIPLOMACY CONCLAVE
            </span>
          </div>
        </div>
        
        <h1 className="font-podium text-3xl sm:text-5xl text-gold-gradient mb-4 uppercase tracking-wide">
          Background Guides & Research Portals
        </h1>
        <p className="font-inter text-[#94A3B8] text-sm sm:text-base mb-14 max-w-2xl leading-relaxed">
          Welcome to the delegate intelligence portal. Download your chamber&apos;s background dossiers, crisis precedents, and study briefs to commence policy preparations.
        </p>

        {Object.keys(groupedGuides).length === 0 ? (
          <div className="border border-[#D4AF37]/20 p-12 text-center bg-[#071022]">
            <p className="text-[#94A3B8] font-inter text-lg">No guides have been released yet.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedGuides).map(([commCode, items]) => (
              <div key={commCode} className="p-6 sm:p-8 bg-[#071022] border border-[#D4AF37]/25 shadow-xl">
                <h2 className="font-podium text-xl text-[#F6E5A6] mb-6 uppercase border-b border-[#D4AF37]/20 pb-3 tracking-widest flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#D4AF37]" />
                  {commCode}: {((items[0].committee as any)?.name || (items[0].committee as any)?.[0]?.name || "")}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {items.map(guide => (
                    <div key={guide.id} className="border border-[#D4AF37]/20 bg-[#040814] p-6 group hover:border-[#D4AF37]/60 transition-all flex flex-col justify-between h-full shadow-md">
                      <div>
                        <h3 className="font-podium text-base text-[#FFFDF5] mb-2 uppercase leading-snug group-hover:text-[#F6E5A6] transition-colors">{guide.title}</h3>
                        <div className="text-[#94A3B8] font-inter text-xs mb-6">
                          Updated: {new Date(guide.uploaded_at).toLocaleDateString()} • Verified Brief
                        </div>
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-[#D4AF37]/15">
                        <a 
                          href={guide.downloadUrl}
                          className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#FFFDF5] font-inter text-xs tracking-widest uppercase font-semibold transition-colors"
                        >
                          <Download className="w-4 h-4" /> Download Chamber PDF
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
