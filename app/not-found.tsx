import Link from "next/link";
import { ArrowLeft, Compass, Globe, FileSpreadsheet, UserPlus } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white flex flex-col justify-between px-6 sm:px-10 lg:px-16 py-10 relative overflow-hidden">
      
      {/* Background Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-podium text-[clamp(12rem,35vw,30rem)] text-slate-900/[0.03] dark:text-white/[0.03] uppercase select-none pointer-events-none tracking-tighter">
        404
      </div>

      {/* Top Bar */}
      <header className="relative z-10 flex justify-between items-center max-w-7xl w-full mx-auto">
        <Link 
          href="/" 
          className="font-podium text-2xl uppercase tracking-wider text-slate-900 dark:text-white hover:opacity-80 transition-opacity"
        >
          KPSMUN 2026
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-2xl mx-auto text-center my-auto py-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-200/60 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-[11px] font-inter uppercase tracking-widest text-slate-700 dark:text-white/80 mb-6">
          <Compass className="w-3.5 h-3.5" /> Error 404 • Unresolved Agenda
        </div>

        <h1 className="font-podium text-5xl sm:text-7xl uppercase tracking-tight mb-4 text-slate-900 dark:text-white">
          Chamber Not Found
        </h1>

        <p className="font-inter text-sm sm:text-base text-slate-600 dark:text-white/60 mb-10 max-w-lg mx-auto leading-relaxed">
          The diplomatic document, committee council, or portal link you requested is not recognized in the conference archives.
        </p>

        {/* Quick Route Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 text-left">
          <Link
            href="/"
            className="p-4 border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 hover:border-black dark:hover:border-white transition-all group"
          >
            <Globe className="w-5 h-5 text-slate-500 dark:text-white/60 mb-2 group-hover:text-black dark:group-hover:text-white transition-colors" />
            <div className="font-podium text-sm uppercase text-slate-900 dark:text-white">Assembly Hall</div>
            <div className="font-inter text-[11px] text-slate-500 dark:text-white/50">Return to Conference Homepage</div>
          </Link>

          <Link
            href="/matrix"
            className="p-4 border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 hover:border-black dark:hover:border-white transition-all group"
          >
            <FileSpreadsheet className="w-5 h-5 text-slate-500 dark:text-white/60 mb-2 group-hover:text-black dark:group-hover:text-white transition-colors" />
            <div className="font-podium text-sm uppercase text-slate-900 dark:text-white">Country Matrix</div>
            <div className="font-inter text-[11px] text-slate-500 dark:text-white/50">Browse Available Delegations</div>
          </Link>

          <Link
            href="/register"
            className="p-4 border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 hover:border-black dark:hover:border-white transition-all group"
          >
            <UserPlus className="w-5 h-5 text-slate-500 dark:text-white/60 mb-2 group-hover:text-black dark:group-hover:text-white transition-colors" />
            <div className="font-podium text-sm uppercase text-slate-900 dark:text-white">Registration</div>
            <div className="font-inter text-[11px] text-slate-500 dark:text-white/50">Apply for Delegate Seat</div>
          </Link>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 font-inter text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Main Assembly
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center font-inter text-[10px] uppercase tracking-widest text-slate-400 dark:text-white/40 max-w-7xl w-full mx-auto">
        KPS Model United Nations Conference 2026 • All Rights Reserved
      </footer>
    </div>
  );
}
