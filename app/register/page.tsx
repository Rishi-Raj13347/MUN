import { RegistrationForm } from "@/components/sections/RegistrationForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SparklesCore } from "@/components/ui/sparkles";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black px-6 sm:px-10 lg:px-16 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-16">
          <Link href="/" className="inline-flex items-center gap-2 text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors font-inter text-sm uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <ThemeToggle />
        </div>
        
        {/* Title Section */}
        <div className="text-center mb-16 relative">
          <h1 className="relative z-20 font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">Delegate Registration</h1>
          <div className="w-full max-w-[40rem] h-32 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none mix-blend-difference dark:mix-blend-normal opacity-50 dark:opacity-100">
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1.2}
              particleDensity={80}
              className="w-full h-full"
              particleColor="#ffffff"
            />
          </div>
          <p className="font-inter text-black/60 dark:text-white/60 max-w-2xl mx-auto">
            Secure your seat at KPSMUN 2026. Complete the multi-step form below to reserve your committee and portfolio preferences. 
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
