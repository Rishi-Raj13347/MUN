import Image from "next/image";
import { CountryMatrix } from "@/components/sections/CountryMatrix";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function MatrixPage() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-[#D4AF37]/20 pb-4">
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
        
        {/* The Full Matrix */}
        <div className="pb-24">
          <CountryMatrix preview={false} />
        </div>
      </div>
    </div>
  );
}
