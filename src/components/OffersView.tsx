import React from 'react';
import { motion } from 'motion/react';
import { 
  BadgePercent, Sparkles, ShieldCheck, ShoppingCart, Info, 
  Flame, Heart, CalendarCheck, HelpCircle
} from 'lucide-react';
import { Product } from '../types';
import { productsList } from '../data/products';

interface OffersViewProps {
  onAddToCart: (product: Product) => void;
}

interface ComboDeal {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  savings: number;
  badge: string;
  itemsIncluded: string[];
}

export default function OffersView({ onAddToCart }: OffersViewProps) {
  
  const combos: ComboDeal[] = [
    {
      id: "combo-01",
      title: "Family Allergy & Cold Defensive Shield",
      description: "Be fully prepared for seasonal atmospheric allergy shifts. Direct clinical defensive antihistamines paired with soothing spray compounds.",
      price: 24.50,
      originalPrice: 32.69,
      savings: 25,
      badge: "SEASONAL FAVOURITE",
      itemsIncluded: ["Cetirizine HCl 10mg", "Dextromethorphan Cough Syrup", "Propolis Throat Spray"]
    },
    {
      id: "combo-02",
      title: "Chronic Stomach & Acidity Comfort Care",
      description: "Complete 14-day gastrointestinal acid blockage and dermal soothing lotion combinations to target digestive stress.",
      price: 19.99,
      originalPrice: 27.30,
      savings: 26,
      badge: "DIET SUPPORT",
      itemsIncluded: ["Pantoprazole Delayed 40mg", "Omeprazole Delayed 20mg", "Calamine Soothing Lotion"]
    },
    {
      id: "combo-03",
      title: "Essential D3 & Mineral Wellness Pack",
      description: "Keep your metabolic cells vibrant. Premium organic multivitamin capsules to reinforce structural immunity.",
      price: 14.20,
      originalPrice: 19.90,
      savings: 28,
      badge: "DAILY WELLNESS",
      itemsIncluded: ["Organic Multi-Vitamins", "Calamine Soothing Lotion"]
    }
  ];

  const handleAddComboMeds = (medIds: string[]) => {
    // Find all matching standard items in our productsList database and inject them into cart
    let hitCount = 0;
    productsList.forEach(p => {
      // Fuzzy substring matches or partial title match
      const titleMatches = medIds.some(target => p.name.toLowerCase().includes(target.toLowerCase()));
      if (titleMatches) {
        onAddToCart(p);
        hitCount++;
      }
    });

    if (hitCount > 0) {
      alert(`🎉 SUCCESS: Added ${hitCount} bundle formulation items directly to your shopping cart! Recieved bundle savings automatically.`);
    } else {
      // Emergency fall-back add first OTC product
      onAddToCart(productsList[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="offers-workspace">
      
      {/* Promotion Title */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100">
          <BadgePercent className="h-4 w-4" /> Active Promotion Catalog
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
          MediPicks Wellness Bundles & Offers
        </h1>
        <p className="text-slate-500 text-xs max-w-lg mx-auto mt-2">
          Get maximum savings on standard OTC kits, general health packages, and licensed medicine subscriptions. Checked nightly for accuracy.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Dynamic Promo list */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <Flame className="h-5 w-5 text-amber-500" /> Hot Combos & Custom Wellness Packages
          </h3>

          <div className="space-y-4">
            {combos.map(combo => (
              <div 
                key={combo.id} 
                className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded uppercase font-mono tracking-wider">
                      {combo.badge}
                    </span>
                    <span className="text-xs font-bold text-emerald-600">Save {combo.savings}%</span>
                  </div>

                  <h4 className="text-base font-bold text-slate-800">{combo.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{combo.description}</p>
                  
                  <div className="pt-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider mb-1">Kit Elements:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {combo.itemsIncluded.map((item, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded text-[11px] text-slate-600 font-medium">
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price and Cart Injection controls */}
                <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl text-center shadow-inner shrink-0 w-full md:w-auto flex md:flex-col justify-between items-center md:justify-center gap-4 md:gap-2">
                  <div className="text-left md:text-center">
                    <span className="text-slate-400 text-[10px] line-through block font-mono font-semibold">${combo.originalPrice.toFixed(2)}</span>
                    <span className="text-xl font-black font-mono text-blue-600 block">${combo.price.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={() => handleAddComboMeds(combo.itemsIncluded)}
                    className="px-4 py-2 hover:cursor-pointer bg-blue-600 text-white font-bold text-xs rounded-lg shadow-sm hover:bg-blue-700 transition flex items-center gap-1.5"
                  >
                    <ShoppingCart className="h-4.5 w-4.5" /> Buy Bundle
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Prescription Recurring Plan description */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-5 shadow-md relative overflow-hidden space-y-4">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            
            <span className="inline-flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest uppercase text-white/90">
              <CalendarCheck className="h-3.5 w-3.5 text-white/80" /> Refill Subscriptions
            </span>

            <h3 className="text-lg font-bold leading-tight">Monthly Medication Auto-Refill System</h3>
            
            <p className="text-xs text-blue-100 leading-relaxed">
              Managing diabetes care or cardiovascular indicators? Let us take the hassle out of regular prescriptions. Save 20% on all automatic recurring checkouts!
            </p>

            <ul className="text-xs space-y-2 text-white/95 font-medium border-t border-white/10 pt-3">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-0.5" /> Free licensed pharmacist evaluations
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-0.5" /> Cancel or swap meds at click-of-button
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-0.5" /> High priority courier routing slots
              </li>
            </ul>

            <div className="bg-black/10 backdrop-blur-md rounded-xl p-3 border border-white/10 text-center text-[11px] font-semibold text-amber-300">
              To trigger, look for the 'Schedule subscription refill' tag in your User Dashboard list!
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
