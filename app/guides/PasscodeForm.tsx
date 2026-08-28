"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import Link from "next/link";

export function PasscodeForm() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/passcode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });

      if (res.ok) {
        window.location.reload();
      } else {
        setError("Invalid credentials or access passcode.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#040814] text-[#E2E8F0] flex flex-col justify-center px-6 relative overflow-hidden bg-conclave-radial">
      <div className="m-auto w-full max-w-md border border-[#D4AF37]/30 bg-[#071022] p-8 sm:p-12 text-center shadow-2xl relative z-10">
        <div className="relative w-20 h-20 rounded-full border-2 border-[#D4AF37] p-0.5 bg-[#040814] shadow-[0_0_25px_rgba(212,175,55,0.35)] overflow-hidden mx-auto mb-6">
          <Image
            src="/media/logo.png"
            alt="Official Conclave Seal"
            fill
            className="object-cover rounded-full"
            priority
          />
        </div>
        <h1 className="font-podium text-2xl sm:text-3xl text-gold-gradient mb-2 uppercase tracking-wide">
          Background Guides Portal
        </h1>
        <p className="font-inter text-[#94A3B8] text-xs leading-relaxed mb-8">
          Enter the delegate passcode sent to your registered email address to access committee study guides and research materials.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="passcode" className="sr-only">Passcode</label>
            <input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="ENTER PASSCODE"
              className="w-full bg-[#040814] border border-[#D4AF37]/30 p-3.5 text-[#FFFDF5] font-inter text-xs tracking-widest text-center focus:outline-none focus:border-[#D4AF37] uppercase placeholder:text-[#94A3B8]/40"
              required
            />
          </div>
          
          {error && <div className="text-red-400 font-inter text-xs tracking-widest uppercase">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] p-3.5 font-inter text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            {loading ? "Verifying..." : "Access Study Guides"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-[#D4AF37]/15">
          <Link href="/" className="font-inter text-xs text-[#94A3B8] hover:text-[#D4AF37] uppercase tracking-widest transition-colors">
            ← Return to Conclave Home
          </Link>
        </div>
      </div>
    </div>
  );
}
