"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type Portfolio = {
  id: string;
  country_name: string;
  status: "available" | "pending" | "allotted";
  committee_id: string;
  committees?: { code: string; name: string };
};

export function CountryMatrix() {
  const [data, setData] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState("");
  const [commFilter, setCommFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    // Poll the API route every 30 seconds
    const fetchData = async () => {
      try {
        const res = await fetch("/api/matrix");
        if (res.ok) {
          const json = await res.json();
          setData(json.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch matrix", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const uniqueCommittees = Array.from(new Set(data.map(d => {
    const comm = d.committees as any;
    return comm?.code || "Unknown";
  })));

  const filteredData = data.filter((row) => {
    const comm = row.committees as any;
    const commCode = comm?.code || "Unknown";
    const matchesSearch = row.country_name.toLowerCase().includes(search.toLowerCase());
    const matchesComm = commFilter === "ALL" || commCode === commFilter;
    const matchesStatus = statusFilter === "ALL" || row.status === statusFilter.toLowerCase();
    return matchesSearch && matchesComm && matchesStatus;
  });

  return (
    <section id="matrix" className="border-t border-dossier-grid bg-white p-6 sm:p-10 lg:p-16">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-12">
          <div className="font-mono text-[10px] text-dossier-ink/50 uppercase tracking-widest mb-6">
            FILE REF: MATRIX_DB
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-dossier-ink mb-4">
            Portfolio Matrix
          </h2>
          <p className="font-inter text-sm text-dossier-ink/70 max-w-2xl border-l-2 border-dossier-cobalt pl-4">
            Search live availability of countries across all committees before submitting your registration. Data syncs continuously.
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-0 mb-8 border border-dossier-grid">
          <div className="relative flex-1 border-b sm:border-b-0 sm:border-r border-dossier-grid">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dossier-ink/40" />
            <input 
              type="text" 
              placeholder="SEARCH COUNTRY..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white px-12 py-4 text-dossier-ink font-mono text-xs tracking-widest uppercase placeholder:text-dossier-ink/30 focus:outline-none focus:bg-dossier-base/30 transition-colors"
            />
          </div>
          <div className="flex flex-col sm:flex-row w-full md:w-auto">
            <select 
              value={commFilter}
              onChange={(e) => setCommFilter(e.target.value)}
              className="w-full sm:w-auto bg-white border-b sm:border-b-0 sm:border-r border-dossier-grid px-6 py-4 text-dossier-ink font-mono text-xs tracking-widest uppercase appearance-none focus:outline-none focus:bg-dossier-base/30 cursor-pointer"
            >
              <option value="ALL">ALL COMMITTEES</option>
              {uniqueCommittees.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-auto bg-white px-6 py-4 text-dossier-ink font-mono text-xs tracking-widest uppercase appearance-none focus:outline-none focus:bg-dossier-base/30 cursor-pointer"
            >
              <option value="ALL">ALL STATUSES</option>
              <option value="available">AVAILABLE</option>
              <option value="pending">PENDING</option>
              <option value="allotted">ALLOTTED</option>
            </select>
          </div>
        </div>

        {/* Table / Ledger */}
        <div className="overflow-x-auto border border-dossier-grid bg-white">
          <table className="w-full text-left font-mono border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-dossier-base border-b border-dossier-grid">
                <th className="px-6 py-4 text-[10px] tracking-widest uppercase text-dossier-ink/60 font-normal border-r border-dossier-grid w-32">COMM_ID</th>
                <th className="px-6 py-4 text-[10px] tracking-widest uppercase text-dossier-ink/60 font-normal border-r border-dossier-grid">ENTITY_NAME</th>
                <th className="px-6 py-4 text-[10px] tracking-widest uppercase text-dossier-ink/60 font-normal text-right w-40">CLEARANCE_STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dossier-grid">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-dossier-ink/50 text-xs tracking-widest uppercase">
                    ESTABLISHING CONNECTION...
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-dossier-ink/50 text-xs tracking-widest uppercase">
                    NO RECORDS FOUND IN DB.
                  </td>
                </tr>
              ) : (
                filteredData.map((row) => {
                  const comm = row.committees as any;
                  const commCode = comm?.code || "Unknown";
                  return (
                    <tr key={row.id} className="hover:bg-dossier-base/50 transition-colors group">
                      <td className="px-6 py-4 text-dossier-ink text-xs border-r border-dossier-grid">{commCode}</td>
                      <td className="px-6 py-4 text-dossier-ink text-sm border-r border-dossier-grid font-inter group-hover:font-medium">{row.country_name}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-block w-full text-center px-2 py-1 text-[9px] tracking-widest uppercase font-bold border ${
                          row.status === 'available' ? 'border-[#10B981] text-[#10B981] bg-[#10B981]/10' :
                          row.status === 'pending' ? 'border-[#F59E0B] text-[#F59E0B] bg-[#F59E0B]/10' :
                          'border-dossier-ink/20 text-dossier-ink/40 bg-dossier-ink/5'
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
        
        <div className="flex justify-between items-center mt-4">
          <p className="font-mono text-[9px] text-dossier-ink/40 uppercase tracking-widest">
            * STATUS MAY CHANGE WITHOUT PRIOR NOTICE.
          </p>
          <div className="font-mono text-[9px] text-dossier-cobalt uppercase tracking-widest border border-dossier-cobalt px-2 py-0.5">
            LIVE_SYNC_OK
          </div>
        </div>

      </div>
    </section>
  );
}
