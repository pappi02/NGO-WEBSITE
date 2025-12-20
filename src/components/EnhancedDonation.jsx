import React, { useState, useEffect } from "react";

const EnhancedDonation = () => {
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

  const presetAmounts = [50, 100, 250, 500, 1000, 2500];
  const closeSuccessModal = () => setPaymentSuccess(null);

  // ✅ Close/Reset Form Handler
  const handleClose = () => {
    setDonationAmount("");
    setCurrency("KES");
    setIsRecurring(false);
    setDonorInfo({ name: "", email: "", message: "" });
  };

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-4 sm:mb-6">
          Make a Difference Today
        </h2>

        <form
          onSubmit={handleDonation}
          className="bg-white p-4 sm:p-6 rounded-xl shadow-lg space-y-4 sm:space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium">Full Name *</label>
            <input
              type="text"
              required
              value={donorInfo.name}
              onChange={(e) =>
                setDonorInfo({ ...donorInfo, name: e.target.value })
              }
              className="w-95% px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium">Email *</label>
            <input
              type="email"
              required
              value={donorInfo.email}
              onChange={(e) =>
                setDonorInfo({ ...donorInfo, email: e.target.value })
              }
              className="w-95% px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg"
            />
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium">Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-95% px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg"
            >
              <option value="USD">USD</option>
              <option value="KES">KES</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium">Amount *</label>
            <div className="grid grid-cols-6 sm:grid-cols-6 gap-2 sm:gap-3 mb-3 sm:mb-4 ">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDonationAmount(amt)}
                  className={`p-2 sm:p-3 rounded-lg border text-3 sm:text-2 ${
                    donationAmount === amt
                      ? "border-blue-600 bg-blue-100 text-blue-600"
                      : "border-gray-300"
                  }`}
                >
                  {currency} {amt}
                </button>
              ))}
            </div>
            <input
              type="number"
              required
              value={donationAmount}
              onChange={(e) => setDonationAmount(e.target.value)}
              className="w-95% px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg"
              placeholder="Enter custom amount"
            />
          </div>

          {/* Recurring */}
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
              id="recurring"
              className="h-4 w-4 mr-2"
            />
            <label htmlFor="recurring" className="text-sm">
              Make this a monthly recurring donation
            </label>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium">
              Message (Optional)
            </label>
            <textarea
              rows={3}
              value={donorInfo.message}
              onChange={(e) =>
                setDonorInfo({ ...donorInfo, message: e.target.value })
              }
              className="w-95% px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg"
              placeholder="Any message for us"
            ></textarea>
          </div>

          {/* Submit and Close Buttons */}
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isLoading || !donationAmount}
              className="flex-1 bg-blue-600 text-white py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              {isLoading
                ? "Processing..."
                : `Donate ${currency} ${donationAmount || ""}`}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 bg-gray-500 text-white py-2 sm:py-3 rounded-lg hover:bg-gray-600 transition duration-300"
            >
              Close
            </button>
          </div>
        </form>
      </div>

      {/* ✅ Payment Success Modal */}
      {paymentSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
            <div className="flex justify-center mb-4">
              <svg
                className="w-16 h-16 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
              </svg>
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
