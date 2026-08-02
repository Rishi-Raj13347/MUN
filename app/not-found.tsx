import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-black text-center px-4">
      <h2 className="font-podium text-6xl text-slate-900 dark:text-white mb-4 uppercase">404</h2>
      <p className="font-inter text-slate-500 dark:text-white/60 mb-8 max-w-md mx-auto">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link 
        href="/" 
        className="px-6 py-3 border border-slate-300 dark:border-white/20 text-xs tracking-widest uppercase hover:bg-slate-100 dark:hover:bg-white/5 transition-colors text-slate-900 dark:text-white"
      >
        Return Home
      </Link>
    </div>
  );
}
