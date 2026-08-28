import Link from "next/link";
import { ArrowLeft, Compass, Globe, FileSpreadsheet, UserPlus, Shield } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-10 relative overflow-hidden bg-conclave-radial">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(10rem,30vw,25rem)] text-[#D4AF37]/[0.03] uppercase select-none pointer-events-none tracking-tighter">
        404
      </div>

      {/* Top Bar */}
      <header className="relative z-10 flex justify-between items-center max-w-7xl w-full mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-2 font-podium text-xl uppercase tracking-wider text-gold-gradient hover:opacity-80 transition-opacity"
        >
          <Shield className="w-5 h-5 text-[#D4AF37]" />
          BHARAT DIPLOMACY CONCLAVE
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-2xl mx-auto text-center my-auto py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#071022] border border-[#D4AF37]/30 text-[11px] font-inter uppercase tracking-widest text-[#D4AF37] mb-6">
          <Compass className="w-3.5 h-3.5" /> Error 404 • Unresolved Chamber Agenda
        </div>

        <h1 className="font-podium text-4xl sm:text-6xl uppercase tracking-tight mb-4 text-gold-gradient">
          Chamber Not Found
        </h1>

        <p className="font-inter text-sm sm:text-base text-[#94A3B8] mb-10 max-w-lg mx-auto leading-relaxed">
          The diplomatic document, committee chamber, or portal route you requested is not recognized in the Conclave registry.
        </p>

        {/* Quick Route Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
          <Link
            href="/"
            className="p-4 border border-[#D4AF37]/25 bg-[#071022] hover:border-[#D4AF37] transition-all group"
          >
            <Globe className="w-5 h-5 text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-podium text-sm uppercase text-[#FFFDF5]">Grand Plenary</div>
            <div className="font-inter text-[11px] text-[#94A3B8]">Conclave Main Page</div>
          </Link>

          <Link
            href="/matrix"
            className="p-4 border border-[#D4AF37]/25 bg-[#071022] hover:border-[#D4AF37] transition-all group"
          >
            <FileSpreadsheet className="w-5 h-5 text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-podium text-sm uppercase text-[#FFFDF5]">Portfolio Matrix</div>
            <div className="font-inter text-[11px] text-[#94A3B8]">Browse Live Portfolios</div>
          </Link>

          <Link
            href="/register"
            className="p-4 border border-[#D4AF37]/25 bg-[#071022] hover:border-[#D4AF37] transition-all group"
          >
            <UserPlus className="w-5 h-5 text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform" />
            <div className="font-podium text-sm uppercase text-[#FFFDF5]">Registration</div>
            <div className="font-inter text-[11px] text-[#94A3B8]">Apply for Delegation</div>
          </Link>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Grand Plenary
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center font-inter text-[10px] uppercase tracking-widest text-[#94A3B8] max-w-7xl w-full mx-auto">
        Bharat Diplomacy Conclave 2026 • All Rights Reserved
      </footer>
    </div>
  );
}
