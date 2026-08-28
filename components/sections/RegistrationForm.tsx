"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Upload, AlertCircle, RefreshCw, FileText, Download, ShieldCheck, CreditCard, Sparkles } from "lucide-react";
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
    "Category Selection", 
    "Diplomatic Experience", 
    "Chamber & Portfolio Choices", 
    "Personal Details", 
    "Review & Payment"
  ];

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 3) {
      if (!formData.committee_pref_1) errs.committee_pref_1 = "Select at least your first chamber preference.";
      if (!formData.country_pref_1 && formData.committee_pref_1) errs.country_pref_1 = "Select a portfolio for your first preference.";
    }
    if (s === 4) {
      if (!formData.delegate_name.trim()) errs.delegate_name = "Name is required.";
      if (!formData.email.trim()) errs.email = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Enter a valid email address.";
      if (!formData.phone.trim()) errs.phone = "Phone number is required.";
      else if (!/^[\d\s+\-()]{7,15}$/.test(formData.phone)) errs.phone = "Enter a valid phone number.";
      if (formData.type === 'school' && !formData.school_name.trim()) errs.school_name = "Institution name is required for delegations.";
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
      setPendingOrderData({ ...orderData, regId, requiresSimulatedTrigger: true });
      return;
    }

    const options = {
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency || "INR",
      name: "Bharat Diplomacy Conclave 2026",
      description: `Delegate Registration Fee (${formData.type === 'school' ? 'Institutional Delegation' : 'Individual Delegate'})`,
      order_id: orderData.orderId,
      prefill: {
        name: formData.delegate_name,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: "#D4AF37",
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

  // Simulated test payment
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

  // Main Submit Handler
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
      if (!res.ok) throw new Error(json.error || "Registration submission failed");

      const regId = json.registrationId;
      setCreatedRegistrationId(regId);

      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationId: regId }),
      });

      const orderJson = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderJson.error || "Failed to initialize payment gateway");

      setPendingOrderData(orderJson);
      launchRazorpay(orderJson, regId);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Upload Screenshot Handler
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

  const getCountriesForComm = (commId: string) => countries.filter(c => (c.committee_id || c.committee?.id || c.committees?.id) === commId);
  const getCountryStatus = (cName: string, commId: string) => {
    const c = countries.find(c => c.country_name === cName && (c.committee_id || c.committee?.id || c.committees?.id) === commId);
    return c?.status || "unknown";
  };

  const calculatedFeeINR = getFeeAmountINR(formData.type);

  // =========================================================================
  // VIEW: PAYMENT CONFIRMED
  // =========================================================================
  if (confirmedPayment) {
    return (
      <div className="border border-[#D4AF37]/40 p-6 sm:p-12 max-w-3xl mx-auto bg-[#071022] shadow-2xl animate-fade-in text-[#E2E8F0]">
        
        {/* Success Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="relative w-20 h-20 rounded-full border-2 border-[#D4AF37] p-0.5 bg-[#040814] shadow-[0_0_25px_rgba(212,175,55,0.4)] overflow-hidden mb-4">
            <Image
              src="/media/logo.png"
              alt="Official Conclave Seal"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 border border-emerald-500 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <CheckCircle2 className="w-4 h-4" /> Official Allotment Confirmed
          </div>
          <h3 className="font-podium text-2xl sm:text-4xl text-gold-gradient uppercase mb-2">
            Payment & Allotment Confirmed
          </h3>
          <p className="font-inter text-sm text-[#CBD5E1] max-w-md mx-auto">
            Your application was successfully verified. Your chamber seat is now officially confirmed for Bharat Diplomacy Conclave 2026.
          </p>
        </div>

        {/* Allotment & Receipt Card */}
        <div className="bg-[#040814] border border-[#D4AF37]/30 p-6 sm:p-8 mb-8 space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-4">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-widest text-[#D4AF37] block">Official Portfolio Allotment</span>
              <span className="font-podium text-xl sm:text-2xl text-[#FFFDF5] mt-0.5 block">
                {confirmedPayment.allotted?.committeeCode || "CONCLAVE"}: {confirmedPayment.allotted?.country || "Delegate Seat"}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 text-emerald-300 border border-emerald-500 text-xs font-semibold uppercase tracking-wider font-inter">
              <ShieldCheck className="w-3.5 h-3.5" /> Allotted
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-inter text-xs pt-2">
            <div>
              <span className="text-[#94A3B8] uppercase tracking-wider block mb-1">Delegate</span>
              <span className="font-semibold text-[#FFFDF5]">{confirmedPayment.delegateName || formData.delegate_name}</span>
            </div>
            <div>
              <span className="text-[#94A3B8] uppercase tracking-wider block mb-1">Payment Reference</span>
              <span className="font-mono text-[#F6E5A6] truncate block">{confirmedPayment.paymentId}</span>
            </div>
            <div>
              <span className="text-[#94A3B8] uppercase tracking-wider block mb-1">Amount Paid</span>
              <span className="font-semibold text-emerald-400">{formatINR(confirmedPayment.amount || calculatedFeeINR)}</span>
            </div>
          </div>
        </div>

        {/* Screenshot Upload */}
        <div className="bg-[#0A162F] border-2 border-dashed border-[#D4AF37]/30 p-6 sm:p-8 mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#FFFDF5]">
            <Upload className="w-5 h-5 text-[#D4AF37]" />
            <h4 className="font-podium text-lg uppercase text-[#F6E5A6]">Attach Payment Screenshot / Receipt</h4>
          </div>
          <p className="font-inter text-xs text-[#94A3B8] mb-6 max-w-lg mx-auto">
            Attach a copy of your transaction receipt for Secretariat audit records and instant WhatsApp dispatch.
          </p>

          {uploadedProofUrl ? (
            <div className="p-4 bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 font-inter text-xs flex flex-col items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Payment proof attached and linked with your registration record!</span>
              <a 
                href={uploadedProofUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="underline text-[#D4AF37] font-semibold hover:opacity-80 mt-1"
              >
                View Uploaded Receipt ↗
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
                  className="px-5 py-2.5 border border-[#D4AF37]/40 bg-[#071022] font-inter text-xs uppercase tracking-wider font-semibold text-[#FFFDF5] hover:bg-[#D4AF37]/10 transition-colors"
                >
                  {selectedFile ? `Selected: ${selectedFile.name}` : "Choose Image / PDF"}
                </button>

                {selectedFile && (
                  <button
                    type="button"
                    onClick={handleUploadScreenshot}
                    disabled={uploadingProof}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] font-inter text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all disabled:opacity-50"
                  >
                    {uploadingProof && <div className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />}
                    {uploadingProof ? "Uploading..." : "Save Proof"}
                  </button>
                )}
              </div>

              {uploadError && (
                <div className="p-3 border border-red-500/50 bg-red-950/40 text-red-400 font-inter text-xs max-w-md mx-auto">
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D4AF37]/40 px-6 py-3 font-inter text-xs uppercase tracking-widest font-semibold text-[#FFFDF5] hover:bg-[#D4AF37]/10 transition-colors"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" /> Print Receipt
          </button>
          
          <Link
            href="/guides"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all"
          >
            <FileText className="w-4 h-4 text-[#040814]" /> Access Background Guides
          </Link>
        </div>

      </div>
    );
  }

  // =========================================================================
  // VIEW: PENDING PAYMENT RETRY
  // =========================================================================
  if (pendingOrderData && !confirmedPayment) {
    return (
      <div className="border border-[#D4AF37]/40 p-8 sm:p-12 max-w-2xl mx-auto bg-[#071022] shadow-2xl animate-fade-in text-center text-[#E2E8F0] flex flex-col items-center">
        <div className="relative w-16 h-16 rounded-full border border-[#D4AF37]/60 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.3)] mb-4">
          <Image
            src="/media/logo.png"
            alt="Official Conclave Seal"
            fill
            className="object-cover"
          />
        </div>
        <h3 className="font-podium text-2xl sm:text-3xl text-gold-gradient uppercase mb-2">
          Complete Registration Payment
        </h3>
        <p className="font-inter text-xs text-[#CBD5E1] mb-6 max-w-md mx-auto">
          Your seat preferences are temporarily locked. Complete payment of <strong className="text-[#F6E5A6]">{formatINR(pendingOrderData.amountINR || calculatedFeeINR)}</strong> to confirm your allotment.
        </p>

        {pendingOrderData.requiresSimulatedTrigger ? (
          <div className="p-6 bg-[#040814] border border-[#D4AF37]/30 mb-6">
            <span className="font-inter text-[11px] uppercase tracking-wider text-[#D4AF37] block mb-3">
              [Test / Sandbox Mode]
            </span>
            <button
              onClick={handleSimulatedPayment}
              disabled={loading}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 font-inter text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
            >
              {loading && <div className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />}
              Complete Verification & Confirm Allotment
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <button
              onClick={() => launchRazorpay(pendingOrderData, createdRegistrationId || "")}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all min-w-[220px]"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Pay via Razorpay
            </button>
          </div>
        )}

        {error && (
          <div className="p-4 border border-red-500/50 bg-red-950/40 text-red-400 font-inter text-xs text-center mb-4">
            {error}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW: 5-STEP FORM
  // =========================================================================
  return (
    <div className="max-w-3xl mx-auto border border-[#D4AF37]/30 bg-[#071022] p-6 sm:p-10 lg:p-12 shadow-2xl">
      
      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-4 relative" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={5} aria-label={`Step ${step} of 5: ${STEP_LABELS[step]}`}>
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-[#0E1E3F] -z-10" />
        {[1, 2, 3, 4, 5].map(num => (
          <div 
            key={num} 
            className={`w-8 h-8 flex items-center justify-center font-podium text-sm transition-all duration-300 rounded-full
              ${step >= num 
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] font-bold shadow-[0_0_12px_rgba(212,175,55,0.4)]' 
                : 'bg-[#040814] text-[#94A3B8] border border-[#D4AF37]/30'}`}
            aria-current={step === num ? 'step' : undefined}
          >
            {num}
          </div>
        ))}
      </div>
      <div className="text-center mb-10 font-inter text-xs tracking-widest uppercase text-[#D4AF37]">
        Step {step} of 5: {STEP_LABELS[step]}
      </div>

      <div className="min-h-[380px] flex flex-col">
        
        {/* STEP 1: Registration Type */}
        {step === 1 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-gold-gradient mb-2 uppercase">Select Registration Category</h3>
            <p className="font-inter text-xs text-[#94A3B8] mb-8">Choose individual delegate or institutional delegation pricing.</p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {(["individual", "school"] as const).map(type => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-6 border text-left transition-all relative ${
                    formData.type === type 
                      ? 'border-[#D4AF37] bg-[#0A162F] shadow-[0_0_20px_rgba(212,175,55,0.15)]' 
                      : 'border-[#D4AF37]/20 hover:border-[#D4AF37]/50 bg-[#040814]'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="font-podium text-lg text-[#FFFDF5] uppercase">
                      {type === "individual" ? "Individual Delegate" : "Institutional Delegation"}
                    </div>
                    <span className="font-podium font-bold text-xs bg-[#D4AF37]/20 text-[#F6E5A6] border border-[#D4AF37]/40 px-2 py-0.5 rounded">
                      {formatINR(getFeeAmountINR(type))}
                    </span>
                  </div>
                  <div className="font-inter text-xs text-[#94A3B8] leading-relaxed">
                    {type === "individual" 
                      ? "For independent students, scholars, and young professionals." 
                      : "For recognized school or college cohorts (10+ delegates)."}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Experience */}
        {step === 2 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-gold-gradient mb-2 uppercase">Diplomatic Experience</h3>
            <p className="font-inter text-xs text-[#94A3B8] mb-8">Helps our Executive Board calibrate committee rosters and crisis depth.</p>
            <div className="space-y-6">
              <div>
                <label htmlFor="prior_conferences" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  Prior Conferences Attended
                </label>
                <input 
                  id="prior_conferences"
                  type="number"
                  min="0"
                  value={formData.prior_conferences_count}
                  onChange={(e) => setFormData({...formData, prior_conferences_count: parseInt(e.target.value) || 0})}
                  className="w-full bg-[#040814] border border-[#D4AF37]/30 p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
              <div>
                <label htmlFor="awards" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  Awards & Recognitions (Optional)
                </label>
                <textarea 
                  id="awards"
                  rows={4}
                  value={formData.awards_summary}
                  onChange={(e) => setFormData({...formData, awards_summary: e.target.value})}
                  placeholder="E.g., Best Delegate at National Conclave 2025, High Commendation..."
                  className="w-full bg-[#040814] border border-[#D4AF37]/30 p-3.5 text-[#FFFDF5] font-inter text-sm placeholder:text-[#94A3B8]/50 focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Preferences */}
        {step === 3 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-gold-gradient mb-2 uppercase">Chamber & Portfolio Choices</h3>
            <p className="font-inter text-xs text-[#94A3B8] mb-8 leading-relaxed">
              Select 3 ranked preferences across NPA, GSC, SWR, UNGA, AIPPM, or IPC.
            </p>
            
            {dataLoading ? (
              <div className="flex flex-col items-center justify-center py-12 text-[#94A3B8] space-y-4">
                <div className="w-8 h-8 border-2 border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin" />
                <span className="font-inter text-xs tracking-widest uppercase">Loading chambers and portfolios...</span>
              </div>
            ) : dataError ? (
              <div className="p-6 border border-red-500/50 bg-red-950/40 text-red-400 font-inter text-sm text-center">
                {dataError}
              </div>
            ) : (
              <div className="space-y-6">
                {[1, 2, 3].map((prefNum) => {
                  const commKey = `committee_pref_${prefNum}` as keyof typeof formData;
                  const countryKey = `country_pref_${prefNum}` as keyof typeof formData;
                  const selectedCommId = formData[commKey] as string;
                  const selectedCountryName = formData[countryKey] as string;
                  const availableCountries = selectedCommId ? getCountriesForComm(selectedCommId) : [];
                  const status = selectedCountryName && selectedCommId ? getCountryStatus(selectedCountryName, selectedCommId) : null;

                  return (
                    <div key={prefNum} className="p-5 border border-[#D4AF37]/25 bg-[#040814]">
                      <div className="font-podium text-xs text-[#D4AF37] mb-3 tracking-widest uppercase font-semibold">
                        Preference #{prefNum}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor={`committee_pref_${prefNum}`} className="sr-only">Chamber Preference {prefNum}</label>
                          <select 
                            id={`committee_pref_${prefNum}`}
                            value={selectedCommId}
                            onChange={(e) => setFormData({...formData, [commKey]: e.target.value, [countryKey]: ""})}
                            className={`w-full bg-[#071022] border p-3 text-[#FFFDF5] font-inter text-xs appearance-none focus:outline-none focus:border-[#D4AF37] ${
                              fieldErrors[commKey] ? 'border-red-500' : 'border-[#D4AF37]/30'
                            }`}
                          >
                            <option value="" className="bg-[#071022] text-[#FFFDF5]">Select Chamber</option>
                            {committees.map(c => <option key={c.id} value={c.id} className="bg-[#071022] text-[#FFFDF5]">{c.code} - {c.name}</option>)}
                          </select>
                          {fieldErrors[commKey] && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors[commKey]}</p>}
                        </div>
                        
                        <div className="relative">
                          <label htmlFor={`country_pref_${prefNum}`} className="sr-only">Portfolio Preference {prefNum}</label>
                          <select 
                            id={`country_pref_${prefNum}`}
                            value={selectedCountryName}
                            onChange={(e) => setFormData({...formData, [countryKey]: e.target.value})}
                            disabled={!selectedCommId}
                            className={`w-full bg-[#071022] border p-3 text-[#FFFDF5] font-inter text-xs appearance-none focus:outline-none focus:border-[#D4AF37] disabled:opacity-50 ${
                              fieldErrors[countryKey] ? 'border-red-500' : 'border-[#D4AF37]/30'
                            }`}
                          >
                            <option value="" className="bg-[#071022] text-[#FFFDF5]">Select Country / Portfolio</option>
                            {availableCountries.map(c => (
                              <option key={c.id} value={c.country_name} className="bg-[#071022] text-[#FFFDF5]">{c.country_name}</option>
                            ))}
                          </select>
                          {status && status !== 'available' && (
                            <div className="absolute right-12 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-amber-400" title={`Currently ${status}`} />
                          )}
                          {fieldErrors[countryKey] && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors[countryKey]}</p>}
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
            <h3 className="font-podium text-2xl text-gold-gradient mb-8 uppercase">Personal & Contact Details</h3>
            <div className="space-y-6">
              <div>
                <label htmlFor="delegate_name" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  Full Legal Name
                </label>
                <input 
                  id="delegate_name"
                  type="text"
                  value={formData.delegate_name}
                  onChange={(e) => setFormData({...formData, delegate_name: e.target.value})}
                  onBlur={() => validateStep(4)}
                  className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                    fieldErrors.delegate_name ? 'border-red-500' : 'border-[#D4AF37]/30'
                  }`}
                  required
                />
                {fieldErrors.delegate_name && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.delegate_name}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                    Email Address
                  </label>
                  <input 
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                      fieldErrors.email ? 'border-red-500' : 'border-[#D4AF37]/30'
                    }`}
                    required
                  />
                  {fieldErrors.email && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                    WhatsApp Phone Number
                  </label>
                  <input 
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                      fieldErrors.phone ? 'border-red-500' : 'border-[#D4AF37]/30'
                    }`}
                    required
                  />
                  {fieldErrors.phone && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.phone}</p>}
                </div>
              </div>
              {formData.type === 'school' && (
                <div className="animate-fade-in">
                  <label htmlFor="school_name" className="block font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                    School / University Institution Name
                  </label>
                  <input 
                    id="school_name"
                    type="text"
                    value={formData.school_name}
                    onChange={(e) => setFormData({...formData, school_name: e.target.value})}
                    onBlur={() => validateStep(4)}
                    className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                      fieldErrors.school_name ? 'border-red-500' : 'border-[#D4AF37]/30'
                    }`}
                    required
                  />
                  {fieldErrors.school_name && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.school_name}</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 5: Review & Payment */}
        {step === 5 && (
          <div className="flex-1 animate-fade-in">
            <h3 className="font-podium text-2xl text-gold-gradient mb-2 uppercase">Review & Checkout</h3>
            <p className="font-inter text-xs text-[#94A3B8] mb-6">Review your registration details and proceed to secure checkout.</p>
            
            <div className="bg-[#040814] border border-[#D4AF37]/30 p-6 sm:p-8 space-y-6">
              
              <div className="grid grid-cols-2 gap-4 border-b border-[#D4AF37]/20 pb-6">
                <div>
                  <div className="text-[10px] tracking-widest text-[#D4AF37] uppercase mb-1">Delegate</div>
                  <div className="font-inter text-[#FFFDF5] font-semibold">{formData.delegate_name || "—"}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest text-[#D4AF37] uppercase mb-1">Contact</div>
                  <div className="font-inter text-[#CBD5E1] text-xs leading-relaxed">{formData.email || "—"}<br/>{formData.phone}</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] tracking-widest text-[#D4AF37] uppercase mb-4 font-semibold">Ranked Chamber Choices</div>
                <div className="space-y-3 font-inter text-xs">
                  <div className="flex justify-between items-center p-2 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#1 {formData.country_pref_1 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_1)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#2 {formData.country_pref_2 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_2)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#3 {formData.country_pref_3 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_3)?.code || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Fee Breakdown */}
              <div className="p-4 bg-[#0A162F] border border-[#D4AF37]/40 flex justify-between items-center">
                <div>
                  <span className="font-podium text-sm uppercase text-[#FFFDF5] block">Registration Fee</span>
                  <span className="font-inter text-[11px] text-[#D4AF37]">{formData.type === 'school' ? 'Institutional Cohort Rate' : 'Individual Delegate Rate'}</span>
                </div>
                <div className="font-podium text-2xl text-gold-gradient font-bold">
                  {formatINR(calculatedFeeINR)}
                </div>
              </div>

              <div className="pt-2 border-t border-[#D4AF37]/20">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="mt-1 shrink-0 w-4 h-4 border-[#D4AF37]/40 rounded bg-[#071022] checked:bg-[#D4AF37] checked:border-[#D4AF37] focus:ring-[#D4AF37] transition-colors"
                  />
                  <span className="font-inter text-xs text-[#94A3B8] leading-relaxed group-hover:text-[#CBD5E1] transition-colors">
                    I agree to the Conclave Code of Conduct and confirm that all details provided are accurate.
                  </span>
                </label>
              </div>

              {error && (
                <div className="mt-4 p-4 border border-red-500/50 bg-red-950/40 text-red-400 font-inter text-xs text-center flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Form Navigation Controls */}
        <div className="mt-10 pt-6 border-t border-[#D4AF37]/20 flex justify-between items-center">
          {step > 1 ? (
            <button 
              onClick={handlePrev}
              disabled={loading}
              className="px-6 py-3 font-inter text-xs tracking-widest uppercase text-[#94A3B8] hover:text-[#FFFDF5] transition-colors disabled:opacity-50"
            >
              Back
            </button>
          ) : <div/>}

          {step < 5 ? (
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-7 py-3.5 font-inter text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all shadow-md rounded-sm"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              disabled={loading || dataLoading || !!dataError || !formData.consent}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all disabled:opacity-50 min-w-[220px] shadow-[0_0_20px_rgba(212,175,55,0.3)] rounded-sm"
            >
              {loading && <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />}
              {loading ? "Processing..." : `Proceed to Pay ${formatINR(calculatedFeeINR)}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
