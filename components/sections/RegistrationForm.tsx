"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Upload, AlertCircle, RefreshCw, FileText, Download, ShieldCheck, CreditCard } from "lucide-react";
import Link from "next/link";
import { formatINR, getFeeAmountINR } from "@/lib/config/pricing";

type Committee = { id: string; code: string; name: string };
type CountrySeat = { 
  id: string; 
  country_name: string; 
  status: string; 
  committee_id?: string; 
  committee?: { id: string; code: string; name: string }; 
  committees?: { id: string; code: string; name: string }; 
};

interface ConfirmedPaymentData {
  registrationId: string;
  delegateName: string;
  paymentId: string;
  orderId: string;
  amount: number;
  allotted: {
    country: string;
    committeeCode: string;
    committeeName: string;
  };
}

export function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Payment Flow States
  const [createdRegistrationId, setCreatedRegistrationId] = useState<string | null>(null);
  const [pendingOrderData, setPendingOrderData] = useState<any | null>(null);
  const [confirmedPayment, setConfirmedPayment] = useState<ConfirmedPaymentData | null>(null);

  // Screenshot Upload State
  const [uploadingProof, setUploadingProof] = useState(false);
  const [uploadedProofUrl, setUploadedProofUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dropdown Data
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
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

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Dynamically load Razorpay Checkout Script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Fetch committees and countries
  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const res = await fetch("/api/matrix");
        if (!res.ok) throw new Error("Failed to load options");
        const json = await res.json();
        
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

  const STEP_LABELS = [
    "", 
    "Registration Type", 
    "MUN Experience", 
    "Portfolio Preferences", 
    "Personal Details", 
    "Review & Payment"
  ];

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

  const handlePrev = () => { 
    setFieldErrors({}); 
    setStep((s) => Math.max(s - 1, 1)); 
  };

  // Launch Razorpay Payment Modal
  const launchRazorpay = (orderData: any, regId: string) => {
    if (typeof window === "undefined") return;

    if (orderData.isSimulated || !(window as any).Razorpay || !orderData.keyId) {
      // If Razorpay keys are not yet configured in environment or SDK not present, allow test verification
      setPendingOrderData({ ...orderData, regId, requiresSimulatedTrigger: true });
      return;
    }

    const options = {
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency || "INR",
      name: "KPSMUN 2026",
      description: `Delegate Registration Fee (${formData.type === 'school' ? 'School Delegation' : 'Individual Delegate'})`,
      order_id: orderData.orderId,
      prefill: {
        name: formData.delegate_name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: "#000000",
      },
      handler: async function (response: any) {
        setLoading(true);
        try {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              registrationId: regId,
              razorpay_order_id: response.razorpay_order_id || orderData.orderId,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              isSimulated: false,
            }),
          });

          const verifyJson = await verifyRes.json();
          if (!verifyRes.ok) throw new Error(verifyJson.error || "Payment verification failed");

          setConfirmedPayment(verifyJson);
          setPendingOrderData(null);
        } catch (vErr: any) {
          setError(vErr.message);
        } finally {
          setLoading(false);
        }
      },
      modal: {
        ondismiss: function () {
          setPendingOrderData({ ...orderData, regId });
        },
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.on("payment.failed", function (response: any) {
      setError(`Payment failed: ${response.error?.description || "Transaction declined"}`);
      setPendingOrderData({ ...orderData, regId });
    });
    rzp.open();
  };

  // Complete simulated test payment (for dev/demo when keys are not configured)
  const handleSimulatedPayment = async () => {
    if (!createdRegistrationId || !pendingOrderData) return;
    setLoading(true);
    setError(null);
    try {
      const verifyRes = await fetch("/api/razorpay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registrationId: createdRegistrationId,
          razorpay_order_id: pendingOrderData.orderId,
          razorpay_payment_id: `pay_sim_${Date.now()}`,
          razorpay_signature: "simulated_test_signature",
          isSimulated: true,
        }),
      });

      const verifyJson = await verifyRes.json();
      if (!verifyRes.ok) throw new Error(verifyJson.error || "Verification failed");

      setConfirmedPayment(verifyJson);
      setPendingOrderData(null);
    } catch (vErr: any) {
      setError(vErr.message);
    } finally {
      setLoading(false);
    }
  };

  // Main Submit Handler: Creates Registration & Initializes Razorpay Order
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Submit Registration Details to hold the seat
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Registration submission failed");

      const regId = json.registrationId;
      setCreatedRegistrationId(regId);

      // 2. Create Razorpay Payment Order
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationId: regId }),
      });

      const orderJson = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderJson.error || "Failed to initialize payment gateway");

      setPendingOrderData(orderJson);

      // 3. Launch Checkout Modal
      launchRazorpay(orderJson, regId);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Upload Payment Screenshot Handler
  const handleUploadScreenshot = async () => {
    if (!selectedFile || !confirmedPayment?.registrationId) return;

    setUploadingProof(true);
    setUploadError(null);

    const uploadFormData = new FormData();
    uploadFormData.append("file", selectedFile);
    uploadFormData.append("registrationId", confirmedPayment.registrationId);

    try {
      const uploadRes = await fetch("/api/upload/payment-proof", {
        method: "POST",
        body: uploadFormData,
      });

      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadJson.error || "Screenshot upload failed");

      setUploadedProofUrl(uploadJson.url);
    } catch (uErr: any) {
      setUploadError(uErr.message);
    } finally {
      setUploadingProof(false);
    }
  };

  // Country status helpers
  const getCountriesForComm = (commId: string) => countries.filter(c => (c.committee_id || c.committee?.id || c.committees?.id) === commId);
  const getCountryStatus = (cName: string, commId: string) => {
    const c = countries.find(c => c.country_name === cName && (c.committee_id || c.committee?.id || c.committees?.id) === commId);
    return c?.status || "unknown";
  };

  const calculatedFeeINR = getFeeAmountINR(formData.type);

  // =========================================================================
  // VIEW: PAYMENT CONFIRMED & SCREENSHOT ATTACHMENT
  // =========================================================================
  if (confirmedPayment) {
    return (
      <div className="border border-slate-200 dark:border-white/10 p-6 sm:p-12 max-w-3xl mx-auto bg-slate-100 dark:bg-white/5 animate-fade-in">
        
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 mb-4">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h3 className="font-podium text-3xl sm:text-4xl text-slate-900 dark:text-white uppercase mb-2">
            Payment & Allotment Confirmed
          </h3>
          <p className="font-inter text-sm text-slate-600 dark:text-white/70 max-w-md mx-auto">
            Your payment was successfully processed. Your committee and country portfolio are now officially allotted!
          </p>
        </div>

        {/* Allotment & Receipt Card */}
        <div className="bg-white dark:bg-black border border-slate-300 dark:border-white/20 p-6 sm:p-8 mb-8 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-white/10 pb-4">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-slate-500 dark:text-white/50 block">Official Allotment</span>
              <span className="font-podium text-xl sm:text-2xl text-slate-900 dark:text-white">
                {confirmedPayment.allotted?.committeeCode || "MUN"}: {confirmedPayment.allotted?.country || "Delegate Seat"}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold uppercase tracking-wider font-inter">
              <ShieldCheck className="w-3.5 h-3.5" /> Allotted
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-inter text-xs pt-2">
            <div>
              <span className="text-slate-500 dark:text-white/50 uppercase tracking-wider block mb-1">Delegate</span>
              <span className="font-semibold text-slate-900 dark:text-white">{confirmedPayment.delegateName || formData.delegate_name}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-white/50 uppercase tracking-wider block mb-1">Payment ID</span>
              <span className="font-mono text-slate-900 dark:text-white truncate block">{confirmedPayment.paymentId}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-white/50 uppercase tracking-wider block mb-1">Amount Paid</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatINR(confirmedPayment.amount || calculatedFeeINR)}</span>
            </div>
          </div>
        </div>

        {/* SCREENSHOT ATTACHMENT SECTION */}
        <div className="bg-slate-50 dark:bg-neutral-950 border-2 border-dashed border-slate-300 dark:border-white/20 p-6 sm:p-8 mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2 text-slate-900 dark:text-white">
            <Upload className="w-5 h-5 text-slate-700 dark:text-white/80" />
            <h4 className="font-podium text-lg uppercase">Attach Payment Screenshot / Receipt</h4>
          </div>
          <p className="font-inter text-xs text-slate-600 dark:text-white/60 mb-6 max-w-lg mx-auto">
            Please attach a screenshot of your UPI / NetBanking / Razorpay transaction confirmation for organizer verification and audit records.
          </p>

          {uploadedProofUrl ? (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-inter text-xs flex flex-col items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Payment proof screenshot successfully attached and saved with your registration!</span>
              <a 
                href={uploadedProofUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="underline font-semibold hover:opacity-80 mt-1"
              >
                View Uploaded Screenshot ↗
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
                id="payment-screenshot-input"
              />

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 border border-slate-300 dark:border-white/30 bg-white dark:bg-black font-inter text-xs uppercase tracking-wider font-semibold hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
                >
                  {selectedFile ? `Selected: ${selectedFile.name}` : "Choose Image / File"}
                </button>

                {selectedFile && (
                  <button
                    type="button"
                    onClick={handleUploadScreenshot}
                    disabled={uploadingProof}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black font-inter text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50"
                  >
                    {uploadingProof && <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white dark:border-t-black rounded-full animate-spin" />}
                    {uploadingProof ? "Uploading..." : "Upload & Save Proof"}
                  </button>
                )}
              </div>

              {uploadError && (
                <div className="p-3 border border-red-500/50 bg-red-500/10 text-red-500 font-inter text-xs max-w-md mx-auto">
                  {uploadError}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-300 dark:border-white/20 px-6 py-3 font-inter text-xs uppercase tracking-widest font-semibold hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
          >
            <Download className="w-4 h-4" /> Print / Save Receipt
          </button>
          
          <Link
            href="/guides"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 font-inter text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            <FileText className="w-4 h-4" /> Access Background Guides
          </Link>
        </div>

      </div>
    );
  }

  // =========================================================================
  // VIEW: PENDING PAYMENT / RETRY SCREEN
  // =========================================================================
  if (pendingOrderData && !confirmedPayment) {
    return (
      <div className="border border-slate-200 dark:border-white/10 p-8 sm:p-12 max-w-2xl mx-auto bg-slate-100 dark:bg-white/5 animate-fade-in text-center">
        <CreditCard className="w-12 h-12 text-slate-800 dark:text-white mx-auto mb-4" />
        <h3 className="font-podium text-2xl sm:text-3xl text-slate-900 dark:text-white uppercase mb-2">
          Complete Your Registration Payment
        </h3>
        <p className="font-inter text-xs text-slate-600 dark:text-white/70 mb-6 max-w-md mx-auto">
          Your seat preferences are temporarily locked. Complete the payment of <strong className="text-slate-900 dark:text-white">{formatINR(pendingOrderData.amountINR || calculatedFeeINR)}</strong> via Razorpay to confirm your allotment.
        </p>

        {pendingOrderData.requiresSimulatedTrigger ? (
          <div className="p-6 bg-slate-50 dark:bg-black border border-slate-300 dark:border-white/20 mb-6">
            <span className="font-inter text-[11px] uppercase tracking-wider text-slate-500 dark:text-white/60 block mb-3">
              [Development Test Mode Active]
            </span>
            <button
              onClick={handleSimulatedPayment}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 font-inter text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
            >
              {loading && <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white dark:border-t-black rounded-full animate-spin" />}
              Complete Test Payment & Confirm Allotment
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <button
              onClick={() => launchRazorpay(pendingOrderData, createdRegistrationId || "")}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 font-inter text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors min-w-[220px]"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Pay with Razorpay
            </button>
          </div>
        )}

        {error && (
          <div className="p-4 border border-red-500/50 bg-red-500/10 text-red-500 font-inter text-xs text-center mb-4">
            {error}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW: MULTI-STEP REGISTRATION FORM
  // =========================================================================
  return (
    <div className="max-w-3xl mx-auto border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 p-6 sm:p-10 lg:p-16">
      
      {/* Progress */}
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
        {/* STEP 1: Registration Type */}
        {step === 1 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-2 uppercase">Registration Type</h3>
            <p className="font-inter text-xs text-slate-500 dark:text-white/60 mb-8">Select your category to determine registration fee and delegation status.</p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {(["individual", "school"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-6 border text-left transition-all relative ${
                    formData.type === type 
                      ? 'border-black dark:border-white bg-slate-200/50 dark:bg-white/10' 
                      : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/30 hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-podium text-xl text-slate-900 dark:text-white uppercase">{type} Delegate</div>
                    <span className="font-inter font-bold text-xs bg-black/10 dark:bg-white/20 px-2 py-0.5 rounded text-slate-900 dark:text-white">
                      {formatINR(getFeeAmountINR(type))}
                    </span>
                  </div>
                  <div className="font-inter text-xs text-slate-500 dark:text-white/60 leading-relaxed">
                    {type === "individual" 
                      ? "Applying independently, not through a school or faculty advisor." 
                      : "Applying as part of a recognized school or institutional delegation."}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Experience */}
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

        {/* STEP 3: Preferences */}
        {step === 3 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-2 uppercase">Portfolio Preferences</h3>
            <p className="font-inter text-xs text-slate-500 dark:text-white/60 mb-8 leading-relaxed">
              Select 3 ranked preferences. Yellow dots indicate countries that are currently pending or allotted.
            </p>
            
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
                          >
                            <option value="" className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">Select Committee</option>
                            {committees.map(c => <option key={c.id} value={c.id} className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">{c.code} - {c.name}</option>)}
                          </select>
                          {fieldErrors[commKey] && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors[commKey]}</p>}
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
                          >
                            <option value="" className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">Select Country/Portfolio</option>
                            {availableCountries.map(c => (
                              <option key={c.id} value={c.country_name} className="bg-slate-50 dark:bg-neutral-900 text-slate-900 dark:text-white">{c.country_name}</option>
                            ))}
                          </select>
                          {status && status !== 'available' && (
                            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-amber-500" title={`Currently ${status}`} />
                          )}
                          {fieldErrors[countryKey] && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors[countryKey]}</p>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Personal Details */}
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
                  required
                />
                {fieldErrors.delegate_name && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors.delegate_name}</p>}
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
                    required
                  />
                  {fieldErrors.email && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors.email}</p>}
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
                    required
                  />
                  {fieldErrors.phone && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors.phone}</p>}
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
                    required
                  />
                  {fieldErrors.school_name && <p className="text-red-500 text-xs mt-1 font-inter">{fieldErrors.school_name}</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 5: Review & Payment */}
        {step === 5 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-slate-900 dark:text-white mb-2 uppercase">Review & Checkout</h3>
            <p className="font-inter text-xs text-slate-500 dark:text-white/60 mb-6">Review your registration details and proceed to secure Razorpay checkout.</p>
            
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
                <div className="text-[10px] tracking-widest text-slate-500 dark:text-white/60 uppercase mb-4">Ranked Preferences</div>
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

              {/* Fee Breakdown */}
              <div className="p-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex justify-between items-center">
                <div>
                  <span className="font-podium text-sm uppercase text-slate-900 dark:text-white block">Registration Fee</span>
                  <span className="font-inter text-[11px] text-slate-500 dark:text-white/50">{formData.type === 'school' ? 'School Delegation Rate' : 'Individual Delegate Rate'}</span>
                </div>
                <div className="font-podium text-2xl text-slate-900 dark:text-white">
                  {formatINR(calculatedFeeINR)}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-white/10">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 shrink-0 w-4 h-4 border-slate-300 dark:border-white/20 rounded bg-slate-50 dark:bg-black checked:bg-black dark:checked:bg-white checked:border-black dark:checked:border-white focus:ring-black dark:focus:ring-white transition-colors"
                  />
                  <span className="font-inter text-xs text-slate-500 dark:text-white/60 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-white/80 transition-colors">
                    I agree to the conference delegate code of conduct and confirm that all details provided are accurate.
                  </span>
                </label>
              </div>

              {error && (
                <div className="mt-4 p-4 border border-red-500/50 bg-red-500/10 text-red-500 font-inter text-xs text-center flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-between items-center">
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
              className="flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 font-inter text-xs tracking-widest uppercase font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 min-w-[220px]"
            >
              {loading && <div className="w-4 h-4 border-2 border-white/20 dark:border-slate-300 border-t-white dark:border-t-black rounded-full animate-spin" />}
              {loading ? "Processing..." : `Proceed to Pay ${formatINR(calculatedFeeINR)}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
