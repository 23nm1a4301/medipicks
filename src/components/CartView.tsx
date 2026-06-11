import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, ShieldCheck, FileText, ArrowRight, UploadCloud, AlertCircle, 
  Tag, ShoppingBag, Plus, Minus, FileCheck, CheckCircle2, X
} from 'lucide-react';
import { CartItem, Coupon } from '../types';

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onNavigateToShop: () => void;
  onCheckout: (discountAmt: number, couponCode: string, attachedPrescription: string | null) => void;
}

const APPLICABLE_COUPONS: Coupon[] = [
  { code: "MEDI20", discountPercent: 20, minAmount: 10, description: "Flat 20% discount on first pharmacy checkout" },
  { code: "IMMUNITY", discountPercent: 15, minAmount: 15, description: "15% off vitamins and general care essentials" },
  { code: "SENIOR50", discountPercent: 50, minAmount: 40, description: "50% off select health packaging and diagnostic runs" }
];

export default function CartView({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onNavigateToShop, 
  onCheckout 
}: CartViewProps) {
  
  const [couponInput, setCouponInput] = useState('');
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  
  // Prescription Upload mock state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const requiresPrescription = cartItems.some(item => item.product.prescriptionRequired);

  const regulatoryTax = subtotal > 0 ? parseFloat((subtotal * 0.05).toFixed(2)) : 0; // 5% healthcare tax
  const courierFee = subtotal > 20 || subtotal === 0 ? 0 : 3.99; // Free courier above $20

  const discountAmount = activeCoupon 
    ? parseFloat((subtotal * (activeCoupon.discountPercent / 100)).toFixed(2)) 
    : 0;

  const total = parseFloat((subtotal + regulatoryTax + courierFee - discountAmount).toFixed(2));

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const target = couponInput.trim().toUpperCase();
    
    if (!target) return;

    const coup = APPLICABLE_COUPONS.find(c => c.code === target);
    if (!coup) {
      setCouponError('Invalid coupon code. Try MEDI20');
      return;
    }

    if (subtotal < coup.minAmount) {
      setCouponError(`Min order value to use is $${coup.minAmount.toFixed(2)}`);
      return;
    }

    setActiveCoupon(coup);
    setCouponInput('');
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
  };

  // Drag-and-drop file upload handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      simulateFileUpload(files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateFileUpload(files[0].name);
    }
  };

  const simulateFileUpload = (name: string) => {
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploadedFile(name);
          return 100;
        }
        return prev + 30;
      });
    }, 150);
  };

  const removeFile = () => {
    setUploadedFile(null);
    setUploadProgress(0);
  };

  const handleCheckoutValidation = () => {
    if (requiresPrescription && !uploadedFile) {
      alert("⚠️ PRESCRIPTION UPLOAD REQUIRED: Your shopping cart contains controlled medicines that legally require prescription documentation. Please drag & drop or upload your file first to proceed.");
      return;
    }
    onCheckout(discountAmount, activeCoupon?.code || '', uploadedFile);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" id="cart-workspace">
      
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ShoppingBag className="text-blue-600 h-6 w-6" /> Your Medical Shopping Cart
        </h1>
        <p className="text-slate-400 text-xs mt-1">Review items, upload statutory prescription files, and secure discounts.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-4">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full mx-auto flex items-center justify-center">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg">Your shopping basket is empty</h3>
            <p className="text-slate-400 text-xs mt-1 max-w-sm mx-auto">Explore our premium catalog of OTC remedies, prescription formulations, vitamins, and clinical essentials.</p>
          </div>
          <button
            onClick={onNavigateToShop}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white font-bold text-xs rounded-xl transition"
          >
            Start Discovering
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Cart items & Prescription upload area */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Cart Items List */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100 font-semibold text-slate-700 text-xs uppercase tracking-wider">
                Cart Items ({cartItems.length})
              </div>
              <div className="divide-y divide-slate-100">
                {cartItems.map(item => (
                  <div key={item.product.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    
                    {/* Item title & details */}
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 bg-blue-100 text-blue-700 rounded-xl font-mono text-xs font-black flex items-center justify-center select-none">
                        Rx
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{item.product.name}</h4>
                        <div className="flex flex-wrap gap-1.5 items-center text-[10px] text-slate-400 mt-1">
                          <span>{item.product.brand}</span>
                          <span className="text-slate-200">•</span>
                          {item.product.prescriptionRequired ? (
                            <span className="text-rose-500 font-bold bg-rose-50 px-1 rounded uppercase">Rx Required</span>
                          ) : (
                            <span className="text-emerald-600 bg-emerald-50 px-1 rounded uppercase">OTC</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Quantity Selector, subtotal price and removal button */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          disabled={item.quantity <= 1}
                          className="px-2.5 py-1.5 hover:cursor-pointer text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 font-mono text-xs text-slate-800 font-bold select-none">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="px-2.5 py-1.5 hover:cursor-pointer text-slate-500 hover:bg-slate-100 transition"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Sum Price</span>
                        <span className="text-sm font-bold font-mono text-slate-800">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:cursor-pointer hover:bg-rose-50 transition shrink-0"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* CLINICAL PRESCRIPTION UPLOAD PANEL */}
            {requiresPrescription && (
              <div className="bg-rose-50/20 border border-dashed border-rose-300 rounded-2xl p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-rose-500 text-white rounded-xl shadow-sm">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">Upload Doctor's Prescription Paper</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">
                      Your cart holds regulated medicines. To legally dispatch, our certified in-house pharmacist must verify your prescription. PDF, PNG, JPG accepted.
                    </p>
                  </div>
                </div>

                {!uploadedFile ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-6 text-center transition ${
                      isDragging ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <label className="hover:cursor-pointer block space-y-2">
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*,.pdf" 
                        onChange={handleFileChange} 
                      />
                      <UploadCloud className="h-8 w-8 text-rose-400 mx-auto" />
                      <div className="text-xs font-semibold text-slate-700">
                        {uploadProgress > 0 ? `Uploading Prescription... ${uploadProgress}%` : 'Drag File Here or Click to Browse'}
                      </div>
                      <p className="text-[10px] text-slate-400">Upload clean doctor-sealed forms with legible patient and drug metadata.</p>
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <FileCheck className="h-5 w-5 text-emerald-600" />
                      <div>
                        <span className="text-xs font-bold block truncate max-w-xs">{uploadedFile}</span>
                        <span className="text-[10px] text-emerald-600 font-semibold uppercase">Verification Ready</span>
                      </div>
                    </div>
                    <button 
                      onClick={removeFile}
                      className="p-1 hover:bg-emerald-100 rounded-full hover:cursor-pointer text-emerald-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Right Column: Calculations & Coupon application */}
          <div className="space-y-6">
            
            {/* Coupon Code Panel */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Redeem Promo Codes</span>
              <form onSubmit={applyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="CODE (e.g., MEDI20)"
                  value={couponInput}
                  onChange={(e) => { setCouponInput(e.target.value); setCouponError(''); }}
                  className="flex-1 text-xs p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 uppercase text-slate-700"
                />
                <button
                  type="submit"
                  className="px-4 py-2 hover:cursor-pointer bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold"
                >
                  Verify
                </button>
              </form>
              
              {couponError && (
                <p className="text-[10px] text-red-500 font-bold mt-1">{couponError}</p>
              )}

              {activeCoupon && (
                <div className="mt-3 flex items-center justify-between p-2 rounded-lg bg-blue-50 border border-blue-100 text-xs">
                  <div className="text-blue-700 font-medium">
                    <span className="font-bold underline">{activeCoupon.code}</span> Applied ({activeCoupon.discountPercent}% OFF)
                  </div>
                  <button onClick={removeCoupon} className="hover:cursor-pointer text-slate-400 hover:text-slate-600">×</button>
                </div>
              )}
            </div>

            {/* Checkout Pricing Ledger */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 space-y-4">
              <h3 className="font-bold text-slate-800 text-sm pb-2 border-b border-slate-100">Checkout Bill Summary</h3>
              
              <div className="space-y-2 text-xs text-slate-600 font-medium">
                <div className="flex justify-between">
                  <span>Cart Items Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Govt. Pharmacy Tax (5%)</span>
                  <span className="font-mono">${regulatoryTax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Courier Service Charge</span>
                  <span className="font-mono">
                    {courierFee === 0 ? <span className="text-emerald-600 font-bold">FREE Courier</span> : `$${courierFee.toFixed(2)}`}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-blue-600">
                    <span>Discount Applied</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Total Row */}
              <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-slate-800">
                <span className="font-bold text-sm">Payable Amount:</span>
                <span className="text-xl font-black font-mono text-blue-600">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Action buttons */}
              <button
                onClick={handleCheckoutValidation}
                className="w-full hover:cursor-pointer py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md tracking-wider uppercase transition flex items-center justify-center gap-1.5"
              >
                Proceed to Secure Checkout <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onNavigateToShop}
                className="w-full text-center hover:cursor-pointer text-xs font-semibold text-slate-500 hover:text-blue-600 py-1"
              >
                Continue Browsing Apothecary
              </button>

              {/* Safe Checkout Badging */}
              <div className="pt-3 border-t border-slate-100/80 flex items-center justify-center gap-4 text-[10px] text-slate-400 font-medium uppercase font-mono">
                <span className="flex items-center gap-1">🔒 SSL Secured</span>
                <span className="flex items-center gap-1">💊 100% Verified</span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
