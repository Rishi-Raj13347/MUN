"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  CheckCircle2, 
  Upload, 
  AlertCircle, 
  RefreshCw, 
  FileText, 
  Download, 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  User, 
  Award, 
  Landmark, 
  Globe, 
  Mail, 
  Phone, 
  Building 
} from "lucide-react";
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

  // Form State (Single Unified Tier of ₹1,299)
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
    const scriptId = "razorpay-checkout-sdk";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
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
        const commList = Array.from(allCommittees.values());
        setCommittees(commList);
        setCountries(json.data || []);

        // Pre-fill preference 1 if navigated from matrix with ?committee=...&country=...
        if (typeof window !== "undefined") {
          const params = new URLSearchParams(window.location.search);
          const urlComm = params.get("committee");
          const urlCountry = params.get("country");
          if (urlComm || urlCountry) {
            const matchedComm = commList.find(
              c => c.id === urlComm || c.code.toLowerCase() === urlComm?.toLowerCase()
            );
            if (matchedComm) {
              setFormData(prev => ({
                ...prev,
                committee_pref_1: matchedComm.id,
                country_pref_1: urlCountry || prev.country_pref_1
              }));
            }
          }
        }
      } catch (err: any) {
        console.error("Failed to fetch dropdowns", err);
        setDataError(err.message || "Failed to load preferences. Please try again.");
      } finally {
        setDataLoading(false);
      }
    };
    fetchDropdowns();
  }, []);

  // 4 Accurate Step Definitions
  const STEPS = [
    { num: 1, label: "Personal Details", shortLabel: "Personal", icon: User },
    { num: 2, label: "Diplomatic Experience", shortLabel: "Experience", icon: Award },
    { num: 3, label: "Chamber Choices", shortLabel: "Preferences", icon: Landmark },
    { num: 4, label: "Review & Payment", shortLabel: "Payment", icon: CreditCard },
  ];

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    
    if (s === 1) {
      if (!formData.delegate_name.trim()) errs.delegate_name = "Name is required.";
      if (!formData.email.trim()) errs.email = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Enter a valid email address.";
      if (!formData.phone.trim()) errs.phone = "Phone number is required.";
      else if (!/^[\d\s+\-()]{7,15}$/.test(formData.phone)) errs.phone = "Enter a valid phone number.";
      if (!formData.school_name.trim()) errs.school_name = "School / College / Institution is required.";
    }
    
    if (s === 3) {
      if (!formData.committee_pref_1) errs.committee_pref_1 = "Select at least your first chamber preference.";
      if (!formData.country_pref_1 && formData.committee_pref_1) errs.country_pref_1 = "Select a portfolio for your first preference.";
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, 4));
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
      description: "Delegate Access Registration Fee (All-Inclusive)",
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

  const calculatedFeeINR = getFeeAmountINR();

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

        {/* Credentials Voucher */}
        <div className="p-6 bg-[#040814] border border-[#D4AF37]/30 shadow-inner mb-8 space-y-4">
          <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-3">
            <span className="font-inter text-xs text-[#94A3B8] uppercase tracking-wider">Registration Reference</span>
            <span className="font-mono text-xs text-[#F6E5A6] font-bold">{confirmedPayment.registrationId.slice(0, 13)}...</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div>
              <span className="font-inter text-[11px] text-[#94A3B8] uppercase tracking-wider block">Delegate Name</span>
              <span className="font-podium text-base text-[#FFFDF5] font-semibold">{confirmedPayment.delegateName}</span>
            </div>
            <div>
              <span className="font-inter text-[11px] text-[#94A3B8] uppercase tracking-wider block">Registration Fee Paid</span>
              <span className="font-podium text-base text-emerald-400 font-bold">{formatINR(confirmedPayment.amount)}</span>
            </div>
            <div>
              <span className="font-inter text-[11px] text-[#94A3B8] uppercase tracking-wider block">Allotted Chamber</span>
              <span className="font-podium text-base text-[#F6E5A6] font-semibold">{confirmedPayment.allotted.committeeCode} - {confirmedPayment.allotted.committeeName}</span>
            </div>
            <div>
              <span className="font-inter text-[11px] text-[#94A3B8] uppercase tracking-wider block">Allotted Portfolio</span>
              <span className="font-podium text-base text-[#FFFDF5] font-semibold">{confirmedPayment.allotted.country}</span>
            </div>
          </div>
        </div>

        {/* Optional Screenshot Upload */}
        <div className="p-6 bg-[#071022] border border-[#D4AF37]/20 mb-8 text-center">
          <h4 className="font-podium text-base text-[#F6E5A6] uppercase mb-1">Upload Payment / UPI Proof Receipt</h4>
          <p className="font-inter text-xs text-[#94A3B8] mb-4">Attach your UPI transaction screenshot or bank transfer receipt for verified audit records.</p>
          
          {uploadedProofUrl ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-950/60 border border-emerald-500/50 text-emerald-400 font-inter text-xs">
              <CheckCircle2 className="w-4 h-4" /> Proof Successfully Recorded
            </div>
          ) : (
            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp,application/pdf"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="hidden"
                id="payment-screenshot-input"
              />

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:w-auto px-5 py-2.5 border border-[#D4AF37]/40 bg-[#071022] font-inter text-xs uppercase tracking-wider font-semibold text-[#FFFDF5] hover:bg-[#D4AF37]/10 transition-colors max-w-xs truncate text-center"
                >
                  {selectedFile ? `Selected: ${selectedFile.name}` : "Choose Image / PDF"}
                </button>

                {selectedFile && (
                  <button
                    type="button"
                    onClick={handleUploadScreenshot}
                    disabled={uploadingProof}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] font-inter text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all disabled:opacity-50 text-center"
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
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D4AF37]/40 px-6 py-3 font-inter text-xs uppercase tracking-widest font-semibold text-[#FFFDF5] hover:bg-[#D4AF37]/10 transition-colors text-center"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" /> Print Receipt
          </button>
          
          <Link
            href="/guides"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 font-inter text-xs uppercase tracking-widest font-bold hover:brightness-110 transition-all text-center"
          >
            <FileText className="w-4 h-4 text-[#040814]" /> Access Study Guides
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
          <div className="p-6 bg-[#040814] border border-[#D4AF37]/30 mb-6 w-full">
            <span className="font-inter text-[11px] uppercase tracking-wider text-[#D4AF37] block mb-3">
              [Test / Sandbox Mode]
            </span>
            <button
              onClick={handleSimulatedPayment}
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-6 py-3 font-inter text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all text-center"
            >
              {loading && <div className="w-3.5 h-3.5 border-2 border-black/20 border-t-black rounded-full animate-spin" />}
              Complete Verification & Confirm Allotment
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 w-full sm:w-auto">
            <button
              onClick={() => launchRazorpay(pendingOrderData, createdRegistrationId || "")}
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all min-w-[220px] text-center"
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
  // VIEW: 4-STEP STREAMLINED FORM
  // =========================================================================
  return (
    <div className="max-w-3xl mx-auto border border-[#D4AF37]/30 bg-[#071022] p-6 sm:p-10 lg:p-12 shadow-2xl">
      
      {/* 4-Step Progress Indicator with Accurate Icons */}
      <div className="mb-10" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4} aria-label={`Step ${step} of 4: ${STEPS[step - 1].label}`}>
        <div className="flex items-center justify-between relative max-w-xl mx-auto px-4">
          {/* Background Connecting Track */}
          <div className="absolute left-6 right-6 top-5 -translate-y-1/2 h-0.5 bg-[#0E1E3F] -z-0" />
          {/* Active Fill Line */}
          <div 
            className="absolute left-6 top-5 -translate-y-1/2 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] -z-0 transition-all duration-500" 
            style={{ width: `calc(${((step - 1) / (STEPS.length - 1))} * (100% - 3rem))` }}
          />

          {STEPS.map((s) => {
            const Icon = s.icon;
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;

            return (
              <div key={s.num} className="flex flex-col items-center relative z-10">
                <button
                  type="button"
                  onClick={() => {
                    if (s.num < step) setStep(s.num);
                  }}
                  disabled={s.num > step}
                  className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] shadow-[0_0_20px_rgba(212,175,55,0.55)] ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#071022]"
                      : isCompleted
                      ? "bg-[#D4AF37]/20 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/30 cursor-pointer"
                      : "bg-[#040814] text-[#94A3B8]/60 border border-[#D4AF37]/30 cursor-not-allowed"
                  }`}
                  title={`${s.num}. ${s.label}`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isCurrent ? "text-[#040814]" : "text-[#D4AF37]"}`} />
                  )}
                </button>

                <div className="mt-2 text-center hidden sm:block">
                  <span className={`text-[10px] font-podium uppercase tracking-wider block font-semibold ${
                    isCurrent ? "text-[#F6E5A6]" : isCompleted ? "text-[#D4AF37]" : "text-[#94A3B8]/60"
                  }`}>
                    {s.shortLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-4 sm:mt-3 font-inter text-xs tracking-widest uppercase text-[#D4AF37]">
          Step {step} of 4: <span className="text-[#FFFDF5] font-semibold">{STEPS[step - 1].label}</span>
        </div>
      </div>

      <div className="min-h-[380px] flex flex-col">
        
        {/* STEP 1: Personal & Academic Details */}
        {step === 1 && (
          <div className="flex-1 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-podium text-2xl text-gold-gradient uppercase">Personal & Academic Details</h3>
            </div>
            <p className="font-inter text-xs text-[#94A3B8] mb-8">Enter your legal credentials for committee registration and official certification.</p>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="delegate_name" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Full Legal Name
                </label>
                <input 
                  id="delegate_name"
                  type="text"
                  placeholder="e.g. Advait Sharma"
                  value={formData.delegate_name}
                  onChange={(e) => setFormData({...formData, delegate_name: e.target.value})}
                  onBlur={() => validateStep(1)}
                  className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                    fieldErrors.delegate_name ? 'border-red-500' : 'border-[#D4AF37]/30'
                  }`}
                  required
                />
                {fieldErrors.delegate_name && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.delegate_name}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                    <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Email Address
                  </label>
                  <input 
                    id="email"
                    type="email"
                    placeholder="delegate@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    onBlur={() => validateStep(1)}
                    className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                      fieldErrors.email ? 'border-red-500' : 'border-[#D4AF37]/30'
                    }`}
                    required
                  />
                  {fieldErrors.email && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                    WhatsApp Phone Number
                  </label>
                  <input 
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    onBlur={() => validateStep(1)}
                    className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                      fieldErrors.phone ? 'border-red-500' : 'border-[#D4AF37]/30'
                    }`}
                    required
                  />
                  {fieldErrors.phone && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="school_name" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
                  School / College / Institution
                </label>
                <input 
                  id="school_name"
                  type="text"
                  placeholder="e.g. Krishna Public School, Raipur"
                  value={formData.school_name}
                  onChange={(e) => setFormData({...formData, school_name: e.target.value})}
                  onBlur={() => validateStep(1)}
                  className={`w-full bg-[#040814] border p-3.5 text-[#FFFDF5] font-inter text-sm focus:outline-none focus:border-[#D4AF37] ${
                    fieldErrors.school_name ? 'border-red-500' : 'border-[#D4AF37]/30'
                  }`}
                  required
                />
                {fieldErrors.school_name && <p className="text-red-400 text-xs mt-1 font-inter">{fieldErrors.school_name}</p>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Diplomatic Experience */}
        {step === 2 && (
          <div className="flex-1 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-podium text-2xl text-gold-gradient uppercase">Diplomatic Experience</h3>
            </div>
            <p className="font-inter text-xs text-[#94A3B8] mb-8">Helps our Executive Board calibrate committee rosters and crisis depth.</p>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="prior_conferences" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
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
                <label htmlFor="awards" className="flex items-center gap-2 font-inter text-xs tracking-widest uppercase text-[#D4AF37] mb-2 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Awards & Recognitions (Optional)
                </label>
                <textarea 
                  id="awards"
                  rows={4}
                  value={formData.awards_summary}
                  onChange={(e) => setFormData({...formData, awards_summary: e.target.value})}
                  placeholder="E.g., Best Delegate at National Conclave 2025, High Commendation, Special Mention..."
                  className="w-full bg-[#040814] border border-[#D4AF37]/30 p-3.5 text-[#FFFDF5] font-inter text-sm placeholder:text-[#94A3B8]/50 focus:outline-none focus:border-[#D4AF37] resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Preferences */}
        {step === 3 && (
          <div className="flex-1 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <Landmark className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-podium text-2xl text-gold-gradient uppercase">Chamber & Portfolio Choices</h3>
            </div>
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
                    <div key={prefNum} className="p-5 border border-[#D4AF37]/20 bg-[#040814] shadow-md">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-podium text-sm uppercase text-[#F6E5A6] font-semibold flex items-center gap-2">
                          <Landmark className="w-4 h-4 text-[#D4AF37]" />
                          Preference #{prefNum} {prefNum === 1 && <span className="text-[#D4AF37] text-xs font-normal">(Primary Choice)</span>}
                        </span>
                        {status && (
                          <span className={`text-[10px] tracking-widest uppercase px-2 py-0.5 border font-semibold ${
                            status === 'available' ? 'border-emerald-500 text-emerald-400 bg-emerald-950/60' :
                            status === 'pending' ? 'border-amber-500 text-amber-400 bg-amber-950/60' :
                            'border-blue-500 text-blue-400 bg-blue-950/60'
                          }`}>
                            Status: {status}
                          </span>
                        )}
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

        {/* STEP 4: Review & Payment */}
        {step === 4 && (
          <div className="flex-1 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-podium text-2xl text-gold-gradient uppercase">Review & Registration Summary</h3>
            </div>
            <p className="font-inter text-xs text-[#94A3B8] mb-6">Review your delegate application before proceeding to payment.</p>

            <div className="space-y-6">
              
              {/* Summary Cards */}
              <div className="grid sm:grid-cols-2 gap-4 p-5 bg-[#040814] border border-[#D4AF37]/25 shadow-md">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-[#D4AF37] uppercase mb-1 font-semibold">
                    <User className="w-3 h-3 text-[#D4AF37]" />
                    Delegate
                  </div>
                  <div className="font-podium text-lg text-[#FFFDF5]">{formData.delegate_name || "—"}</div>
                  <div className="font-inter text-xs text-[#94A3B8] mt-0.5">{formData.school_name || "—"}</div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-[#D4AF37] uppercase mb-1 font-semibold">
                    <Mail className="w-3 h-3 text-[#D4AF37]" />
                    Contact
                  </div>
                  <div className="font-inter text-[#CBD5E1] text-xs leading-relaxed">{formData.email || "—"}<br/>{formData.phone}</div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[10px] tracking-widest text-[#D4AF37] uppercase mb-3 font-semibold">
                  <Landmark className="w-3 h-3 text-[#D4AF37]" />
                  Ranked Chamber Choices
                </div>
                <div className="space-y-2.5 font-inter text-xs">
                  <div className="flex justify-between items-center p-2.5 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#1 {formData.country_pref_1 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_1)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#2 {formData.country_pref_2 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_2)?.code || "—"}</span>
                  </div>
                  <div className="flex justify-between items-center p-2.5 bg-[#071022] border border-[#D4AF37]/15">
                    <span className="text-[#CBD5E1]">#3 {formData.country_pref_3 || "—"}</span>
                    <span className="text-[#F6E5A6] font-semibold">{committees.find(c => c.id === formData.committee_pref_3)?.code || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Fee Breakdown */}
              <div className="p-5 bg-[#0A162F] border border-[#D4AF37]/40 flex justify-between items-center shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[#D4AF37]/40 bg-[#071022] flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="font-podium text-base uppercase text-[#FFFDF5] block">All-Inclusive Delegate Access Pass</span>
                    <span className="font-inter text-[11px] text-[#D4AF37]">Conference Pass, Luncheon, Delegate Kit & Credentials</span>
                  </div>
                </div>
                <div className="font-podium text-3xl text-gold-gradient font-bold">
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
        <div className="mt-10 pt-6 border-t border-[#D4AF37]/20 flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-4">
          {step > 1 ? (
            <button 
              onClick={handlePrev}
              disabled={loading}
              className="px-6 py-3 font-inter text-xs tracking-widest uppercase text-[#94A3B8] hover:text-[#FFFDF5] transition-colors disabled:opacity-50 text-center"
            >
              ← Back
            </button>
          ) : <div/>}

          {step < 4 ? (
            <button 
              onClick={handleNext}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-7 py-3.5 font-inter text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all shadow-md rounded-sm text-center"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              disabled={loading || dataLoading || !!dataError || !formData.consent}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#EABF43] text-[#040814] px-8 py-3.5 font-inter text-xs tracking-widest uppercase font-bold hover:brightness-110 transition-all disabled:opacity-50 min-w-[220px] shadow-[0_0_20px_rgba(212,175,55,0.3)] rounded-sm text-center"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4 text-[#040814]" />
              )}
              {loading ? "Processing..." : `Proceed to Pay ${formatINR(calculatedFeeINR)}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
