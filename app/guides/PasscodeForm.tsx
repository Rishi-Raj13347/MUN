"use client";

import { useState } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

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
        window.location.reload(); // Reload to pass the server-side gate
      } else {
        setError("Invalid passcode.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col px-6 relative">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>
      <div className="m-auto w-full max-w-md border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-8 sm:p-12 text-center">
        <Lock className="w-8 h-8 text-black/50 dark:text-white/50 mx-auto mb-6" />
        <h1 className="font-podium text-3xl sm:text-4xl text-black dark:text-white mb-2 uppercase">Delegate Portal</h1>
        <p className="font-inter text-black/60 dark:text-white/60 text-sm mb-8">
          Enter the passcode provided in your registration confirmation email to access background guides.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="passcode" className="sr-only">Passcode</label>
            <input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="ENTER PASSCODE"
              className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter text-sm tracking-widest text-center focus:outline-none focus:border-black dark:focus:border-white uppercase placeholder:text-black/50 dark:placeholder:text-white/50"
              required
            />
          </div>
          
          {error && <div className="text-red-500 font-inter text-xs tracking-widest uppercase">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black p-4 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Access Portal"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
