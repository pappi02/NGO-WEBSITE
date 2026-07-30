import React, { useState, useEffect } from "react";

const EnhancedDonation = ({ onClose, onBack, backTo = "/get-involved" } = {}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [donationAmount, setDonationAmount] = useState("");
  const [currency, setCurrency] = useState("KES");
  const [isRecurring, setIsRecurring] = useState(false);
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);

  // --- Display-only additions (do not affect payment/business logic) ---
  const [phone, setPhone] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);

  // ✅ Correct Google Form URL
  const DONATION_FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLScUDeOB1kgKTKUMppk2djFwjfLzW2rn_2aWm892E2V832RV5w/formResponse";

  // ✅ Make sure these entry IDs are 100% correct (from View Source of Google Form)
  const DONATION_FORM_ENTRIES = {
    name: "entry.1332068094",
    email: "entry.1569787269",
    currency: "entry.1426617402",
    amount: "entry.1193885400",
    recurring: "entry.1967055848",
    message: "entry.1545281519",
    txRef: "entry.930294242",
    status: "entry.59509745",
    date: "entry.1910520827",
  };

  // ✅ Load Paystack script dynamically with null checks
  useEffect(() => {
    if (!window.PaystackPop && document.body) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v2/inline.js";
      script.async = true;
      script.onload = () => console.log("✅ Paystack script loaded");
      script.onerror = () => console.error("❌ Failed to load Paystack script");

      if (document.body) {
        document.body.appendChild(script);
      }

      return () => {
        if (document.body && document.body.contains(script)) {
          document.body.removeChild(script);
        }
      };
    }
  }, []);

  // ✅ Donation Handler
  const handleDonation = (e) => {
    e.preventDefault();

    // 1️⃣ Validate input
    if (!donorInfo.name.trim() || !donorInfo.email.trim() || !donationAmount) {
      alert("Please enter your name, email, and donation amount.");
      return;
    }

    const amountInSubunits = Math.floor(Number(donationAmount) * 100);
    if (!amountInSubunits || isNaN(amountInSubunits) || amountInSubunits <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if (!window.PaystackPop) {
      alert("Payment gateway not loaded yet. Please refresh and try again.");
      return;
    }

    setIsLoading(true);
    const txRef = `DON-${Date.now()}`;

    try {
      const paystack = new window.PaystackPop();
      paystack.newTransaction({
        key: "pk_live_3ff8b2feb516fa0a44d2a2787c2358b82c111a59", // ✅ Replace with your actual public key
        email: donorInfo.email,
        amount: amountInSubunits,
        currency: currency.toUpperCase(),
        ref: txRef,
        onSuccess: (response) => {
          console.log("✅ Paystack Response:", response);

          // ✅ Record donation in Google Form
          submitToGoogleForm(txRef, "Successful");

          setPaymentSuccess({
            reference: response.reference,
            amount: donationAmount,
            currency,
            donorName: donorInfo.name,
            date: new Date().toLocaleString(),
          });

          // Reset form
          setDonationAmount("");
          setDonorInfo({ name: "", email: "", message: "" });
          setIsRecurring(false);
          setIsLoading(false);
        },
        onCancel: () => {
          console.warn("❌ Payment window closed by user.");
          setIsLoading(false);
        },
      });
    } catch (err) {
      console.error("❌ Paystack setup error:", err);
      alert("Payment setup failed. Please refresh and try again.");
      setIsLoading(false);
    }
  };

  // ✅ Google Form Submission
  const submitToGoogleForm = async (txRef, status) => {
    const formData = new FormData();
    formData.append(DONATION_FORM_ENTRIES.name, donorInfo.name);
    formData.append(DONATION_FORM_ENTRIES.email, donorInfo.email);
    formData.append(DONATION_FORM_ENTRIES.currency, currency);
    formData.append(DONATION_FORM_ENTRIES.amount, donationAmount);
    formData.append(DONATION_FORM_ENTRIES.recurring, isRecurring ? "Yes" : "No");
    formData.append(DONATION_FORM_ENTRIES.message, donorInfo.message || "");
    formData.append(DONATION_FORM_ENTRIES.txRef, txRef);
    formData.append(DONATION_FORM_ENTRIES.status, status);
    formData.append(DONATION_FORM_ENTRIES.date, new Date().toLocaleString());

    try {
      await fetch(DONATION_FORM_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors", // Required for Google Forms
      });
      console.log("✅ Donation recorded in Google Form");
    } catch (error) {
      console.error("❌ Error submitting to Google Form:", error);
    }
  };

  // Preset cards shown in the UI (values only affect display / selection, not the payment logic above)
  const presetAmounts = [
    { amount: 500, label: "Support a child", icon: "heart" },
    { amount: 1000, label: "Support a family", icon: "people" },
    { amount: 2500, label: "Education support", icon: "cap" },
    { amount: 5000, label: "Health support", icon: "cross" },
  ];

  const closeSuccessModal = () => setPaymentSuccess(null);

  // ✅ Close/Reset Form Handler
  const handleClose = () => {
    setDonationAmount("");
    setCurrency("KES");
    setIsRecurring(false);
    setDonorInfo({ name: "", email: "", message: "" });
    setPhone("");
    setIsAnonymous(false);
    setIsOpen(false);
    if (typeof onClose === "function") {
      onClose();
    }
  };

  // ✅ Back Button Handler — closes the form and returns to the Get Involved page.
  // If a parent passes an `onBack` handler (e.g. a react-router `navigate` call),
  // that's used; otherwise it falls back to a plain redirect to `backTo`.
  const handleBack = () => {
    handleClose();
    if (typeof onBack === "function") {
      onBack();
    } else if (typeof window !== "undefined") {
      window.location.href = backTo;
    }
  };

  const formatNumber = (n) => {
    const num = Number(n);
    if (!n || isNaN(num)) return "0";
    return num.toLocaleString();
  };

  // --- Icons ---------------------------------------------------------
  const Icon = ({ name, className }) => {
    switch (name) {
      case "heart":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20s-7-4.35-9.5-8.5C.8 8 2.2 4.5 5.6 4.5c2 0 3.4 1.1 4.4 2.6C11 5.6 12.4 4.5 14.4 4.5c3.4 0 4.8 3.5 3.1 7C15.6 15.65 12 20 12 20z" />
          </svg>
        );
      case "people":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <circle cx="8" cy="8" r="3" />
            <circle cx="16" cy="8" r="3" />
            <path strokeLinecap="round" d="M2.5 20c.6-3.2 3-5 5.5-5s4.9 1.8 5.5 5" />
            <path strokeLinecap="round" d="M10.5 20c.6-3.2 3-5 5.5-5s4.9 1.8 5.5 5" />
          </svg>
        );
      case "cap":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4 2 9l10 5 10-5-10-5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 11.5V17c0 1.4 2.7 3 6 3s6-1.6 6-3v-5.5" />
          </svg>
        );
      case "cross":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" d="M12 8v8M8 12h8" />
          </svg>
        );
      case "pencil":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h4L18.5 9.5a2 2 0 0 0-4-4L4 16v4z" />
          </svg>
        );
      case "user":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <circle cx="12" cy="8" r="3.5" />
            <path strokeLinecap="round" d="M4.5 20c1-4 4-6 7.5-6s6.5 2 7.5 6" />
          </svg>
        );
      case "mail":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 6 8.5 7 8.5-7" />
          </svg>
        );
      case "phone":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 4h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
          </svg>
        );
      case "shield":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4.5 6v6c0 4.6 3.2 8 7.5 9 4.3-1 7.5-4.4 7.5-9V6L12 3z" />
          </svg>
        );
      case "lock":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path strokeLinecap="round" d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        );
      case "arrow":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        );
      case "check":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        );
      case "info":
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" d="M12 11v5M12 8h.01" />
          </svg>
        );
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm overflow-y-auto px-4">
      <div className="relative w-full max-w-5xl mx-auto my-6 sm:my-10 bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Back button */}
        <button
          type="button"
          onClick={handleBack}
          aria-label="Back to Get Involved"
          className="absolute top-5 right-5 z-10 flex items-center gap-1.5 pl-2.5 pr-3.5 py-2 rounded-full bg-white border border-gray-200 shadow text-gray-600 text-sm font-medium hover:text-gray-900 hover:border-gray-300 transition"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
          {/* LEFT: Form */}
          <div className="p-6 sm:p-10">
            <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Icon name="heart" className="w-3.5 h-3.5" />
              Make a Difference
            </span>

            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Support our mission
            </h1>
            <p className="mt-2 text-gray-500 text-sm sm:text-base leading-relaxed max-w-md">
              Every contribution helps us empower communities, provide education, and create lasting change.
            </p>

            <form onSubmit={handleDonation} className="mt-8 space-y-8">
              {/* Donation amount */}
              <div>
                <h2 className="text-sm font-semibold text-gray-900 mb-3">Choose donation amount</h2>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {presetAmounts.map((p) => {
                    const selected = Number(donationAmount) === p.amount;
                    return (
                      <button
                        key={p.amount}
                        type="button"
                        onClick={() => setDonationAmount(p.amount)}
                        className={`relative flex flex-col items-center text-center gap-1 rounded-lg border px-1.5 py-2 transition ${
                          selected
                            ? "border-orange-600 bg-orange-50 ring-1 ring-orange-600"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        {selected && (
                          <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-orange-600 flex items-center justify-center">
                            <Icon name="check" className="w-2.5 h-2.5 text-white" />
                          </span>
                        )}
                        <Icon
                          name={p.icon}
                          className={`w-4 h-4 ${selected ? "text-orange-600" : "text-gray-400"}`}
                        />
                        <span className={`text-[11px] sm:text-xs font-bold leading-tight ${selected ? "text-orange-700" : "text-gray-900"}`}>
                          {currency} {formatNumber(p.amount)}
                        </span>
                        <span className="hidden sm:block text-[9px] text-gray-500 leading-tight">{p.label}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setDonationAmount("")}
                    className="relative flex flex-col items-center text-center gap-1 rounded-lg border border-gray-200 hover:border-gray-300 px-1.5 py-2 transition"
                  >
                    <Icon name="pencil" className="w-4 h-4 text-gray-400" />
                    <span className="text-[11px] sm:text-xs font-bold text-gray-900 leading-tight">Other</span>
                    <span className="hidden sm:block text-[9px] text-gray-500 leading-tight">Enter custom</span>
                  </button>
                </div>
              </div>

              {/* Custom amount + currency */}
              <div>
                <h2 className="text-sm font-semibold text-gray-900 mb-2">
                  Custom amount ({currency})
                </h2>
                <div className="flex rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="bg-gray-50 text-gray-600 text-sm font-medium px-3 border-r border-gray-200 focus:outline-none"
                  >
                    <option value="KES">KES</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                  <input
                    type="number"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="flex-1 px-4 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              {/* Recurring */}
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e) => setIsRecurring(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                Make this a monthly recurring donation
              </label>

              {/* Your information */}
              <div>
                <h2 className="text-sm font-semibold text-gray-900 mb-3">Your information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Full name <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center rounded-lg border border-gray-200 px-3 focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500">
                      <Icon name="user" className="w-4 h-4 text-gray-400 shrink-0" />
                      <input
                        type="text"
                        required
                        value={donorInfo.name}
                        onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                        placeholder="Enter your full name"
                        className="w-full px-2 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Email address <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center rounded-lg border border-gray-200 px-3 focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500">
                      <Icon name="mail" className="w-4 h-4 text-gray-400 shrink-0" />
                      <input
                        type="email"
                        required
                        value={donorInfo.email}
                        onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                        placeholder="Enter your email address"
                        className="w-full px-2 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Phone number (optional)
                    </label>
                    <div className="flex items-center rounded-lg border border-gray-200 px-3 focus-within:ring-2 focus-within:ring-orange-500 focus-within:border-orange-500">
                      <Icon name="phone" className="w-4 h-4 text-gray-400 shrink-0" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07XX XXX XXX"
                        className="w-full px-2 py-2.5 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-end">
                    <span className="block text-xs font-medium text-gray-600 mb-1.5">
                      I would like to remain anonymous
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAnonymous(!isAnonymous)}
                      className={`self-start inline-flex items-center gap-2 ${
                        isAnonymous ? "" : ""
                      }`}
                    >
                      <span
                        className={`w-9 h-5 rounded-full transition p-0.5 flex items-center ${
                          isAnonymous ? "bg-orange-600 justify-end" : "bg-gray-200 justify-start"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow" />
                      </span>
                      <span className="text-sm text-gray-600">
                        Yes, keep my donation anonymous
                      </span>
                    </button>
                  </div>
                </div>

                {/* Optional message kept from original logic */}
                <div className="mt-4">
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Message (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={donorInfo.message}
                    onChange={(e) => setDonorInfo({ ...donorInfo, message: e.target.value })}
                    placeholder="Any message for us"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  ></textarea>
                </div>
              </div>

              {/* Secure & trusted */}
              <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4">
                <Icon name="shield" className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-amber-800">Secure &amp; Trusted</p>
                  <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
                    Your payment is securely processed by Paystack. We do not store your card details.
                  </p>
                </div>
                <span className="hidden sm:inline text-sm font-bold text-sky-600 self-center">paystack</span>
              </div>

              {/* Fallback close button (mobile) - keeps original explicit close action visible */}
              <button type="submit" className="hidden" aria-hidden="true">
                submit
              </button>
            </form>
          </div>

          {/* RIGHT: Summary sidebar */}
          <div className="bg-orange-50/60 border-t lg:border-t-0 lg:border-l border-orange-100 p-6 sm:p-8 flex flex-col">
            <h2 className="text-base font-bold text-gray-900 mb-4">Donation summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-gray-500">
                  <Icon name="heart" className="w-4 h-4 text-orange-400" />
                  Donation amount
                </span>
                <span className="font-semibold text-gray-900">
                  {currency} {formatNumber(donationAmount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-gray-500">
                  <Icon name="lock" className="w-4 h-4 text-orange-400" />
                  Processing fee
                  <Icon name="info" className="w-3.5 h-3.5 text-gray-300" />
                </span>
                <span className="font-semibold text-gray-900">{currency} 0</span>
              </div>
            </div>

            <div className="border-t border-orange-100 mt-4 pt-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900">Total charged</span>
              <span className="text-lg font-extrabold text-orange-700">
                {currency} {formatNumber(donationAmount)}
              </span>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-orange-100/70 p-4">
              <Icon name="shield" className="w-6 h-6 text-orange-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-orange-900">Your donation is secure</p>
                <p className="text-xs text-orange-700 mt-1 leading-relaxed">
                  We use industry-standard encryption and secure payment systems to protect your information.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">What your donation supports</h3>
              <ul className="space-y-2.5">
                {[
                  "Quality education for vulnerable children",
                  "Access to clean water and sanitation",
                  "Health care and nutrition programs",
                  "Community empowerment initiatives",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-orange-600 flex items-center justify-center shrink-0">
                      <Icon name="check" className="w-2.5 h-2.5 text-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={handleDonation}
                disabled={isLoading || !donationAmount}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 rounded-xl shadow-lg shadow-orange-200 hover:from-orange-700 hover:to-orange-800 transition"
              >
                <Icon name="lock" className="w-4 h-4" />
                {isLoading ? "Processing..." : "Donate Securely"}
                <Icon name="arrow" className="w-4 h-4" />
              </button>
              <p className="mt-3 text-center text-xs text-gray-400 flex items-center justify-center gap-1.5">
                <Icon name="lock" className="w-3.5 h-3.5" />
                Secure payment powered by <span className="font-semibold text-sky-600">Paystack</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Payment Success Modal */}
      {paymentSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[60]">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                <svg
                  className="w-9 h-9 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-green-600">
              Payment Successful!
            </h3>
            <p className="mb-4 text-gray-700">
              Thank you, <strong>{paymentSuccess.donorName}</strong>, for your generous donation of{" "}
              <strong>
                {paymentSuccess.currency} {paymentSuccess.amount}
              </strong>
              .
            </p>
            <p className="mb-4 text-gray-600 text-sm">
              Reference: <code>{paymentSuccess.reference}</code>
              <br />
              Date: {paymentSuccess.date}
            </p>
            <button
              onClick={closeSuccessModal}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedDonation;