"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type Portfolio = {
  id: string;
  country_name: string;
  status: "available" | "pending" | "allotted";
  committee_id?: string;
  committees?: { code: string; name: string }; 
  committee?: { id: string; code: string; name: string }; 
};

export function CountryMatrix() {
  const [data, setData] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);
  
  // Filters
  const [search, setSearch] = useState("");
  const [commFilter, setCommFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/matrix");
        if (!res.ok) throw new Error("Failed to fetch data");
        const json = await res.json();
        setData(json.data || []);
      } catch (err: any) {
        console.error("Failed to fetch matrix", err);
        setError(err.message || "Failed to load portfolios");
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [retryTrigger]);

  // Compute unique committees for dropdown
  const uniqueCommittees = Array.from(new Set(data.map(d => {
    const comm = (d.committees || d.committee) as any;
    return comm?.code || "Unknown";
  })));

  const filteredData = data.filter((row) => {
    const comm = (row.committees || row.committee) as any;
    const commCode = comm?.code || "Unknown";
    const matchesSearch = row.country_name.toLowerCase().includes(search.toLowerCase());
    const matchesComm = commFilter === "ALL" || commCode === commFilter;
    const matchesStatus = statusFilter === "ALL" || row.status === statusFilter.toLowerCase();
    return matchesSearch && matchesComm && matchesStatus;
  });

  return (
    <section id="matrix" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 border-t border-black/10 dark:border-white/10 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-podium text-4xl sm:text-6xl text-black dark:text-white mb-4 uppercase">PORTFOLIO MATRIX</h2>
        <p className="font-inter text-black/60 dark:text-white/60 max-w-[65ch] mb-12">Search live availability of countries across all committees before submitting your registration.</p>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <label htmlFor="matrix-search" className="sr-only">Search country</label>
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black/50 dark:text-white/50" />
            <input 
              id="matrix-search"
              type="text" 
              placeholder="SEARCH COUNTRY..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 px-12 py-4 text-black dark:text-white font-inter text-xs tracking-widest uppercase placeholder:text-black/50 dark:placeholder:text-white/50 focus:outline-none focus:border-black/60 dark:focus:border-white/60 transition-colors"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <select 
              value={commFilter}
              onChange={(e) => setCommFilter(e.target.value)}
              className="w-full sm:w-auto bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 px-6 py-4 text-black dark:text-white font-inter text-xs tracking-widest uppercase appearance-none focus:outline-none focus:border-black/60 dark:focus:border-white/60 cursor-pointer"
            >
              <option value="ALL" className="bg-white dark:bg-neutral-900 text-black dark:text-white">ALL COMMITTEES</option>
              {uniqueCommittees.map(c => <option key={c} value={c} className="bg-white dark:bg-neutral-900 text-black dark:text-white">{c}</option>)}
            </select>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-auto bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 px-6 py-4 text-black dark:text-white font-inter text-xs tracking-widest uppercase appearance-none focus:outline-none focus:border-black/60 dark:focus:border-white/60 cursor-pointer"
            >
              <option value="ALL" className="bg-white dark:bg-neutral-900 text-black dark:text-white">ALL STATUSES</option>
              <option value="available" className="bg-white dark:bg-neutral-900 text-black dark:text-white">AVAILABLE</option>
              <option value="pending" className="bg-white dark:bg-neutral-900 text-black dark:text-white">PENDING</option>
              <option value="allotted" className="bg-white dark:bg-neutral-900 text-black dark:text-white">ALLOTTED</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50">
          <table className="w-full text-left font-inter border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
                <th className="px-6 py-4 text-xs tracking-widest uppercase text-black/60 dark:text-white/60 font-medium">Committee</th>
                <th className="px-6 py-4 text-xs tracking-widest uppercase text-black/60 dark:text-white/60 font-medium">Country / Portfolio</th>
                <th className="px-6 py-4 text-xs tracking-widest uppercase text-black/60 dark:text-white/60 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {loading ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-black/10 dark:bg-white/10 rounded w-16"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-black/10 dark:bg-white/10 rounded w-32"></div></td>
                    <td className="px-6 py-4 text-right"><div className="h-6 bg-black/10 dark:bg-white/10 rounded w-20 ml-auto"></div></td>
                  </tr>
                ))
              ) : error ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center">
                    <div className="text-red-500 text-sm tracking-widest uppercase mb-4">{error}</div>
                    <button
                      onClick={() => setRetryTrigger(prev => prev + 1)}
                      className="inline-block px-6 py-3 border border-black/20 dark:border-white/20 text-xs tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-black dark:text-white"
                    >
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-black/60 dark:text-white/60 text-sm tracking-widest uppercase">
                    No portfolios match your filters.
                    <button
                      onClick={() => { setSearch(""); setCommFilter(""); setStatusFilter("all"); }}
                      className="block mx-auto mt-4 px-4 py-2 border border-black/20 dark:border-white/20 text-xs tracking-widest uppercase hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-black dark:text-white"
                    >
                      Clear Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredData.map((row) => {
                  const comm = (row.committees || row.committee) as any;
                  const commCode = comm?.code || "Unknown";
                  return (
                    <tr key={row.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 text-black dark:text-white text-sm font-medium">{commCode}</td>
                      <td className="px-6 py-4 text-black/70 dark:text-white/70 text-sm">{row.country_name}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex px-3 py-1 text-[10px] tracking-widest uppercase font-semibold border ${
                          row.status === 'available' ? 'border-green-500/50 text-green-600 dark:text-green-400 bg-green-500/10' :
                          row.status === 'pending' ? 'border-yellow-500/50 text-yellow-600 dark:text-yellow-400 bg-yellow-500/10' :
                          'border-blue-500/50 text-blue-600 dark:text-blue-400 bg-blue-500/10'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
        
        <p className="font-inter text-xs text-black/60 dark:text-white/60 mt-4 text-right uppercase tracking-widest">
          * Availability updates live but is not final until registration is confirmed.
        </p>

      </div>
    </section>
  );
}
