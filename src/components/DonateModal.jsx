import React, { useState } from 'react';
// 1. Import your local QR image here
import trialQrImage from '../assets/trial-qr.jpeg';

export default function DonateModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    job: '',
    phone: '',
    email: '',
    address: '',
    amount: '1000',
    customAmount: '',
    transactionId: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const resetAndClose = () => {
    setStep(1);
    setFormData({
      name: '',
      dob: '',
      job: '',
      phone: '',
      email: '',
      address: '',
      amount: '1000',
      customAmount: '',
      transactionId: ''
    });
    onClose();
  };

  const effectiveAmount = formData.amount === 'custom' ? formData.customAmount : formData.amount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="bg-white rounded-sm shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b-4 border-[#f37847]">
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wide">
              {step === 1 && "Make a Donation"}
              {step === 2 && "Scan QR & Complete Payment"}
              {step === 3 && "Donation Submitted"}
            </h3>
            <p className="text-xs text-slate-400">Vishwa Gnani Trust Official Donation Portal</p>
          </div>
          <button
            onClick={resetAndClose}
            className="text-slate-400 hover:text-white text-2xl font-bold leading-none"
          >
            &times;
          </button>
        </div>

        {/* Progress Tracker Bar */}
        <div className="bg-slate-100 border-b border-slate-200 px-6 py-3 flex items-center justify-between text-xs font-bold">
          <span className={step >= 1 ? "text-[#f37847]" : "text-slate-400"}>1. BASIC DETAILS</span>
          <span className="text-slate-300">›</span>
          <span className={step >= 2 ? "text-[#f37847]" : "text-slate-400"}>2. QR PAYMENT</span>
          <span className="text-slate-300">›</span>
          <span className={step === 3 ? "text-[#00b4a2]" : "text-slate-400"}>3. CONFIRMATION</span>
        </div>

        {/* STEP 1: BASIC DETAILS FORM */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
                Select Donation Amount (₹)
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {['500', '1000', '2500', '5000'].map((amt) => (
                  <button
                    type="button"
                    key={amt}
                    onClick={() => setFormData({ ...formData, amount: amt, customAmount: '' })}
                    className={`py-2 text-xs font-bold border transition-colors ${
                      formData.amount === amt
                        ? 'bg-[#f37847] text-white border-[#f37847]'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Or Enter Custom Amount (₹)"
                value={formData.customAmount}
                onChange={(e) => setFormData({ ...formData, amount: 'custom', customAmount: e.target.value })}
                className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dob"
                  required
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Job / Profession *
                </label>
                <input
                  type="text"
                  name="job"
                  required
                  value={formData.job}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer / Business"
                  className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +91 9876543210"
                  className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. rahul@example.com"
                className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Full Residential Address *
              </label>
              <textarea
                name="address"
                required
                rows="2"
                value={formData.address}
                onChange={handleChange}
                placeholder="House No, Street, City, State, Pincode"
                className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
              ></textarea>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="bg-[#f37847] hover:bg-[#e06534] text-white text-xs font-bold uppercase tracking-wider px-8 py-3 rounded-sm shadow transition-colors"
              >
                Proceed To Payment (₹{effectiveAmount || '0'}) →
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: DISPLAY IMPORTED QR CODE */}
        {step === 2 && (
          <form onSubmit={handlePaymentSubmit} className="p-6 space-y-6 text-center">
            <div className="bg-amber-50 border border-amber-200 p-3 rounded text-xs text-amber-900 font-medium">
              Contributing <strong className="text-[#f37847]">₹{effectiveAmount}</strong> as <strong>{formData.name}</strong>
            </div>

            <div className="flex flex-col items-center justify-center space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Official Payment QR Code (Trial)
              </span>
              
              {/* Render imported asset */}
              <div className="p-2 bg-white border border-slate-200 rounded-md shadow-md max-w-[240px]">
                <img
                  src={trialQrImage}
                  alt="Shivam Purbey QR Code"
                  className="w-full h-auto object-contain rounded"
                />
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-700">
                  UPI ID: <span className="text-[#00b4a2] underline select-all">shivampurbey72@oksbi</span>
                </p>
                <p className="text-[11px] text-slate-500">Scan to pay with any UPI app</p>
              </div>
            </div>

            <div className="text-left border-t border-slate-200 pt-4">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Transaction Ref / UTR Number (Optional)
              </label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                placeholder="12-digit UTR / UPI Ref ID after payment"
                className="w-full text-xs px-3 py-2 border border-slate-300 focus:outline-none focus:border-[#f37847]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 uppercase tracking-wider"
              >
                ← Edit Details
              </button>
              <button
                type="submit"
                className="bg-[#00b4a2] hover:bg-[#009b8c] text-white text-xs font-bold uppercase tracking-wider px-8 py-3 rounded-sm shadow transition-colors"
              >
                I Have Completed Payment ✓
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: SUCCESS CONFIRMATION */}
        {step === 3 && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-teal-100 text-[#00b4a2] rounded-full flex items-center justify-center mx-auto text-3xl font-bold shadow-inner">
              ✓
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight">
                Payment Submitted Successfully!
              </h4>
              <p className="text-sm font-semibold text-[#f37847]">
                Within 3 days our organisation will contact you.
              </p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto bg-slate-50 p-4 border border-slate-200 rounded">
              Thank you, <strong>{formData.name}</strong>, for supporting Vishwa Gnani Trust. Your contribution of <strong>₹{effectiveAmount}</strong> directly fuels our community programs. An official receipt will be sent to <strong>{formData.email}</strong> after verification.
            </p>

            <button
              onClick={resetAndClose}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider px-8 py-3 rounded-sm transition-colors"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
}