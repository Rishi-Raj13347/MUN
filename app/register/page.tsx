import Image from "next/image";
import { RegistrationForm } from "@/components/sections/RegistrationForm";
import { ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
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
        
        {/* Title Section */}
        <div className="text-center mb-14 relative max-w-3xl mx-auto flex flex-col items-center">
          <div className="relative w-20 h-20 rounded-full border-2 border-[#D4AF37] p-0.5 bg-[#040814] shadow-[0_0_25px_rgba(212,175,55,0.35)] overflow-hidden mb-4">
            <Image
              src="/media/logo.png"
              alt="Official Conclave Seal"
              fill
              className="object-cover rounded-full"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1 border border-[#D4AF37]/30 bg-[#071022] mb-3">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-inter text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
              Delegate Application Portal
            </span>
          </div>
          <h1 className="relative z-20 font-podium text-3xl sm:text-5xl md:text-6xl text-gold-gradient mb-4 uppercase tracking-wide">
            Delegate Registration
          </h1>
          <p className="font-inter text-[#94A3B8] text-sm sm:text-base leading-relaxed">
            Secure your portfolio at Bharat Diplomacy Conclave 2026. Complete the multi-step form to lock in your ranked chamber preferences.
          </p>
        </div>

        {/* The Form */}
        <div className="pb-24">
          <RegistrationForm />
        </div>

      </div>
    </div>
  );
}
