import React from 'react';
import { motion } from 'motion/react';
import { 
  X, AlertTriangle, ShieldCheck, ShoppingCart, HelpCircle, 
  Sparkles, CheckCircle2, ChevronRight, FileText, Ban
} from 'lucide-react';
import { Product } from '../types';
import { productsList } from '../data/products';
import { MedicalProductAsset } from './ProductCatalog';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  if (!product) return null;

  // Find generic alternative options
  const alternatives = productsList.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
      >
        {/* Left Side: Medical Vector asset and quick warning stats */}
        <div className="w-full md:w-2/5 bg-slate-50 p-6 flex flex-col justify-between border-r border-slate-100 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
                {product.brand}
              </span>
              <button 
                onClick={onClose}
                className="md:hidden p-1 bg-white hover:cursor-pointer shadow-sm border border-slate-200 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <MedicalProductAsset category={product.category} />

            <div className="mt-4 space-y-3">
              {product.prescriptionRequired ? (
                <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2.5 text-red-800 text-xs">
                  <AlertTriangle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider block text-[10px] text-red-900 mb-0.5">Clinical Prescription Required</span>
                    Valid doctor's prescription must be uploaded during cart checkout for order dispatch.
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-2.5 text-emerald-800 text-xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider block text-[10px] text-emerald-900 mb-0.5">OTC Medicine</span>
                    Safe for consumer direct self-care purchase. Follow packaging labels.
                  </div>
                </div>
              )}

              {/* Chemical Ingredients */}
              <div className="bg-white p-3 border border-slate-100 rounded-xl space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Formulation:</span>
                <ul className="text-xs text-slate-600 space-y-1">
                  {product.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-blue-500" /> {ing}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/60 hidden md:block">
            <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-2">Age recommendation</span>
            <div className="text-xs font-semibold text-slate-600 bg-white border border-slate-100 px-3 py-1.5 rounded-lg flex items-center justify-between">
              <span>Audience Group:</span>
              <span className="text-blue-600">{product.ageGroup}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Active Medical facts Sheet */}
        <div className="w-full md:w-3/5 p-6 flex flex-col justify-between overflow-y-auto max-h-[70vh] md:max-h-[85vh]">
          
          {/* Header */}
          <div className="space-y-1 pb-4 border-b border-slate-100 relative">
            <button 
              onClick={onClose}
              className="absolute -top-1 -right-1 p-1 bg-slate-50 hover:bg-slate-100 hover:cursor-pointer hover:text-slate-800 rounded-full text-slate-400 transition hidden md:block"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight leading-tight pr-8">
              {product.name}
            </h2>
            <div className="text-xs text-blue-600 font-medium font-sans">
              Generic Equivalent: {product.genericName}
            </div>
          </div>

          {/* Core medical facts split screen */}
          <div className="space-y-4 py-4 scrollbar-thin flex-1 text-xs">
            
            {/* Clinical Uses */}
            <div className="space-y-1">
              <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">Indicated Uses / Benefits:</span>
              <p className="text-slate-600 leading-relaxed text-xs">
                {product.description}
              </p>
            </div>

            {/* Dosages Directions */}
            <div className="space-y-1 bg-blue-50/40 p-3 rounded-xl border border-blue-100/50">
              <span className="font-bold text-blue-800 uppercase tracking-widest text-[9px] flex items-center gap-1">
                <FileText className="h-3.5 w-3.5" /> Doctor Prescribed Dosage Instructions:
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                {product.dosage}
              </p>
            </div>

            {/* Side-effects & precautions split */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="font-bold text-rose-500 uppercase tracking-widest text-[9px] block">Possible Side-Effects:</span>
                <ul className="space-y-1 text-slate-600 font-medium">
                  {product.sideEffects.map((side, i) => (
                    <li key={i} className="flex items-start gap-1">
                      <span className="text-rose-400">•</span>
                      <span>{side}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-amber-600 uppercase tracking-widest text-[9px] block">Crucial Precautions:</span>
                <ul className="space-y-1 text-slate-600 font-medium">
                  {product.precautions.map((prec, i) => (
                    <li key={i} className="flex items-start gap-1">
                      <span className="text-amber-500">•</span>
                      <span>{prec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Alternative products comparison */}
            {alternatives.length > 0 && (
              <div className="pt-4 border-t border-slate-100">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px] block mb-2">Available Generics & Substitutes:</span>
                <div className="space-y-2">
                  {alternatives.map(alt => (
                    <div key={alt.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100/60 hover:bg-slate-100/40 transition">
                      <div>
                        <span className="font-bold text-slate-700 block text-xs leading-none">{alt.name}</span>
                        <span className="text-[10px] text-slate-400">{alt.brand} • ${alt.price.toFixed(2)}</span>
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(alt);
                        }}
                        className="px-2.5 py-1 text-[10px] font-bold bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition hover:cursor-pointer"
                      >
                        Select Rx
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Bottom purchase panel */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Total Unit Price</span>
              <span className="text-2xl font-black text-slate-800 font-mono">${product.price.toFixed(2)}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 text-slate-600 hover:text-slate-800 hover:cursor-pointer text-xs font-semibold rounded-xl hover:bg-slate-50 transition"
              >
                Close Sheet
              </button>
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                disabled={!product.availability}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-1.5"
              >
                <ShoppingCart className="h-4 w-4" /> Add to Shopping Cart
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
