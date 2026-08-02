"use client";

import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type Committee = { id: string; code: string; name: string };
type CountrySeat = { id: string; country_name: string; status: string; committee_id?: string; committee?: { id: string; code: string; name: string }; committees?: { id: string; code: string; name: string }; };

export function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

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
    consent: false,
  });

  useEffect(() => {
    // Fetch committees and countries once
    const fetchDropdowns = async () => {
      try {
        const res = await fetch("/api/matrix");
        if (!res.ok) throw new Error("Failed to load options");
        const json = await res.json();
        // Extract unique committees
        const allCommittees = new Map<string, Committee>();
        json.data?.forEach((row: any) => {
          const commData = row.committees || row.committee;
          const commId = row.committee_id || commData?.id;
          if (commData && commId) {
            allCommittees.set(commId, {
              id: commId,
              code: commData.code,
              name: commData.name
            });
          }
        });
        setCommittees(Array.from(allCommittees.values()));
        setCountries(json.data || []);
      } catch (err: any) {
        console.error("Failed to fetch dropdowns", err);
        setDataError(err.message || "Failed to load preferences. Please try again.");
      } finally {
        setDataLoading(false);
      }
    };
    fetchDropdowns();
  }, []);
  // Validation
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const STEP_LABELS = ["", "Registration Type", "MUN Experience", "Portfolio Preferences", "Personal Details", "Review & Submit"];

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 3) {
      if (!formData.committee_pref_1) errs.committee_pref_1 = "Select at least your first committee preference.";
      if (!formData.country_pref_1 && formData.committee_pref_1) errs.country_pref_1 = "Select a country for your first preference.";
    }
    if (s === 4) {
      if (!formData.delegate_name.trim()) errs.delegate_name = "Name is required.";
      if (!formData.email.trim()) errs.email = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Enter a valid email address.";
      if (!formData.phone.trim()) errs.phone = "Phone number is required.";
      else if (!/^[\d\s+\-()]{7,15}$/.test(formData.phone)) errs.phone = "Enter a valid phone number.";
      if (formData.type === 'school' && !formData.school_name.trim()) errs.school_name = "School name is required for school delegations.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, 5));
  };
  const handlePrev = () => { setFieldErrors({}); setStep((s) => Math.max(s - 1, 1)); };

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
      <div className="border border-slate-200 dark:border-white/10 p-8 sm:p-16 text-center max-w-3xl mx-auto bg-slate-100 dark:bg-white/5">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
        <h3 className="font-podium text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4 uppercase">Registration Received</h3>
        <p className="font-inter text-slate-600 dark:text-white/70 mb-8 max-w-lg mx-auto">
          Your seat preferences have been temporarily reserved. To confirm your allotment, please complete the fee payment within 48 hours.
        </p>
        <div className="bg-slate-50 dark:bg-black border border-slate-300 dark:border-white/20 p-6 sm:p-8 text-left inline-block">
          <h4 className="font-podium text-xl text-slate-900 dark:text-white mb-4 uppercase">Payment Instructions</h4>
          <p className="font-inter text-sm text-slate-500 dark:text-white/60 mb-2">Amount: <strong className="text-slate-900 dark:text-white">₹{formData.type === 'school' ? '1,200 (per delegate)' : '1,500'}</strong></p>
          <p className="font-inter text-sm text-slate-500 dark:text-white/60 mb-6">Reference: <strong className="text-slate-900 dark:text-white">{formData.email}</strong></p>
          <div className="space-y-4 font-inter text-sm">
            <div className="flex gap-4">
          <span className="text-slate-500 dark:text-white/60 w-24 tracking-widest uppercase text-xs">UPI</span>
              <span className="text-slate-900 dark:text-white font-medium">mun2026@sbi</span>
            </div>
            <div className="flex gap-4">
          <span className="text-slate-500 dark:text-white/60 w-24 tracking-widest uppercase text-xs">A/C Transfer</span>
              <span className="text-slate-900 dark:text-white font-medium">SBI Acc: 3948572019<br/>IFSC: SBIN0001234</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Helpers to get countries for a selected committee
  const getCountriesForComm = (commId: string) => countries.filter(c => (c.committee_id || c.committee?.id || c.committees?.id) === commId);
  const getCountryStatus = (cName: string, commId: string) => {
    const c = countries.find(c => c.country_name === cName && (c.committee_id || c.committee?.id || c.committees?.id) === commId);
    return c?.status || "unknown";
  };

  return (
    <div className="max-w-3xl mx-auto border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 p-6 sm:p-10 lg:p-16">
      
      {/* Progress — §4 Step X of 5 */}
      <div className="flex justify-between items-center mb-4 relative" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={5} aria-label={`Step ${step} of 5: ${STEP_LABELS[step]}`}>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-slate-200 dark:bg-white/10 -z-10" />
        {[1, 2, 3, 4, 5].map(num => (
          <div 
            key={num} 
            className={`w-8 h-8 flex items-center justify-center font-podium text-sm transition-colors
              ${step >= num ? 'bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white' : 'bg-slate-50 dark:bg-black text-slate-900/30 dark:text-white/30 border border-slate-200 dark:border-white/10'}`}
            aria-current={step === num ? 'step' : undefined}
          >
            {num}
          </div>
        ))}
      </div>
      <div className="text-center mb-12 font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60">
        Step {step} of 5 — {STEP_LABELS[step]}
      </div>

      <div className="min-h-[400px] flex flex-col">
        {step === 1 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 uppercase">Registration Type</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {(["individual", "school"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-6 border text-left transition-all ${
                    formData.type === type 
                      ? 'border-black dark:border-white bg-slate-100 dark:bg-white/10' 
                      : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="font-podium text-xl text-slate-900 dark:text-white mb-2 uppercase">{type}</div>
                  <div className="font-inter text-xs text-slate-500 dark:text-white/60 leading-relaxed">
                    {type === "individual" ? "Applying independently, not through a school." : "Applying as part of a formal school delegation."}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 uppercase">MUN Experience</h3>
            <div className="space-y-6">
              <div>
                <label htmlFor="prior_conferences" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">Prior Conferences Attended</label>
                <input 
                  id="prior_conferences"
                  type="number"
                  min="0"
                  value={formData.prior_conferences_count}
                  onChange={(e) => setFormData({...formData, prior_conferences_count: parseInt(e.target.value) || 0})}
                  className="w-full bg-slate-50 dark:bg-black border border-slate-300 dark:border-white/20 p-4 text-slate-900 dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white"
                />
              </div>
              <div>
                <label htmlFor="awards" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">Awards & Recognitions (Optional)</label>
                <textarea 
                  id="awards"
                  rows={4}
                  value={formData.awards_summary}
                  onChange={(e) => setFormData({...formData, awards_summary: e.target.value})}
                  placeholder="E.g., Best Delegate at XYZ MUN 2024..."
                  className="w-full bg-slate-50 dark:bg-black border border-slate-300 dark:border-white/20 p-4 text-slate-900 dark:text-white font-inter placeholder:text-slate-900/50 dark:placeholder:text-white/50 focus:outline-none focus:border-black dark:focus:border-white resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-2 uppercase">Portfolio Preferences</h3>
            <p className="font-inter text-xs text-slate-500 dark:text-white/60 mb-8 leading-relaxed">Select 3 unique preferences. A warning icon indicates the country is currently pending or allotted.</p>
            
            {dataLoading ? (
              <div className="flex flex-col items-center justify-center py-12 text-slate-500 dark:text-white/60 space-y-4">
                <div className="w-8 h-8 border-2 border-slate-300 dark:border-white/20 border-t-black dark:border-t-white rounded-full animate-spin" />
                <span className="font-inter text-xs tracking-widest uppercase">Loading options...</span>
              </div>
            ) : dataError ? (
              <div className="p-6 border border-red-500/50 bg-red-500/10 text-red-500 font-inter text-sm text-center">
                {dataError}
              </div>
            ) : (
              <div className="space-y-8">
                {[1, 2, 3].map((prefNum) => {
                  const commKey = `committee_pref_${prefNum}` as keyof typeof formData;
                  const countryKey = `country_pref_${prefNum}` as keyof typeof formData;
                  const selectedCommId = formData[commKey] as string;
                  const selectedCountryName = formData[countryKey] as string;
                  const availableCountries = selectedCommId ? getCountriesForComm(selectedCommId) : [];
                  const status = selectedCountryName && selectedCommId ? getCountryStatus(selectedCountryName, selectedCommId) : null;

                  return (
                    <div key={prefNum} className="p-6 border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-black">
                      <div className="font-podium text-sm text-slate-500 dark:text-white/60 mb-4 tracking-widest uppercase">Preference {prefNum}</div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={`committee_pref_${prefNum}`} className="sr-only">Committee Preference {prefNum}</label>
                          <select 
                            id={`committee_pref_${prefNum}`}
                            value={selectedCommId}
                            onChange={(e) => setFormData({...formData, [commKey]: e.target.value, [countryKey]: ""})}
                            className={`w-full bg-slate-100 dark:bg-white/5 border p-3 text-slate-900 dark:text-white font-inter text-sm appearance-none focus:outline-none focus:border-black dark:focus:border-white ${
                              fieldErrors[commKey] ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                            }`}
                            aria-describedby={fieldErrors[commKey] ? `${commKey}-error` : undefined}
                          >
                            <option value="" className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">Select Committee</option>
                            {committees.map(c => <option key={c.id} value={c.id} className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">{c.code} - {c.name}</option>)}
                          </select>
                          {fieldErrors[commKey] && <p id={`${commKey}-error`} className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors[commKey]}</p>}
                        </div>
                        
                        <div className="relative">
                          <label htmlFor={`country_pref_${prefNum}`} className="sr-only">Country Preference {prefNum}</label>
                          <select 
                            id={`country_pref_${prefNum}`}
                            value={selectedCountryName}
                            onChange={(e) => setFormData({...formData, [countryKey]: e.target.value})}
                            disabled={!selectedCommId}
                            className={`w-full bg-slate-100 dark:bg-white/5 border p-3 text-slate-900 dark:text-white font-inter text-sm appearance-none focus:outline-none focus:border-black dark:focus:border-white disabled:opacity-50 ${
                              fieldErrors[countryKey] ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                            }`}
                            aria-describedby={fieldErrors[countryKey] ? `${countryKey}-error` : undefined}
                          >
                            <option value="" className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">Select Country/Portfolio</option>
                            {availableCountries.map(c => (
                              <option key={c.id} value={c.country_name} className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">{c.country_name}</option>
                            ))}
                          </select>
                          {status && status !== 'available' && (
                            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-500" title={`Currently ${status}`} />
                          )}
                          {fieldErrors[countryKey] && <p id={`${countryKey}-error`} className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors[countryKey]}</p>}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 uppercase">Personal Details</h3>
            <div className="space-y-6">
              <div>
                <label htmlFor="delegate_name" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">Full Name</label>
                <input 
                  id="delegate_name"
                  type="text"
                  value={formData.delegate_name}
                  onChange={(e) => setFormData({...formData, delegate_name: e.target.value})}
                  onBlur={() => validateStep(4)}
                  className={`w-full bg-slate-50 dark:bg-black border p-4 text-slate-900 dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white ${
                    fieldErrors.delegate_name ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                  }`}
                  aria-describedby={fieldErrors.delegate_name ? 'name-error' : undefined}
                  required
                />
                {fieldErrors.delegate_name && <p id="name-error" className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors.delegate_name}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">Email Address</label>
                  <input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-slate-50 dark:bg-black border p-4 text-slate-900 dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white ${
                      fieldErrors.email ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                    }`}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                    required
                  />
                  {fieldErrors.email && <p id="email-error" className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">Phone Number</label>
                  <input 
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-slate-50 dark:bg-black border p-4 text-slate-900 dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white ${
                      fieldErrors.phone ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                    }`}
                    aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                    required
                  />
                  {fieldErrors.phone && <p id="phone-error" className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors.phone}</p>}
                </div>
              </div>
              {formData.type === 'school' && (
                <div className="animate-fade-in">
                  <label htmlFor="school_name" className="block font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 mb-3">School Name</label>
                  <input 
                    id="school_name"
                    type="text"
                    value={formData.school_name}
                    onChange={(e) => setFormData({...formData, school_name: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-slate-50 dark:bg-black border p-4 text-slate-900 dark:text-white font-inter focus:outline-none focus:border-black dark:focus:border-white ${
                      fieldErrors.school_name ? 'border-red-500' : 'border-slate-300 dark:border-white/20'
                    }`}
                    aria-describedby={fieldErrors.school_name ? 'school-error' : undefined}
                    required
                  />
                  {fieldErrors.school_name && <p id="school-error" className="text-red-500 text-xs mt-1 font-inter" role="alert">{fieldErrors.school_name}</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-8 uppercase">Review & Submit</h3>
            <div className="bg-slate-50/50 dark:bg-black border border-slate-200 dark:border-white/10 p-6 sm:p-8 space-y-6">
              
              <div className="grid grid-cols-2 gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
                <div>
                  <div className="text-[10px] tracking-widest text-slate-500 dark:text-white/60 uppercase mb-1">Delegate</div>
                  <div className="font-inter text-slate-900 dark:text-white font-medium">{formData.delegate_name || "—"}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest text-slate-500 dark:text-white/60 uppercase mb-1">Contact</div>
                  <div className="font-inter text-slate-900 dark:text-white text-sm">{formData.email || "—"}<br/>{formData.phone}</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] tracking-widest text-slate-500 dark:text-white/60 uppercase mb-4">Preferences</div>
                <div className="space-y-3 font-inter text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 dark:text-white/60">#1 {formData.country_pref_1 || "—"}</span>
                    <span className="text-slate-900 dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_1)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 dark:text-white/60">#2 {formData.country_pref_2 || "—"}</span>
                    <span className="text-slate-900 dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_2)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 dark:text-white/60">#3 {formData.country_pref_3 || "—"}</span>
                    <span className="text-slate-900 dark:text-white font-medium">{committees.find(c => c.id === formData.committee_pref_3)?.code || "—"}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 shrink-0 w-4 h-4 border-slate-300 dark:border-white/20 rounded bg-slate-50 dark:bg-black checked:bg-black dark:checked:bg-white checked:border-black dark:checked:border-white focus:ring-black dark:focus:ring-white transition-colors"
                  />
                  <span className="font-inter text-xs text-slate-500 dark:text-white/60 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-white/80 transition-colors">
                    [PLACEHOLDER CONSENT] I agree that KPSMUN may store my details for the purpose of conference registration and related communications.
                  </span>
                </label>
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
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-between">
          {step > 1 ? (
            <button 
              onClick={handlePrev}
              disabled={loading}
              className="px-6 py-3 font-inter text-xs tracking-widest uppercase text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50"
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
              disabled={loading || dataLoading || !!dataError || !formData.consent}
              className="flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 min-w-[200px]"
            >
              {loading && <div className="w-4 h-4 border-2 border-white/20 dark:border-slate-300 border-t-white dark:border-t-black rounded-full animate-spin" />}
              {loading ? "Submitting..." : "Confirm & Submit"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
