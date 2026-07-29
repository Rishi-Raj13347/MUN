import { CountryMatrix } from "@/components/sections/CountryMatrix";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function MatrixPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black px-6 sm:px-10 lg:px-16 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <Link href="/#matrix" className="inline-flex items-center gap-2 text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors font-inter text-sm uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <ThemeToggle />
        </div>
        
        {/* The Full Matrix */}
        <div className="pb-24">
          <CountryMatrix preview={false} />
        </div>
      </div>
    </div>
  );
}
