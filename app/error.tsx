"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-black text-center px-4">
      <h2 className="font-podium text-4xl text-slate-900 dark:text-white mb-4 uppercase">Something went wrong!</h2>
      <p className="font-inter text-slate-500 dark:text-white/60 mb-8 max-w-md mx-auto">
        An unexpected error has occurred.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-3 border border-slate-300 dark:border-white/20 text-xs tracking-widest uppercase hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-slate-900 dark:text-white"
        >
          Try again
        </button>
        <Link 
          href="/" 
          className="px-6 py-3 border border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-black text-xs tracking-widest uppercase hover:bg-slate-800 dark:hover:bg-gray-200 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
