import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, Database, FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Nav */}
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

        {/* Header */}
        <div className="border-b border-[#D4AF37]/20 pb-8 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#071022] border border-[#D4AF37]/30 text-[#D4AF37] font-inter text-xs uppercase tracking-widest mb-4">
            <Shield className="w-3.5 h-3.5" /> Data Protection & Privacy Notice
          </div>
          <h1 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide mb-3">
            Privacy Policy
          </h1>
          <p className="font-inter text-xs sm:text-sm text-[#94A3B8]">
            Effective for Bharat Diplomacy Conclave 2026 • DPDP India & Global Standard Compliant
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 font-inter text-sm text-[#CBD5E1] leading-relaxed">
          
          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#D4AF37]" /> 1. Information We Collect
            </h2>
            <p>
              When delegates or institutional delegations register for Bharat Diplomacy Conclave 2026, we collect only information strictly necessary for organizing chamber sessions, portfolio allotment verification, and conclave credentials:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li><strong className="text-[#FFFDF5]">Personal Details:</strong> Full Legal Name, Email Address, and WhatsApp Phone Number.</li>
              <li><strong className="text-[#FFFDF5]">Academic / Professional Details:</strong> School, College, University, or Professional Affiliation.</li>
              <li><strong className="text-[#FFFDF5]">Chamber Preferences:</strong> Ranked chamber choices (NPA, GSC, SWR, UNGA, AIPPM, IPC), portfolio preferences, and diplomatic background.</li>
              <li><strong className="text-[#FFFDF5]">Transaction Data:</strong> Razorpay Order ID, Payment Reference ID, timestamp, and optional receipt screenshots. We <em>never</em> collect, handle, or store debit/credit card numbers or banking passwords.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#D4AF37]" /> 2. How Your Information Is Used
            </h2>
            <p>
              Your data is used exclusively by the Bharat Diplomacy Conclave Secretariat and Advisory Board for:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li>Processing chamber and portfolio allocations in accordance with merit and priority timestamping.</li>
              <li>Issuing official allotment letters, Position Certification Credentials, and Background Guides.</li>
              <li>Communicating schedule dispatches, chamber security guidelines, and protocol notices.</li>
              <li>Issuing official Conclave delegate credentials and security badges.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#D4AF37]" /> 3. Data Protection & Zero Third-Party Sale
            </h2>
            <p>
              We adhere strictly to privacy principles and the Digital Personal Data Protection (DPDP) Act:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[#94A3B8]">
              <li>We <strong className="text-[#FFFDF5]">do not sell, rent, monetize, or trade</strong> your personal information with third-party advertisers under any circumstances.</li>
              <li>All payment transactions are handled through certified PCI-DSS Level 1 compliant gateways (Razorpay).</li>
              <li>Database access is restricted via Row-Level Security (RLS) policies and encrypted database storage.</li>
            </ul>
          </section>

          <section className="space-y-3 p-6 bg-[#071022] border border-[#D4AF37]/25">
            <h2 className="font-podium text-lg uppercase text-[#F6E5A6] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#D4AF37]" /> 4. Data Retention & Delegate Rights
            </h2>
            <p>
              Delegate registration data is retained only for the duration of the conference and the subsequent certification cycle. You have the right to request access to your submitted data or request corrections by contacting the Secretariat at <span className="font-semibold text-[#D4AF37]">secretariat@bharatdiplomacyconclave.com</span>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
