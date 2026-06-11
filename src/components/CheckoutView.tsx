import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, ArrowLeft, CreditCard, Landmark, Truck, CheckCircle2, 
  Wallet, Sparkles, Building, AlertCircle
} from 'lucide-react';

interface CheckoutViewProps {
  totalAmount: number;
  discount: number;
  attachedPrescription: string | null;
  onPlaceOrder: (orderDetails: any) => void;
  onNavigateBack: () => void;
}

export default function CheckoutView({ 
  totalAmount, 
  discount, 
  attachedPrescription, 
  onPlaceOrder, 
  onNavigateBack 
}: CheckoutViewProps) {
  
  // Shipping Form states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zipCode, setZipCode] = useState('');

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'UPI' | 'COD'>('CARD');
  
  // Card input states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [formError, setFormError] = useState('');

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName || !phone || !addressLine || !city || !stateName || !zipCode) {
      setFormError('Please complete all shipment fields prior to security payment authorization.');
      return;
    }

    if (paymentMethod === 'CARD' && (!cardNumber || !expiry || !cvv)) {
      setFormError('Please key in valid credit/debit card credentials to conduct processing.');
      return;
    }

    const orderMeta = {
      fullName,
      phone,
      addressLine,
      city,
      stateName,
      zipCode,
      paymentMethod,
      totalAmount,
      discount,
      attachedPrescription,
      orderId: `MP-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString()
    };

    onPlaceOrder(orderMeta);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" id="checkout-workspace">
      
      {/* Return Navigation */}
      <button 
        onClick={onNavigateBack}
        className="mb-4 hover:cursor-pointer text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1 transition"
      >
        <ArrowLeft className="h-4 w-4" /> Go back to cart revisions
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Forms */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handlePaymentSubmit} className="space-y-6">
            
            {/* Shipment details card */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-50">
                <Truck className="h-4 w-4 text-blue-600" /> 1. Courier Delivery Address
              </h3>

              <div className="grid sm:grid-cols-2 gap-4 text-xs font-medium">
                <div className="space-y-1">
                  <label className="text-slate-400 block uppercase text-[10px] font-bold">Recipient Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe, M.D."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 block uppercase text-[10px] font-bold">In-Service Contact Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-slate-400 block uppercase text-[10px] font-bold">Street Address / Apartment</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 742 Evergreen Terrace, Appt 4B"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 sm:col-span-2">
                  <div className="space-y-1">
                    <label className="text-slate-400 block uppercase text-[10px] font-bold">City</label>
                    <input
                      type="text"
                      required
                      placeholder="Springfield"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-slate-400 block uppercase text-[10px] font-bold">State</label>
                    <input
                      type="text"
                      required
                      placeholder="Illinois"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 block uppercase text-[10px] font-bold">ZIP Area Code</label>
                    <input
                      type="text"
                      required
                      placeholder="62704"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment gateways selection */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5 pb-2 border-b border-slate-50">
                <CreditCard className="h-4 w-4 text-blue-600" /> 2. Safe Payment Gateway
              </h3>

              <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('CARD')}
                  className={`p-3 border rounded-xl hover:cursor-pointer flex flex-col items-center gap-1.5 transition ${
                    paymentMethod === 'CARD' ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="h-4 w-4" /> Credit Card
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-3 border rounded-xl hover:cursor-pointer flex flex-col items-center gap-1.5 transition ${
                    paymentMethod === 'UPI' ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Wallet className="h-4 w-4" /> Inst UPI
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 border rounded-xl hover:cursor-pointer flex flex-col items-center gap-1.5 transition ${
                    paymentMethod === 'COD' ? 'border-blue-500 bg-blue-50/50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Building className="h-4 w-4" /> Pay on Delivery
                </button>
              </div>

              {/* CARD DETAILS FORM */}
              {paymentMethod === 'CARD' && (
                <div className="p-4 bg-slate-50/60 border border-slate-100/80 rounded-xl grid grid-cols-4 gap-3 text-xs font-medium">
                  <div className="col-span-4 space-y-1">
                    <label className="text-slate-400 block uppercase text-[9px] font-bold">16-Digit Card Number</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                    />
                  </div>

                  <div className="col-span-2 space-y-1">
                    <label className="text-slate-400 block uppercase text-[9px] font-bold">Expiry Code</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 font-mono"
                    />
                  </div>

                  <div className="col-span-2 space-y-1">
                    <label className="text-slate-400 block uppercase text-[9px] font-bold">CVV code</label>
                    <input
                      type="password"
                      placeholder="***"
                      maxLength={3}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 font-mono"
                    />
                  </div>
                </div>
              )}

              {/* UPI PREFERENCE */}
              {paymentMethod === 'UPI' && (
                <div className="p-4 bg-slate-50/60 border border-slate-100/80 rounded-xl text-xs space-y-2">
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Verify authorization immediately via your payment app on completion. Supported: GooglePay, ApplePay, WeChat, and BHIM UPI.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="e.g. user@okhdfcbank"
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 font-mono text-center"
                  />
                </div>
              )}

              {/* CASH ON DELIVERY WARNING */}
              {paymentMethod === 'COD' && (
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-xs text-amber-800 leading-relaxed font-medium">
                  💳 <strong>Dispatch Warning:</strong> Cash on delivery incurs a fixed regulatory administrative verification fee. Card payment gets instant priority packaging and faster courier delivery.
                </div>
              )}

            </div>

            {formError && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" /> {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-blue-600 hover:cursor-pointer hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition shadow-md hover:shadow"
            >
              Verify & Complete Payment
            </button>
            
          </form>
        </div>

        {/* Right Summary Column */}
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200/65 rounded-2xl p-5 space-y-4">
            <h4 className="font-extrabold text-xs uppercase text-slate-400 tracking-wider">Final Authorization Summary</h4>
            
            <div className="space-y-2 text-xs text-slate-600 font-medium">
              <div className="flex justify-between">
                <span>Shipment Net Payable</span>
                <span className="font-bold text-slate-800 font-mono">${totalAmount.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Bonus discount deductions</span>
                  <span className="font-mono">-${discount.toFixed(2)}</span>
                </div>
              )}

              {attachedPrescription && (
                <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100/50 space-y-1 text-emerald-800 text-[11px] leading-relaxed">
                  <div className="font-bold flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Statutory Document Loaded
                  </div>
                  <p className="truncate text-emerald-900/60 font-semibold">{attachedPrescription}</p>
                </div>
              )}
            </div>

            {/* Verification and Badges */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-start gap-2 text-[10px] text-slate-400 font-medium">
                <ShieldCheck className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>PCI-DSS Secured Transaction Protocol. 256-Bit SHA Encrypted.</span>
              </div>
              
              <div className="flex items-start gap-2 text-[10px] text-slate-400 font-medium">
                <ShieldCheck className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>MediPicks Licensed Pharmacist Dispatch stamp 100% Guaranteed.</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
