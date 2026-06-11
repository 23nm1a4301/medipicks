import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, ShieldCheck, ShoppingCart, User, Activity, BookOpen, 
  HelpCircle, Sparkles, Star, ChevronRight, CheckCircle, 
  Percent, FileText, Stethoscope, Search, Info, Plus, Pill, Truck, Ban, AlertTriangle
} from 'lucide-react';

// Subcomponents
import { Product, CartItem, Order } from './types';
import { productsList } from './data/products';
import HealthAssistant from './components/HealthAssistant';
import ProductCatalog from './components/ProductCatalog';
import ProductDetailModal from './components/ProductDetailModal';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import OffersView from './components/OffersView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import UserDashboard from './components/UserDashboard';

type ActivePage = 'home' | 'shop' | 'assistant' | 'offers' | 'blog' | 'contact' | 'dashboard' | 'cart' | 'checkout';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActivePage>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "MP-980412",
      date: "06/02/2026",
      items: [
        { productId: "med-001", name: "Paracetamol BP 500mg (Acetaminophen)", price: 4.99, quantity: 2, image: "" }
      ],
      subtotal: 9.98,
      discount: 0,
      total: 10.48,
      status: "Delivered",
      prescriptionVerified: false,
      paymentMethod: "INST CARD",
      shippingAddress: {
        fullName: "John Doe",
        phone: "+1 (555) 019-2834",
        addressLine: "742 Evergreen Terrace",
        city: "Springfield",
        state: "Illinois",
        zipCode: "62704"
      }
    }
  ]);

  // Modals / Overlays
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);
  
  // Checkout data bridge
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);
  const [checkoutCoupon, setCheckoutCoupon] = useState<string>('');
  const [checkoutFile, setCheckoutFile] = useState<string | null>(null);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: Math.max(1, item.quantity + delta) } 
        : item
    ));
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const triggerSearchRedirect = (category: string) => {
    setActiveTab('shop');
  };

  // Checkout flows
  const handleCheckoutPreparation = (discount: number, coupon: string, file: string | null) => {
    setCheckoutDiscount(discount);
    setCheckoutCoupon(coupon);
    setCheckoutFile(file);
    setActiveTab('checkout');
  };

  const handleOrderCompletion = (orderDetails: any) => {
    const formattedItems = cart.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: ""
    }));

    const newOrder: Order = {
      id: orderDetails.orderId,
      date: orderDetails.date,
      items: formattedItems,
      subtotal: cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0),
      discount: orderDetails.discount,
      total: orderDetails.totalAmount,
      status: 'Pending Verification',
      prescriptionVerified: !!orderDetails.attachedPrescription,
      paymentMethod: orderDetails.paymentMethod,
      shippingAddress: {
        fullName: orderDetails.fullName,
        phone: orderDetails.phone,
        addressLine: orderDetails.addressLine,
        city: orderDetails.city,
        state: orderDetails.stateName,
        zipCode: orderDetails.zipCode
      }
    };

    setOrders([newOrder, ...orders]);
    setSuccessOrder(newOrder);
    setCart([]); // Clear cart
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between" id="applet-viewport">
      
      {/* 1. STICKY PREMIUM HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-premium" id="sticky-header">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div 
            onClick={() => { setActiveTab('home'); setSuccessOrder(null); }}
            className="flex items-center gap-2 hover:cursor-pointer group shrink-0"
          >
            <div className="h-9 w-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-sm group-hover:bg-blue-700 transition">
              ➕
            </div>
            <div>
              <span className="font-bold text-base text-slate-900 tracking-tight block leading-none font-sans">
                Medi<span className="text-blue-600">Picks</span>
              </span>
              <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-slate-400">licensed pharmacy</span>
            </div>
          </div>

          {/* Desktop Tab links - Modern Clean Minimalism */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {[
              { id: 'home', label: 'Home' },
              { id: 'shop', label: 'Medicines' },
              { id: 'assistant', label: 'Health Assistant', accent: true },
              { id: 'offers', label: 'Offers & Combos' },
              { id: 'blog', label: 'Health Journal' },
              { id: 'contact', label: 'Support & FAQs' },
              { id: 'dashboard', label: 'Account Portal' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setSuccessOrder(null); }}
                className={`py-1 transition-all hover:cursor-pointer text-xs font-semibold uppercase tracking-wider ${
                  activeTab === tab.id 
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : tab.accent 
                    ? 'text-blue-600 bg-blue-50/50 px-2 py-0.5 rounded-md hover:bg-blue-50' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Header: Cart stats and mobile user details */}
          <div className="flex items-center gap-3">
            
            {/* Cart Widget */}
            <button
              onClick={() => { setActiveTab('cart'); setSuccessOrder(null); }}
              className="relative p-2.5 bg-slate-50 hover:bg-slate-150 font-bold hover:cursor-pointer text-slate-800 rounded-xl transition flex items-center gap-1.5 border border-slate-100"
              title="Review Active Cart Items"
            >
              <ShoppingCart className="h-4.5 w-4.5 text-blue-600" />
              {totalCartCount > 0 && (
                <span className="h-4.5 w-4.5 bg-blue-600 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
              <span className="hidden sm:inline text-xs font-semibold text-slate-700">
                ${totalCartPrice.toFixed(2)}
              </span>
            </button>

            {/* Profile Portal link */}
            <button
              onClick={() => { setActiveTab('dashboard'); setSuccessOrder(null); }}
              className="p-2.5 bg-slate-50 hover:bg-slate-150 border border-slate-100 hover:cursor-pointer text-slate-700 rounded-xl transition sm:flex items-center gap-1 text-xs font-semibold"
            >
              <User className="h-4.5 w-4.5 text-slate-500" />
              <span className="hidden sm:inline font-semibold">Doe</span>
            </button>
          </div>

        </div>
      </header>

      {/* 2. CORE VIEW SWITCH ROUTER */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* Order success modal block (Intercepts regular dashboards on successful placement) */}
          {successOrder ? (
            <motion.div
              key="order-success-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto py-12 px-4 text-center"
            >
              <div className="bg-white border border-slate-100 shadow-xl rounded-3xl p-8 space-y-6">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full mx-auto flex items-center justify-center shadow-inner">
                  <CheckCircle className="h-10 w-10 animate-bounce" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Prescription Order Dispatched!</h2>
                  <p className="text-slate-400 text-xs">A certified pharmacist is reviewing your files. Standard courier dispatch commences immediately.</p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl grid grid-cols-2 gap-4 text-left text-xs font-medium text-slate-600 max-w-md mx-auto">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">MP Reference Code</span>
                    <span className="text-sm font-black font-mono text-slate-800">{successOrder.id}</span>
                  </div>
                  
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Estimated Delivery</span>
                    <span className="text-sm font-extrabold text-blue-600">Within 36 Hours</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => { setSuccessOrder(null); setActiveTab('dashboard'); }}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
                  >
                    Track Dispatch Progress
                  </button>
                  <button
                    onClick={() => { setSuccessOrder(null); setActiveTab('shop'); }}
                    className="px-6 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition"
                  >
                    Return to Apothecary
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              {/* PAGE: HOME */}
              {activeTab === 'home' && (
                <motion.div
                  key="page-home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-16 pb-16"
                >
                  
                  {/* Hero Section - Clean Minimalism */}
                  <section className="relative gradient-hero py-16 md:py-20 border-b border-slate-100">
                    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-12 gap-8 items-center relative z-10">
                      
                      {/* Hero text */}
                      <div className="md:col-span-7 space-y-6 text-center md:text-left">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-[#E6F4EA] text-[#137333] tracking-wider uppercase">
                          <ShieldCheck className="h-4 w-4" /> FDA Registered & Certified Pharmacy
                        </span>
                        
                        <h1 className="text-3xl md:text-5xl font-extrabold font-sans text-slate-950 tracking-tight leading-tight">
                          Your Trusted Online <br className="hidden md:block"/>
                          <span className="text-blue-600">Healthcare Partner</span>
                        </h1>
                        
                        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
                          Order genuine prescription medications, OTC remedies, vitamins, and clinical essentials certified in-house by licensed pharmacists. Rapid medical delivery verified to your doorstep.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
                          <button
                            onClick={() => setActiveTab('shop')}
                            className="px-8 py-3 bg-blue-650 text-white rounded-xl font-bold text-xs tracking-wider uppercase hover:bg-blue-700 hover:cursor-pointer transition shadow-premium"
                          >
                            Shop Medicines
                          </button>
                          
                          <button
                            onClick={() => setActiveTab('assistant')}
                            className="px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-xs tracking-wider uppercase hover:cursor-pointer hover:border-blue-600 transition flex items-center justify-center gap-1.5"
                          >
                            <Stethoscope className="h-4 w-4 text-blue-600" /> AI Triage Assistant
                          </button>
                        </div>

                        {/* Fast facts */}
                        <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-100 text-xs font-semibold text-slate-600 max-w-md mx-auto md:mx-0">
                          <div className="space-y-0.5">
                            <span className="block font-sans font-bold text-slate-900 text-sm">100% Genuine</span>
                            <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">WHO Certified</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-sans font-bold text-slate-900 text-sm">&lt; 36 Hours</span>
                            <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Express Delivery</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="block font-sans font-bold text-slate-900 text-sm">24/7 Support</span>
                            <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Pharmacist Chat</span>
                          </div>
                        </div>

                      </div>

                      {/* Hero Smart Card Representation - Clean Minimalism */}
                      <div className="md:col-span-5 relative hidden md:block">
                        <div className="w-80 ml-auto bg-white p-6 rounded-3xl shadow-premium border border-slate-100 space-y-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">✓</div>
                            <div>
                              <h4 className="font-bold text-slate-800 text-xs text-left leading-none">Online Refill Safe</h4>
                              <span className="text-[9px] text-emerald-600 font-bold block uppercase mt-0.5">Verified Pharmacy</span>
                            </div>
                          </div>
                          
                          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-400 leading-relaxed font-semibold uppercase font-mono flex items-center justify-between">
                            <span>Regulatory Standards Verified</span>
                            <ShieldCheck className="h-4 w-4 text-emerald-600" />
                          </div>
                          
                          <p className="text-[11px] text-slate-500 leading-normal">
                            All prescription orders must undergo physical doctor prescription analysis by our licensed experts prior to courier loading.
                          </p>
                        </div>
                      </div>

                    </div>
                  </section>

                  {/* Trust indicator badges section - Clean Minimalism */}
                  <section className="max-w-7xl mx-auto px-4 grid sm:grid-cols-3 gap-6">
                    {[
                      { icon: <Heart className="text-rose-500 h-5 w-5" />, title: "In-House Licensed Staff", desc: "Consult our board of registered pharmacists directly via live chat widgets." },
                      { icon: <ShieldCheck className="text-emerald-600 h-5 w-5" />, title: "Legally Regulated Dispatches", desc: "Strict verification parameters so you only recieve certified molecules." },
                      { icon: <Truck className="text-blue-600 h-5 w-5" />, title: "Cold-Chain Logistics", desc: "Special packaging dispatches keeping vaccines and sensitive caps stable." }
                    ].map((item, idx) => (
                      <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-premium hover:border-blue-500 transition-colors text-center sm:text-left space-y-3">
                        <div className="p-3 bg-slate-50 rounded-xl w-fit mx-auto sm:mx-0 text-slate-700">
                          {item.icon}
                        </div>
                        <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </section>

                  {/* Symptoms Quick Link Selector */}
                  <section className="bg-slate-50 border-t border-b border-slate-100 py-12">
                    <div className="max-w-7xl mx-auto px-4">
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold font-sans text-slate-900">What symptoms are you feeling?</h2>
                        <p className="text-slate-400 text-xs mt-1">Select an item below to trigger our diagnostic screening algorithms.</p>
                      </div>

                      <div className="flex flex-wrap justify-center gap-3">
                        {[
                          { emoji: "🌡️", label: "fever & heat" },
                          { emoji: "🤧", label: "sneezing & runny nose" },
                          { emoji: "🤢", label: "reflux & acidity" },
                          { emoji: "🤕", label: "acute headache" },
                          { emoji: "🫁", label: "heavy dry cough" },
                          { emoji: "🧴", label: "skin rashes & hives" },
                          { emoji: "🦷", label: "toothache" }
                        ].map((sym, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveTab('assistant')}
                            className="bg-white hover:bg-blue-50/50 hover:cursor-pointer hover:border-blue-300 border border-slate-200/80 px-4 py-2.5 rounded-xl transition text-xs font-semibold text-slate-700 flex items-center gap-1.5"
                          >
                            <span>{sym.emoji}</span>
                            <span className="capitalize">{sym.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* AI Assistant Section Call-out Banner - Clean Minimalism */}
                  <section className="max-w-7xl mx-auto px-4">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-premium">
                      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                      
                      <div className="space-y-4 max-w-xl text-center md:text-left">
                        <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest leading-none text-blue-200">
                          ✦ Smart Diagnostics
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold font-sans leading-tight">
                          Confused by symptoms? <br /> Speak to our Smart Health Assistant.
                        </h2>
                        <p className="text-blue-100 text-xs md:text-sm leading-relaxed">
                          Enter your complaints in plain wording. Our pharmacist state machine conducts structured checkups, asks medical risk parameters, and suggests safe home-care guidelines.
                        </p>
                      </div>

                      <button
                        onClick={() => setActiveTab('assistant')}
                        className="px-8 py-3.5 bg-white text-blue-700 hover:bg-slate-50 hover:cursor-pointer font-bold text-xs tracking-wider uppercase rounded-xl shadow-premium transition"
                      >
                        Start diagnostic check
                      </button>
                    </div>
                  </section>

                  {/* User Testimonial Grid - Clean Minimalism */}
                  <section className="max-w-7xl mx-auto px-4 space-y-6">
                    <div className="text-center font-sans">
                      <h3 className="text-xl font-bold text-slate-900">Loved by 15,000+ Recovered Patients</h3>
                      <p className="text-xs text-slate-500 mt-1">Verified reviews from families, caretakers, and chronic care elders.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { text: "MediPicks saved my senior dad's monthly diabetes supply costs. Uploading prescriptions took 30 seconds, and the courier arrived ice-chilled next morning!", user: "Elena Rostova", tag: "Elder Caregiver" },
                        { text: "The symptom assistant is exceptionally well crafted. It flagged my severe abdominal cramps as potential hospital limits safely, while giving accurate antacids advice.", user: "Dr. Arthur Pendelton", tag: "Clinical Pathologist" },
                        { text: "I bought paracetamol and propolis spray during a harsh flu. Amazing UI, ultra high text readability, and absolute checkout confidence.", user: "Marcus Finch", tag: "Tech Professional" }
                      ].map((rev, idx) => (
                        <div key={idx} className="bg-white border border-slate-150 p-6 rounded-2xl shadow-premium space-y-4 hover:border-blue-500 transition-colors">
                          <div className="flex gap-0.5 text-amber-400 font-bold text-xs">★★★★★</div>
                          <p className="text-xs text-slate-600 font-sans leading-relaxed">"{rev.text}"</p>
                          <div className="text-xs font-bold text-slate-800 leading-tight">
                            {rev.user} <span className="text-slate-400 font-normal block text-[10px]">{rev.tag}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                </motion.div>
              )}

              {/* PAGE: SHOP CATALOG */}
              {activeTab === 'shop' && (
                <motion.div
                  key="page-shop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ProductCatalog 
                    onProductClick={(p) => setSelectedDetailProduct(p)}
                    onAddToCart={handleAddToCart}
                  />
                </motion.div>
              )}

              {/* PAGE: INTERACTIVE DIAGNOSIS HEALTH ASSISTANT */}
              {activeTab === 'assistant' && (
                <motion.div
                  key="page-assistant"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <HealthAssistant 
                    onAddToCart={handleAddToCart}
                    onNavigateToShop={() => setActiveTab('shop')}
                  />
                </motion.div>
              )}

              {/* PAGE: CART VIEW */}
              {activeTab === 'cart' && (
                <motion.div
                  key="page-cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <CartView 
                    cartItems={cart}
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemoveItem={handleRemoveItem}
                    onNavigateToShop={() => setActiveTab('shop')}
                    onCheckout={handleCheckoutPreparation}
                  />
                </motion.div>
              )}

              {/* PAGE: SECURE CHECKOUT FORMS */}
              {activeTab === 'checkout' && (
                <motion.div
                  key="page-checkout"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <CheckoutView 
                    totalAmount={parseFloat((totalCartPrice + (totalCartPrice * 0.05) + (totalCartPrice > 20 ? 0 : 3.99) - checkoutDiscount).toFixed(2))}
                    discount={checkoutDiscount}
                    attachedPrescription={checkoutFile}
                    onPlaceOrder={handleOrderCompletion}
                    onNavigateBack={() => setActiveTab('cart')}
                  />
                </motion.div>
              )}

              {/* PAGE: COMBOS & SUBSCRIPTIONS */}
              {activeTab === 'offers' && (
                <motion.div
                  key="page-offers"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <OffersView onAddToCart={handleAddToCart} />
                </motion.div>
              )}

              {/* PAGE: HEALTH EDUCATION JOURNAL */}
              {activeTab === 'blog' && (
                <motion.div
                  key="page-blog"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <BlogView />
                </motion.div>
              )}

              {/* PAGE: CONTACT & SUPPORT */}
              {activeTab === 'contact' && (
                <motion.div
                  key="page-contact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ContactView />
                </motion.div>
              )}

              {/* PAGE: USER PORTAL AND REMINDERS Reminders */}
              {activeTab === 'dashboard' && (
                <motion.div
                  key="page-dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <UserDashboard orders={orders} />
                </motion.div>
              )}
            </>
          )}

        </AnimatePresence>
      </main>

      {/* 4. CLINICAL MASTER DETAIL INTERACTIVE SHEET MODAL OVERLAY */}
      <AnimatePresence>
        {selectedDetailProduct && (
          <ProductDetailModal 
            product={selectedDetailProduct}
            onClose={() => setSelectedDetailProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* 5. PREMIUM HEALTHCARE SYSTEM FOOTER */}
      <footer className="bg-slate-900 text-white border-t border-slate-800" id="master-footer">
        <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Brand details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">➕</span>
              <span className="font-extrabold text-lg text-white tracking-tight">
                MediPicks
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              MediPicks Online Pharmacist LLC. Authorized licensed cataloging system. Adhering to GMP standards, HIPAA privacy guidelines.
            </p>
            <div className="flex gap-2 text-xs font-mono font-bold text-slate-400">
              <span className="px-2 py-0.5 bg-slate-800 rounded">FDA COMPLIANT</span>
              <span className="px-2 py-0.5 bg-slate-800 rounded">HIPAA PRIVACY</span>
            </div>
          </div>

          {/* Quick linkages */}
          <div className="space-y-3 font-sans text-xs">
            <h4 className="font-bold text-slate-300 uppercase tracking-widest text-[9px]">Shop Categories</h4>
            <div className="flex flex-col gap-2 text-slate-400">
              <button onClick={() => setActiveTab('shop')} className="text-left hover:text-white transition">Fever & Pain Relief</button>
              <button onClick={() => setActiveTab('shop')} className="text-left hover:text-white transition">Cold & Cough Remedials</button>
              <button onClick={() => setActiveTab('shop')} className="text-left hover:text-white transition">Vitamins & Supplements</button>
              <button onClick={() => setActiveTab('offers')} className="text-left hover:text-white transition">Wellness Combo Bundles</button>
            </div>
          </div>

          <div className="space-y-3 font-sans text-xs">
            <h4 className="font-bold text-slate-300 uppercase tracking-widest text-[9px]">Patient Services</h4>
            <div className="flex flex-col gap-2 text-slate-400 font-medium">
              <button onClick={() => setActiveTab('assistant')} className="text-left hover:text-white transition flex items-center gap-1">AI Triage Module <span className="px-1 bg-blue-600 text-[8px] uppercase text-white rounded font-bold">New</span></button>
              <button onClick={() => setActiveTab('dashboard')} className="text-left hover:text-white transition">Daily Vital Tracker</button>
              <button onClick={() => setActiveTab('dashboard')} className="text-left hover:text-white transition">Dose Reminders</button>
              <button onClick={() => setActiveTab('contact')} className="text-left hover:text-white transition">Pharmacist Consultation Support</button>
            </div>
          </div>

          <div className="space-y-3 font-sans text-xs">
            <h4 className="font-bold text-slate-350 uppercase tracking-widest text-[9px]">Helpdesk Hotline</h4>
            <div className="space-y-2 text-slate-400 font-medium">
              <p>Email: <a href="mailto:care@medipicks.com" className="text-blue-400 hover:underline">care@medipicks.com</a></p>
              <p>Telephone: <span className="text-white font-mono font-bold">+1 (800) MEDI-PICKS</span></p>
              <div className="text-[10px] bg-slate-800/60 p-2 rounded-lg border border-slate-800 text-slate-400">
                🔒 Protected SSL payment pathways only. 30-Day returns parameters.
              </div>
            </div>
          </div>

        </div>

        {/* Global medical safety warning disclaimer panel */}
        <div className="max-w-7xl mx-auto px-4 py-4 border-t border-slate-800 text-[10px] text-slate-500 leading-relaxed text-center font-sans">
          <strong>⚠️ REGULATORY FDA SYSTEM WARN NOTICE:</strong> This website is an e-commerce platform cataloging offline licensed pharmacy elements. All symptom diagnostic recommendations from our medical AI helper wizard are structured wellness briefings solely for information reasons. It does NOT stand as medical guidelines, physical diagnoses, or doctor treatments. Consult a physical physician if high triggers persist.
        </div>

      </footer>

    </div>
  );
}
