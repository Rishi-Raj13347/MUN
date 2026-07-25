"use client";

import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Committee = { id: string; code: string; name: string };
type CountrySeat = { id: string; country_name: string; status: string; committee_id: string };

export function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Data
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [countries, setCountries] = useState<CountrySeat[]>([]);

  // Form State
  const [formData, setFormData] = useState({
    type: "individual" as "individual" | "school",
    delegate_name: "",
    school_name: "",
    email: "",
    phone: "",
    prior_conferences_count: 0,
    awards_summary: "",
    committee_pref_1: "",
    country_pref_1: "",
    committee_pref_2: "",
    country_pref_2: "",
    committee_pref_3: "",
    country_pref_3: "",
  });

  useEffect(() => {
    // Fetch committees and countries once
    const fetchDropdowns = async () => {
      try {
        const res = await fetch("/api/matrix");
        if (res.ok) {
          const json = await res.json();
          // Extract unique committees
          const allCommittees = new Map<string, Committee>();
          json.data?.forEach((row: any) => {
            if (row.committees) {
              allCommittees.set(row.committee_id, {
                id: row.committee_id,
                code: row.committees.code,
                name: row.committees.name
              });
            }
          });
          setCommittees(Array.from(allCommittees.values()));
          setCountries(json.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch dropdowns", err);
      }
    };
    fetchDropdowns();
  }, []);

  const handleNext = () => setStep((s) => Math.min(s + 1, 5));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Submission failed");
      
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="border border-black/10 dark:border-white/10 p-8 sm:p-16 text-center max-w-3xl mx-auto bg-black/5 dark:bg-white/5">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
        <h3 className="font-podium text-3xl sm:text-4xl text-black dark:text-white mb-4 uppercase">Registration Received</h3>
        <p className="font-inter text-black/70 dark:text-white/70 mb-8 max-w-lg mx-auto">
          Your seat preferences have been temporarily reserved. To confirm your allotment, please complete the fee payment within 48 hours.
        </p>
        <div className="bg-white dark:bg-black border border-black/20 dark:border-white/20 p-6 sm:p-8 text-left inline-block">
          <h4 className="font-podium text-xl text-black dark:text-white mb-4 uppercase">Payment Instructions</h4>
          <p className="font-inter text-sm text-black/60 dark:text-white/60 mb-2">Amount: <strong className="text-black dark:text-white">₹{formData.type === 'school' ? '1,200 (per delegate)' : '1,500'}</strong></p>
          <p className="font-inter text-sm text-black/60 dark:text-white/60 mb-6">Reference: <strong className="text-black dark:text-white">{formData.email}</strong></p>
          <div className="space-y-4 font-inter text-sm">
            <div className="flex gap-4">
              <span className="text-black/50 dark:text-white/50 w-24 tracking-widest uppercase text-xs">UPI</span>
              <span className="text-black dark:text-white font-medium">kpsmun2026@sbi</span>
            </div>
            <div className="flex gap-4">
              <span className="text-black/50 dark:text-white/50 w-24 tracking-widest uppercase text-xs">A/C Transfer</span>
              <span className="text-black dark:text-white font-medium">SBI Acc: 3948572019<br/>IFSC: SBIN0001234</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Helpers to get countries for a selected committee
  const getCountriesForComm = (commId: string) => countries.filter(c => c.committee_id === commId);
  const getCountryStatus = (cName: string, commId: string) => {
    const c = countries.find(c => c.country_name === cName && c.committee_id === commId);
    return c?.status || "unknown";
  };

  return (
    <div className="max-w-3xl mx-auto border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-6 sm:p-10 lg:p-16">
      
      {/* Progress */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-black/10 dark:bg-white/10 -z-10" />
        {[1, 2, 3, 4, 5].map(num => (
          <div 
            key={num} 
            className={`w-8 h-8 flex items-center justify-center font-podium text-sm transition-colors
              ${step >= num ? 'bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white' : 'bg-white dark:bg-black text-black/30 dark:text-white/30 border border-black/10 dark:border-white/10'}`}
          >
            {num}
          </div>
        ))}
      </div>

      <div className="min-h-[400px] flex flex-col">
        {step === 1 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-black dark:text-white mb-8 uppercase">Registration Type</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {(["individual", "school"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-6 border text-left transition-all ${
                    formData.type === type 
                      ? 'border-black dark:border-white bg-black/5 dark:bg-white/10' 
                      : 'border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="font-podium text-xl text-black dark:text-white mb-2 uppercase">{type}</div>
                  <div className="font-inter text-xs text-black/50 dark:text-white/50 leading-relaxed">
                    {type === "individual" ? "Applying independently, not through a school." : "Applying as part of a formal school delegation."}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-black dark:text-white mb-8 uppercase">MUN Experience</h3>
            <div className="space-y-6">
              <div>
                <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">Prior Conferences Attended</label>
                <input 
                  type="number"
                  min="0"
                  value={formData.prior_conferences_count}
                  onChange={(e) => setFormData({...formData, prior_conferences_count: parseInt(e.target.value) || 0})}
                  className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                />
              </div>
              <div>
                <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">Awards & Recognitions (Optional)</label>
                <textarea 
                  rows={4}
                  value={formData.awards_summary}
                  onChange={(e) => setFormData({...formData, awards_summary: e.target.value})}
                  placeholder="E.g., Best Delegate at XYZ MUN 2024..."
                  className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter placeholder:text-black/20 dark:placeholder:text-white/20 focus:outline-none focus:border-black dark:focus:border-white resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-black dark:text-white mb-2 uppercase">Portfolio Preferences</h3>
            <p className="font-inter text-xs text-black/50 dark:text-white/50 mb-8 leading-relaxed">Select 3 unique preferences. A warning icon indicates the country is currently pending or allotted.</p>
            
            <div className="space-y-8">
              {[1, 2, 3].map((prefNum) => {
                const commKey = `committee_pref_${prefNum}` as keyof typeof formData;
                const countryKey = `country_pref_${prefNum}` as keyof typeof formData;
                const selectedCommId = formData[commKey] as string;
                const selectedCountryName = formData[countryKey] as string;
                const availableCountries = selectedCommId ? getCountriesForComm(selectedCommId) : [];
                const status = selectedCountryName && selectedCommId ? getCountryStatus(selectedCountryName, selectedCommId) : null;

                return (
                  <div key={prefNum} className="p-6 border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50">
                    <div className="font-podium text-sm text-black/50 dark:text-white/50 mb-4 tracking-widest uppercase">Preference {prefNum}</div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <select 
                        value={selectedCommId}
                        onChange={(e) => setFormData({...formData, [commKey]: e.target.value, [countryKey]: ""})}
                        className="w-full bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 p-3 text-black dark:text-white font-inter text-sm appearance-none focus:outline-none focus:border-black dark:focus:border-white"
                      >
                        <option value="">Select Committee</option>
                        {committees.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
                      </select>
                      
                      <div className="relative">
                        <select 
                          value={selectedCountryName}
                          onChange={(e) => setFormData({...formData, [countryKey]: e.target.value})}
                          disabled={!selectedCommId}
                          className="w-full bg-black/5 dark:bg-white/5 border border-black/20 dark:border-white/20 p-3 text-black dark:text-white font-inter text-sm appearance-none focus:outline-none focus:border-black dark:focus:border-white disabled:opacity-50"
                        >
                          <option value="">Select Country/Portfolio</option>
                          {availableCountries.map(c => (
                            <option key={c.id} value={c.country_name}>{c.country_name}</option>
                          ))}
                        </select>
                        {status && status !== 'available' && (
                          <div className="absolute right-12 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-500" title={`Currently ${status}`} />
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-black dark:text-white mb-8 uppercase">Personal Details</h3>
            <div className="space-y-6">
              <div>
                <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">Full Name</label>
                <input 
                  type="text"
                  value={formData.delegate_name}
                  onChange={(e) => setFormData({...formData, delegate_name: e.target.value})}
                  className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                  required
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">Email Address</label>
                  <input 
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                    required
                  />
                </div>
                <div>
                  <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">Phone Number</label>
                  <input 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                    required
                  />
                </div>
              </div>
              {formData.type === 'school' && (
                <div className="animate-fade-in">
                  <label className="block font-inter text-xs tracking-widest uppercase text-black/60 dark:text-white/60 mb-3">School Name</label>
                  <input 
                    type="text"
                    value={formData.school_name}
                    onChange={(e) => setFormData({...formData, school_name: e.target.value})}
                    className="w-full bg-white dark:bg-black border border-black/20 dark:border-white/20 p-4 text-black dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                    required
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-black dark:text-white mb-8 uppercase">Review & Submit</h3>
            <div className="bg-white/50 dark:bg-black/50 border border-black/10 dark:border-white/10 p-6 sm:p-8 space-y-6">
              
              <div className="grid grid-cols-2 gap-4 border-b border-black/10 dark:border-white/10 pb-6">
                <div>
                  <div className="text-[10px] tracking-widest text-black/40 dark:text-white/40 uppercase mb-1">Delegate</div>
                  <div className="font-inter text-black dark:text-white font-medium">{formData.delegate_name || "—"}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest text-black/40 dark:text-white/40 uppercase mb-1">Contact</div>
                  <div className="font-inter text-black dark:text-white text-sm">{formData.email || "—"}<br/>{formData.phone}</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] tracking-widest text-black/40 dark:text-white/40 uppercase mb-4">Preferences</div>
                <div className="space-y-3 font-inter text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-black/60 dark:text-white/60">#1 {formData.country_pref_1 || "—"}</span>
                    <span className="text-black dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_1)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-black/60 dark:text-white/60">#2 {formData.country_pref_2 || "—"}</span>
                    <span className="text-black dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_2)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-black/60 dark:text-white/60">#3 {formData.country_pref_3 || "—"}</span>
                    <span className="text-black dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_3)?.code || "—"}</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-6 p-4 border border-red-500/50 bg-red-500/10 text-red-500 font-inter text-sm text-center">
                  {error}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          {step > 1 ? (
            <button 
              onClick={handlePrev}
              disabled={loading}
              className="px-6 py-3 font-inter text-xs tracking-widest uppercase text-black/50 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors disabled:opacity-50"
            >
              Back
            </button>
          ) : <div/>}

          {step < 5 ? (
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 min-w-[200px]"
            >
              {loading ? "Submitting..." : "Confirm & Submit"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
