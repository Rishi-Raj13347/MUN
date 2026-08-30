"use client";

import { useEffect, useState } from "react";
import { Search, Shield, Filter, RefreshCw, ArrowUpRight, CheckCircle2, Clock, UserCheck, Sparkles } from "lucide-react";
import Link from "next/link";

type Portfolio = {
  id: string;
  country_name: string;
  status: "available" | "pending" | "allotted";
  committee_id?: string;
  committees?: { code: string; name: string }; 
  committee?: { id: string; code: string; name: string }; 
};

export function CountryMatrix({ preview = false }: { preview?: boolean }) {
  const [data, setData] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);
  
  // Filters
  const [search, setSearch] = useState("");
  const [commFilter, setCommFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  
  // Pagination
  const [visibleCount, setVisibleCount] = useState(preview ? 12 : 25);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(preview ? 12 : 25);
  }, [search, commFilter, statusFilter, preview]);

  useEffect(() => {
    let isInitial = true;
    const fetchData = async () => {
      if (isInitial && data.length === 0) {
        setLoading(true);
      }
      setError(null);
      try {
        const res = await fetch("/api/matrix");
        if (!res.ok) throw new Error("Failed to fetch matrix data");
        const json = await res.json();
        setData(json.data || []);
      } catch (err: any) {
        console.error("Failed to fetch matrix", err);
        if (data.length === 0) {
          setError(err.message || "Failed to load portfolios");
        }
      } finally {
        if (isInitial) {
          setLoading(false);
          isInitial = false;
        }
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [retryTrigger]);

  const CHAMBER_LIST = [
    { code: "ALL", label: "All Chambers" },
    { code: "NPA", label: "National Policy Assembly" },
    { code: "GSC", label: "Global Security Council" },
    { code: "SWR", label: "Strategic War Room" },
    { code: "UNGA", label: "UNGA (DISEC)" },
    { code: "AIPPM", label: "AIPPM" },
    { code: "IPC", label: "Int. Press Corps" },
  ];

  const filteredData = data.filter((row) => {
    const comm = (row.committees || row.committee) as any;
    const commCode = comm?.code || "Unknown";
    const matchesSearch = row.country_name.toLowerCase().includes(search.toLowerCase()) || 
                          commCode.toLowerCase().includes(search.toLowerCase());
    const matchesComm = commFilter === "ALL" || commCode === commFilter;
    const matchesStatus = statusFilter === "ALL" || row.status === statusFilter.toLowerCase();
    return matchesSearch && matchesComm && matchesStatus;
  });

  const visibleData = filteredData.slice(0, visibleCount);

  // Stats calculation
  const totalSeats = data.length;
  const availableSeats = data.filter(d => d.status === 'available').length;
  const pendingSeats = data.filter(d => d.status === 'pending').length;
  const allottedSeats = data.filter(d => d.status === 'allotted').length;

  return (
    <section id="matrix" className="px-6 sm:px-10 lg:px-16 py-20 border-t border-[#D4AF37]/20 bg-[#040814]/85 backdrop-blur-sm relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
              <span className="font-inter text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-semibold">
                Live Chamber Matrix
              </span>
            </div>
            <h2 className="font-podium text-3xl sm:text-5xl text-gold-gradient uppercase tracking-wide">
              Portfolio Matrix & Allotments
            </h2>
            <p className="font-inter text-[#94A3B8] text-sm sm:text-base max-w-[65ch] mt-2">
              Real-time portfolio availability across all 6 Conclave Chambers (NPA, GSC, SWR, UNGA, AIPPM, IPC).
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              onClick={() => setRetryTrigger(prev => prev + 1)}
              className="flex items-center gap-2 text-xs font-inter uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/40 px-4 py-2 hover:bg-[#D4AF37]/10 transition-colors bg-[#071022]"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Live Refresh
            </button>
          </div>
        </div>

        {/* Live Matrix Metrics Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-[#071022] border border-[#D4AF37]/30 shadow-lg flex items-center justify-between">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-[#94A3B8] block mb-1">Total Portfolios</span>
              <span className="font-podium text-2xl text-[#FFFDF5] font-bold">{totalSeats}</span>
            </div>
            <Sparkles className="w-5 h-5 text-[#D4AF37]/60" />
          </div>
          <div className="p-4 bg-[#071022] border border-emerald-500/40 shadow-lg flex items-center justify-between">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-emerald-400 block mb-1">Available Seats</span>
              <span className="font-podium text-2xl text-emerald-400 font-bold">{availableSeats}</span>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-400/70" />
          </div>
          <div className="p-4 bg-[#071022] border border-amber-500/40 shadow-lg flex items-center justify-between">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-amber-400 block mb-1">Pending Holds</span>
              <span className="font-podium text-2xl text-amber-400 font-bold">{pendingSeats}</span>
            </div>
            <Clock className="w-5 h-5 text-amber-400/70" />
          </div>
          <div className="p-4 bg-[#071022] border border-blue-500/40 shadow-lg flex items-center justify-between">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-blue-400 block mb-1">Confirmed Allotted</span>
              <span className="font-podium text-2xl text-blue-400 font-bold">{allottedSeats}</span>
            </div>
            <UserCheck className="w-5 h-5 text-blue-400/70" />
          </div>
        </div>

        {/* Chamber Selection Tabs */}
        <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {CHAMBER_LIST.map((c) => (
            <button
              key={c.code}
              onClick={() => setCommFilter(c.code)}
              className={`shrink-0 px-4 py-2.5 whitespace-nowrap text-xs font-inter uppercase tracking-wider font-semibold transition-all border ${
                commFilter === c.code
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                  : 'bg-[#071022] text-[#94A3B8] border-[#D4AF37]/30 hover:text-[#FFFDF5] hover:border-[#D4AF37]/60'
              }`}
            >
              {c.code === "ALL" ? "All Chambers" : c.code}
            </button>
          ))}
        </div>
        
        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-6">
          <div className="sm:col-span-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
            <input 
              id="matrix-search"
              type="text" 
              placeholder="SEARCH PORTFOLIO, COUNTRY, OR MINISTRY..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#071022] border border-[#D4AF37]/30 pl-11 pr-4 py-3 text-[#FFFDF5] font-inter text-xs tracking-wider uppercase placeholder:text-[#94A3B8]/60 focus:outline-none focus:border-[#D4AF37] transition-all"
            />
          </div>

          <div className="sm:col-span-4">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#071022] border border-[#D4AF37]/30 px-4 py-3 text-[#FFFDF5] font-inter text-xs tracking-wider uppercase appearance-none focus:outline-none focus:border-[#D4AF37] cursor-pointer"
            >
              <option value="ALL" className="bg-[#071022] text-[#FFFDF5]">STATUS: ALL</option>
              <option value="available" className="bg-[#071022] text-[#FFFDF5]">STATUS: AVAILABLE ONLY</option>
              <option value="pending" className="bg-[#071022] text-[#FFFDF5]">STATUS: PENDING ONLY</option>
              <option value="allotted" className="bg-[#071022] text-[#FFFDF5]">STATUS: ALLOTTED ONLY</option>
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto border border-[#D4AF37]/30 bg-[#071022] shadow-2xl">
          <table className="table-fixed w-full text-left font-inter border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-[#D4AF37]/30 bg-[#0A162F]">
                <th className="px-6 py-4 w-1/4 sm:w-1/6 text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">Chamber</th>
                <th className="px-6 py-4 w-1/2 sm:w-3/5 text-xs tracking-widest uppercase text-[#D4AF37] font-semibold">Country / Portfolio Designation</th>
                <th className="px-6 py-4 w-1/4 sm:w-1/5 text-xs tracking-widest uppercase text-[#D4AF37] font-semibold text-right">Seat Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10">
              {loading ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-[#0E1E3F] rounded w-16"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-[#0E1E3F] rounded w-48"></div></td>
                    <td className="px-6 py-4 text-right"><div className="h-6 bg-[#0E1E3F] rounded w-20 ml-auto"></div></td>
                  </tr>
                ))
              ) : error ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center">
                    <div className="text-red-400 text-sm tracking-widest uppercase mb-4">{error}</div>
                    <button
                      onClick={() => setRetryTrigger(prev => prev + 1)}
                      className="inline-block px-6 py-2.5 border border-[#D4AF37]/40 text-xs tracking-widest uppercase hover:bg-[#D4AF37]/10 transition-colors text-[#FFFDF5]"
                    >
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-[#94A3B8] text-xs tracking-widest uppercase">
                    No portfolios match &ldquo;{search}&rdquo;.
                    <button
                      onClick={() => { setSearch(""); setCommFilter("ALL"); setStatusFilter("ALL"); }}
                      className="block mx-auto mt-4 px-4 py-2 border border-[#D4AF37]/40 text-xs tracking-widest uppercase hover:bg-[#D4AF37]/10 transition-colors text-[#D4AF37]"
                    >
                      Reset Search & Filters
                    </button>
                  </td>
                </tr>
              ) : (
                visibleData.map((row) => {
                  const comm = (row.committees || row.committee) as any;
                  const commCode = comm?.code || "Unknown";
                  return (
                    <tr key={row.id} className="hover:bg-[#0A162F]/60 transition-colors group">
                      <td className="px-6 py-4">
                        <span className="font-podium text-[#F6E5A6] text-sm font-semibold tracking-wide block">
                          {commCode}
                        </span>
                        <span className="text-[10px] text-[#94A3B8] font-inter uppercase tracking-wider block">
                          {comm?.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#FFFDF5] text-sm font-medium">
                        <div className="flex items-center justify-between gap-2">
                          <span>{row.country_name}</span>
                          {row.status === 'available' && (
                            <Link
                              href={`/register?committee=${comm?.id || row.committee_id || commCode}&country=${encodeURIComponent(row.country_name)}`}
                              className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold text-[#D4AF37] hover:text-[#FFFDF5] transition-colors"
                            >
                              Apply <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex px-3 py-1 text-[10px] tracking-widest uppercase font-bold border ${
                          row.status === 'available' ? 'border-emerald-500/60 text-emerald-300 bg-emerald-950/60' :
                          row.status === 'pending' ? 'border-amber-500/60 text-amber-300 bg-amber-950/60' :
                          'border-blue-500/60 text-blue-300 bg-blue-950/60'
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
        
        {/* Footer Actions */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <p className="font-inter text-[11px] text-[#94A3B8] uppercase tracking-wider text-center md:text-left">
            Showing {visibleData.length} of {filteredData.length} portfolios across chambers
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full md:w-auto">
            {preview ? (
              <Link
                href="/matrix"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#D4AF37] text-xs tracking-widest uppercase bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#FFFDF5] transition-all font-semibold shadow-[0_0_20px_rgba(212,175,55,0.15)] rounded-sm text-center"
              >
                Open Full Matrix ({data.length} Portfolios)
                <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
              </Link>
            ) : (
              visibleCount < filteredData.length && (
                <button
                  onClick={() => setVisibleCount(prev => prev + 25)}
                  className="w-full sm:w-auto px-6 py-3 border border-[#D4AF37]/40 text-xs tracking-widest uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors text-[#FFFDF5] rounded-sm font-semibold text-center"
                >
                  Load More Portfolios ({filteredData.length - visibleCount} Remaining)
                </button>
              )
            )}

            <Link
              href="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all rounded-sm shadow-md text-center"
            >
              <Sparkles className="w-4 h-4 text-[#040814]" />
              Apply for Seat
            </Link>
          </div>
        </div>
        
        <p className="font-inter text-[10px] text-[#94A3B8]/70 mt-4 text-right uppercase tracking-widest">
          * Matrix status is refreshed live. Seat hold is secured atomically upon registration submission.
        </p>

      </div>
    </section>
  );
}
