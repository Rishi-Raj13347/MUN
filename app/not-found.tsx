import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, 
  Landmark, 
  Layers, 
  IdCard, 
  BookOpenCheck, 
  Compass, 
  Search,
  Shield,
  Sparkles,
  ArrowUpRight
} from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-8 sm:py-12 relative overflow-hidden selection:bg-[#D4AF37]/30 selection:text-[#FFFDF5]">
      
      {/* Background Ambient Glows & Watermark */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0E1E3F]/40 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(12rem,32vw,28rem)] text-[#D4AF37]/[0.03] uppercase select-none pointer-events-none tracking-tighter leading-none -z-10">
        404
      </div>

      {/* Top Header */}
      <header className="relative z-10 flex justify-between items-center max-w-6xl w-full mx-auto border-b border-[#D4AF37]/20 pb-4">
        <Link 
          href="/" 
          className="flex items-center gap-3 group"
        >
          <div className="relative w-8 h-8 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_12px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-transform">
            <Image
              src="/media/logo.png"
              alt="Bharat Diplomacy Conclave Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-podium text-gold-gradient text-sm sm:text-base tracking-wider uppercase font-bold select-none">
            BHARAT DIPLOMACY CONCLAVE
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 font-inter text-xs text-[#94A3B8] hover:text-[#D4AF37] uppercase tracking-widest transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
          Conclave Home
        </Link>
      </header>

      {/* Main 404 Hero Section */}
      <main className="relative z-10 max-w-3xl mx-auto text-center my-auto py-12 flex flex-col items-center">
        
        {/* Emblem Medallion */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#D4AF37] p-1 bg-[#040814]/90 shadow-[0_0_30px_rgba(212,175,55,0.35)] backdrop-blur-md overflow-hidden mb-6">
          <Image
            src="/media/logo.png"
            alt="Official Conclave Seal"
            fill
            className="object-cover rounded-full"
            priority
          />
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-[#071022] border border-[#D4AF37]/30 text-xs font-inter uppercase tracking-[0.25em] text-[#D4AF37] mb-4">
          <Compass className="w-3.5 h-3.5" /> Error 404: Unresolved Diplomatic Route
        </div>

        <h1 className="font-podium text-4xl sm:text-6xl text-gold-gradient uppercase tracking-tight mb-3">
          Chamber Not Found
        </h1>

        <p className="font-inter text-sm sm:text-base text-[#94A3B8] mb-10 max-w-lg mx-auto leading-relaxed">
          The committee chamber, policy document, or route you requested does not exist in the official Conclave registry.
        </p>

        {/* Navigation Quadrant */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10 text-left">
          
          <Link
            href="/"
            className="p-5 border border-[#D4AF37]/25 bg-[#071022]/90 hover:border-[#D4AF37] hover:bg-[#0A162F] transition-all group shadow-lg"
          >
            <div className="flex justify-between items-start mb-3">
              <Landmark className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <div className="font-podium text-sm uppercase text-[#FFFDF5] tracking-wide mb-1">Grand Plenary</div>
            <div className="font-inter text-xs text-[#94A3B8]">Conclave main briefing and agendas</div>
          </Link>

          <Link
            href="/matrix"
            className="p-5 border border-[#D4AF37]/25 bg-[#071022]/90 hover:border-[#D4AF37] hover:bg-[#0A162F] transition-all group shadow-lg"
          >
            <div className="flex justify-between items-start mb-3">
              <Layers className="w-5 h-5 text-[#EABF43] group-hover:scale-110 transition-transform" />
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <div className="font-podium text-sm uppercase text-[#FFFDF5] tracking-wide mb-1">Portfolio Matrix</div>
            <div className="font-inter text-xs text-[#94A3B8]">View 150+ live country allocations</div>
          </Link>

          <Link
            href="/register"
            className="p-5 border border-[#D4AF37]/25 bg-[#071022]/90 hover:border-[#D4AF37] hover:bg-[#0A162F] transition-all group shadow-lg"
          >
            <div className="flex justify-between items-start mb-3">
              <IdCard className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
            </div>
            <div className="font-podium text-sm uppercase text-[#FFFDF5] tracking-wide mb-1">Registration</div>
            <div className="font-inter text-xs text-[#94A3B8]">Apply for individual or school seats</div>
          </Link>

        </div>

        {/* Primary CTA Button */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all shadow-[0_0_25px_rgba(212,175,55,0.35)] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Grand Plenary
          </Link>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center font-inter text-[11px] uppercase tracking-widest text-[#94A3B8] max-w-6xl w-full mx-auto border-t border-[#D4AF37]/15 pt-6">
        Bharat Diplomacy Conclave 2026 • Official Diplomatic Registry
      </footer>

    </div>
  );
}
