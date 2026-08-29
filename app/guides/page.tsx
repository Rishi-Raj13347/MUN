import Image from "next/image";
import { cookies } from "next/headers";
import { PasscodeForm } from "./PasscodeForm";
import { ArrowLeft, ExternalLink, FileText, Sparkles, BookOpen } from "lucide-react";
import Link from "next/link";
import { verifyGuidesSessionToken } from "@/lib/session";
import { committees } from "@/data/matrix-seed";

export default async function GuidesPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("bdc_guides_session");
  const isAuthorized = await verifyGuidesSessionToken(sessionCookie?.value);

  // 1. Soft Gate
  if (!isAuthorized) {
    return <PasscodeForm />;
  }

  // 2. Chamber Background Guides with Direct Resource Dossier Links
  const chamberGuides = committees.map((comm) => ({
    id: comm.id,
    code: comm.code,
    name: comm.name,
    agenda: comm.agenda,
    level: comm.level,
    guideUrl: comm.guideUrl || "https://docs.google.com/document/d/1bdc2026_conclave_handbook/edit",
  }));

  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 border-b border-[#D4AF37]/20 pb-4">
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
        
        {/* Title Section */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022] mb-3">
            <BookOpen className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              Delegate Intelligence & Research Dossiers
            </span>
          </div>
          <h1 className="font-podium text-3xl sm:text-5xl text-gold-gradient mb-4 uppercase tracking-wide">
            Background Guides & Chamber Portals
          </h1>
          <p className="font-inter text-[#94A3B8] text-sm sm:text-base max-w-2xl leading-relaxed">
            Access official committee study briefs, crisis escalation guidelines, and research dossiers authored by the Executive Board to begin policy preparations.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chamberGuides.map((guide) => (
            <div 
              key={guide.id} 
              className="border border-[#D4AF37]/30 bg-[#071022] p-6 sm:p-8 flex flex-col justify-between shadow-xl hover:border-[#D4AF37] transition-all group"
            >
              <div>
                <div className="flex justify-between items-start mb-4 border-b border-[#D4AF37]/15 pb-3">
                  <span className="font-podium text-xl text-gold-gradient font-bold">{guide.code}</span>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/30 bg-[#040814] px-2 py-0.5 font-semibold">
                    {guide.level}
                  </span>
                </div>
                
                <h3 className="font-podium text-lg text-[#FFFDF5] uppercase mb-2 group-hover:text-[#F6E5A6] transition-colors leading-snug">
                  {guide.name}
                </h3>
                
                <p className="font-inter text-xs text-[#94A3B8] leading-relaxed mb-6">
                  {guide.agenda}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <span className="font-inter text-[11px] text-[#94A3B8]/80 uppercase tracking-wider">
                  Verified Chamber Brief
                </span>
                
                <a
                  href={guide.guideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-5 py-2.5 font-inter text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all rounded-sm shadow-md text-center"
                >
                  Open Study Guide <ExternalLink className="w-3.5 h-3.5 text-[#040814]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Support Note */}
        <div className="mt-14 p-6 bg-[#071022] border border-[#D4AF37]/25 text-center">
          <p className="font-inter text-xs text-[#94A3B8]">
            Need additional research materials or committee queries? Contact the Secretariat at <a href="mailto:secretariat@bharatconclave.org" className="text-[#D4AF37] hover:underline">secretariat@bharatconclave.org</a>.
          </p>
        </div>

      </div>
    </div>
  );
}
