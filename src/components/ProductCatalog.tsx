import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, SlidersHorizontal, ArrowUpDown, Filter, Check, ShoppingCart, 
  Sparkles, FileText, BadgePercent, AlertCircle, Eye, RefreshCw, X
} from 'lucide-react';
import { Product } from '../types';
import { productsList } from '../data/products';

interface ProductCatalogProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

// Highly elegant dynamic vector mockup for healthcare products
export function MedicalProductAsset({ category }: { category: string }) {
  let color = "from-red-500 to-rose-600";
  let iconName = "💊";
  let label = "Tablet";

  switch (category) {
    case 'Fever & Pain Relief':
      color = "from-red-400 to-rose-500";
      iconName = "💊";
      label = "Capsule";
      break;
    case 'Cold & Flu':
      color = "from-cyan-400 to-blue-500";
      iconName = "🧪";
      label = "Syrup";
      break;
    case 'Diabetes Care':
      color = "from-emerald-400 to-teal-500";
      iconName = "💉";
      label = "Injection / Tab";
      break;
    case 'Heart Care':
      color = "from-pink-500 to-red-600";
      iconName = "❤️";
      label = "Cardiac Tab";
      break;
    case 'Digestive Health':
      color = "from-green-400 to-emerald-500";
      iconName = "🥬";
      label = "Enzymes";
      break;
    case 'Skin Care':
      color = "from-amber-400 to-orange-500";
      iconName = "🧴";
      label = "Topical Gel";
      break;
    case 'Vitamins':
      color = "from-yellow-400 to-amber-500";
      iconName = "☀️";
      label = "Softgel";
      break;
    default:
      color = "from-blue-400 to-indigo-500";
      iconName = "🩹";
      label = "Wellness";
  }

  return (
    <div className={`relative w-full h-40 rounded-xl bg-gradient-to-br ${color} overflow-hidden shadow-inner flex flex-col justify-between p-4 text-white font-sans`}>
      <div className="absolute top-1 right-1 opacity-10 text-9xl select-none font-mono tracking-tighter">
        Rx
      </div>
      <div className="flex justify-between items-start">
        <span className="text-xs uppercase bg-black/20 backdrop-blur-md px-2 py-0.5 rounded font-mono font-bold tracking-widest text-[10px]">
          {label}
        </span>
        <span className="text-2xl drop-shadow-md">{iconName}</span>
      </div>

      <div className="space-y-1 relative z-10">
        <div className="h-1 w-12 bg-white/40 rounded-full" />
        <div className="text-[10px] font-mono tracking-tight text-white/80 font-semibold uppercase">
          MEDIPICKS CLINICAL UNIT
        </div>
        <div className="text-xs font-bold leading-none drop-shadow-sm flex items-center gap-1">
          <span>Licensed Formula</span>
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
        </div>
      </div>

      {/* Decorative design curves */}
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl translate-x-4 translate-y-4" />
    </div>
  );
}

export default function ProductCatalog({ onProductClick, onAddToCart }: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filtering States
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(30);
  const [prescriptionFilter, setPrescriptionFilter] = useState<'All' | 'Prescription' | 'OTC'>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [currentSymptom, setCurrentSymptom] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'popular' | 'priceLowHigh' | 'priceHighLow' | 'rating'>('popular');

  // Unique list of categories & brands for filters
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(productsList.map(p => p.category)))];
  }, []);

  const brands = useMemo(() => {
    return ['All', ...Array.from(new Set(productsList.map(p => p.brand)))];
  }, []);

  const allSymptoms = useMemo(() => {
    const list = new Set<string>();
    productsList.forEach(p => p.symptomTags.forEach(t => list.add(t)));
    return ['All', ...Array.from(list)];
  }, []);

  // Autocomplete Suggestions
  const searchSuggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    
    // Check symptom match, brand, name matching
    return productsList.filter(p => 
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.genericName.toLowerCase().includes(term) ||
      p.symptomTags.some(t => t.toLowerCase().includes(term))
    ).slice(0, 5);
  }, [searchTerm]);

  // Main Filtering Logic
  const filteredProducts = useMemo(() => {
    return productsList.filter(product => {
      // Search term matching
      const term = searchTerm.toLowerCase();
      const matchesSearch = searchTerm.trim() === '' || 
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.genericName.toLowerCase().includes(term) ||
        product.symptomTags.some(t => t.toLowerCase().includes(term));

      // Category matching
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

      // Price matching
      const matchesPrice = product.price <= maxPrice;

      // Prescription matching
      const matchesPrescription = prescriptionFilter === 'All' || 
        (prescriptionFilter === 'Prescription' && product.prescriptionRequired) ||
        (prescriptionFilter === 'OTC' && !product.prescriptionRequired);

      // Brand matching
      const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;

      // Symptom matching
      const matchesSymptom = currentSymptom === 'All' || product.symptomTags.includes(currentSymptom);

      return matchesSearch && matchesCategory && matchesPrice && matchesPrescription && matchesBrand && matchesSymptom;
    }).sort((a, b) => {
      if (sortBy === 'priceLowHigh') return a.price - b.price;
      if (sortBy === 'priceHighLow') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: popularity / ratings density
      return b.reviewsCount - a.reviewsCount;
    });
  }, [searchTerm, selectedCategory, maxPrice, prescriptionFilter, selectedBrand, currentSymptom, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(30);
    setPrescriptionFilter('All');
    setSelectedBrand('All');
    setCurrentSymptom('All');
    setSortBy('popular');
    setSearchTerm('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="product-catalog-container">
      {/* Top Banner Offer */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 md:p-8 text-white relative overflow-hidden shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-20 translate-x-20 pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-44 h-44 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-3 max-w-lg text-center md:text-left relative z-10">
          <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-900 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest leading-none">
            <Sparkles className="h-3 w-3 fill-slate-900" /> Subscription Refills
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-sans leading-tight">
            Schedule Auto-Refills & Save 20% on Recurring Meds!
          </h2>
          <p className="text-blue-100 text-xs leading-relaxed">
            Never miss a dose again. Upload your doctor's prescription, select your regular refill frequency, and enjoy secure home-delivery exactly when you need it.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0 relative z-10">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center">
            <div className="text-xs text-blue-200">First Order Code</div>
            <div className="text-xl font-mono font-black text-amber-300 uppercase tracking-widest">MEDI20</div>
            <div className="text-[10px] text-white/80">Flat 20% discount on first check-out</div>
          </div>
        </div>
      </div>

      {/* Main Section Grid */}
      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Left Filters column: Desktop */}
        <aside className="lg:block hidden space-y-6">
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 sticky top-24">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                <SlidersHorizontal className="h-4 w-4 text-blue-600" /> Filter Remedies
              </h3>
              <button 
                onClick={resetFilters}
                className="text-xs font-semibold text-rose-500 hover:underline hover:cursor-pointer flex items-center gap-1"
              >
                Reset All
              </button>
            </div>

            {/* Filter segments */}
            <div className="space-y-5">
              
              {/* Prescription badge filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prescription Status</label>
                <div className="grid grid-cols-3 gap-1 bg-slate-50 p-1 rounded-lg border border-slate-100">
                  {(['All', 'Prescription', 'OTC'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setPrescriptionFilter(type)}
                      className={`py-1.5 hover:cursor-pointer rounded-md text-[11px] font-bold text-center transition ${
                        prescriptionFilter === type 
                          ? 'bg-blue-600 text-white shadow-sm' 
                          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range selector */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Max Budget</label>
                  <span className="text-xs font-bold font-mono text-blue-600">${maxPrice.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="30"
                  step="0.5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span>$3.00</span>
                  <span>$30.00</span>
                </div>
              </div>

              {/* Symptoms tags quick filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Match Symptoms</label>
                <select
                  value={currentSymptom}
                  onChange={(e) => setCurrentSymptom(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                >
                  {allSymptoms.map(sym => (
                    <option key={sym} value={sym}>{sym === 'All' ? 'Select Specific Symptom' : sym.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              {/* Brand Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Manufacturer / Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                >
                  <option value="All">All Scientific Brands</option>
                  {brands.filter(b => b !== 'All').map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Security info disclaimer badge */}
              <div className="bg-emerald-50 border border-emerald-100/50 p-3.5 rounded-xl space-y-1.5 text-emerald-800 text-[11px] leading-relaxed">
                <div className="font-bold flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" /> 100% Genuine Meds
                </div>
                <p className="text-emerald-900/70">
                  Every product listed is sourced strictly from licensed WHO-GMP certified clinical warehouses.
                </p>
              </div>

            </div>
          </div>
        </aside>

        {/* Right Product Grid column */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Top Controls: Search and Sort */}
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Box */}
            <div className="relative w-full md:max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                placeholder="Search medicines, ailments, symptoms ('fever', 'reflux')..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-8 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans placeholder:text-slate-400 text-slate-700"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center hover:cursor-pointer text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              {/* Autocomplete dropdown list */}
              <AnimatePresence>
                {searchSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute z-30 top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 shadow-lg rounded-xl overflow-hidden py-1"
                  >
                    <div className="p-2 text-[10px] uppercase tracking-wider font-bold text-slate-400 border-b border-slate-100">
                      🎯 Matching Formulations
                    </div>
                    {searchSuggestions.map(product => (
                      <button
                        key={product.id}
                        onClick={() => {
                          onProductClick(product);
                          setSearchTerm('');
                        }}
                        className="w-full text-left px-4 py-2 hover:cursor-pointer hover:bg-slate-50 flex items-center justify-between text-xs transition border-b border-slate-50"
                      >
                        <div className="font-semibold text-slate-800">
                          {product.name}
                          <span className="text-[10px] text-slate-400 font-normal ml-1.5">({product.brand})</span>
                        </div>
                        {product.prescriptionRequired && (
                          <span className="bg-red-50 text-red-600 border border-red-100/50 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Rx</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile filter toggle and Order sorting choice */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center gap-1 px-3 py-1.5 border border-slate-200 hover:cursor-pointer rounded-xl text-xs text-slate-600 font-medium active:bg-slate-50 transition"
              >
                <Filter className="h-4 w-4 text-blue-600" /> Filters
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 whitespace-nowrap">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs font-semibold p-1.5 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                >
                  <option value="popular">Popularity</option>
                  <option value="priceLowHigh">Price: Low to High</option>
                  <option value="priceHighLow">Price: High to Low</option>
                  <option value="rating">Safety Rating</option>
                </select>
              </div>
            </div>

          </div>

          {/* Collapsible Mobile Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-slate-50 border border-slate-200/60 rounded-2xl p-4 overflow-hidden space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Prescription type */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Prescription Rule</span>
                    <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-lg border border-slate-100">
                      {['All', 'Prescription', 'OTC'].map(type => (
                        <button
                          key={type}
                          onClick={() => setPrescriptionFilter(type as any)}
                          className={`py-1 rounded text-xs font-semibold text-center transition ${
                            prescriptionFilter === type ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price budget */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Max Price</span>
                      <span className="text-blue-600 font-mono">${maxPrice.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="30"
                      step="0.5"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/65">
                  <button 
                    onClick={resetFilters} 
                    className="text-xs font-semibold text-rose-500 hover:underline"
                  >
                    Clear Filters
                  </button>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Category Horizontal Scroller (Desktop and Mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 hover:cursor-pointer rounded-full text-xs font-bold whitespace-nowrap transition border ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                    : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Active Filter Badges */}
          {(selectedCategory !== 'All' || maxPrice !== 30 || prescriptionFilter !== 'All' || selectedBrand !== 'All' || currentSymptom !== 'All') && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase mr-1.5">Active Criteria:</span>
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  {selectedCategory} <button onClick={() => setSelectedCategory('All')}>×</button>
                </span>
              )}
              {maxPrice !== 30 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  Under ${maxPrice} <button onClick={() => setMaxPrice(30)}>×</button>
                </span>
              )}
              {prescriptionFilter !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  {prescriptionFilter} <button onClick={() => setPrescriptionFilter('All')}>×</button>
                </span>
              )}
              {currentSymptom !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  Symptom: {currentSymptom} <button onClick={() => setCurrentSymptom('All')}>×</button>
                </span>
              )}
              {selectedBrand !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                  {selectedBrand} <button onClick={() => setSelectedBrand('All')}>×</button>
                </span>
              )}
            </div>
          )}

          {/* PRIMARY PRODUCT GRID */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center space-y-4">
              <div className="p-3 bg-slate-100 text-slate-400 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                <AlertCircle className="h-6 w-6" />
              </div>
              <p className="font-semibold text-slate-800 text-sm">No formulations match your search parameters</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">Try resetting active filters or using a broader term. For targeted assistance, consult our medical AI wizard.</p>
              <button
                onClick={resetFilters}
                className="px-5 py-2 bg-blue-600 hover:cursor-pointer text-white font-semibold text-xs rounded-lg shadow-sm hover:bg-blue-700 transition"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map(product => (
                  <motion.div
                    key={product.id}
                    layoutID={`product-card-${product.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      {/* Image Preview Mock */}
                      <div className="relative p-2.5">
                        <MedicalProductAsset category={product.category} />
                        
                        {/* Prescription required badge */}
                        <div className="absolute top-4 left-4 flex gap-1.5 flex-col items-start z-10">
                          {product.prescriptionRequired ? (
                            <span className="px-2 py-0.5 rounded bg-rose-500 text-white text-[9px] font-extrabold uppercase shadow-sm border border-rose-600/30">
                              Rx Required
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-extrabold uppercase shadow-sm">
                              OTC Safe
                            </span>
                          )}
                        </div>

                        {/* Availability trigger */}
                        {!product.availability && (
                          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px] flex items-center justify-center">
                            <span className="px-3 py-1 bg-slate-800 text-white text-xs font-bold rounded-lg uppercase tracking-wider">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Info layout block */}
                      <div className="px-4 pt-2 pb-4 space-y-1.5">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-semibold text-slate-400 capitalize">{product.brand}</span>
                          <span className="text-xs text-amber-500 font-bold flex items-center gap-0.5">
                            ★ {product.rating.toFixed(1)}
                          </span>
                        </div>

                        <h4 
                          onClick={() => onProductClick(product)}
                          className="font-bold text-slate-800 text-sm hover:text-blue-600 hover:cursor-pointer transition line-clamp-1 leading-snug"
                          title={product.name}
                        >
                          {product.name}
                        </h4>
                        
                        <p className="text-[11px] text-slate-400 uppercase font-mono tracking-tight leading-none">
                          Generic: {product.genericName.split('/')[0]}
                        </p>

                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed pt-1 select-none">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom action panel */}
                    <div className="px-4 pb-4 pt-2 border-t border-slate-50 flex items-center justify-between mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold leading-none uppercase">Unit Price</span>
                        <span className="text-base font-black text-slate-800 font-mono mt-0.5">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onProductClick(product)}
                          className="p-2 border border-slate-100 hover:cursor-pointer hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition"
                          title="Review Medicine Data Sheet"
                        >
                          <Eye className="h-4.5 w-4.5" />
                        </button>
                        
                        <button
                          onClick={() => onAddToCart(product)}
                          disabled={!product.availability}
                          className="px-3 py-2 bg-blue-600 hover:cursor-pointer hover:bg-blue-700 disabled:bg-slate-200 text-white font-bold text-xs rounded-xl shadow-sm hover:shadow transition flex items-center gap-1.5"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" /> Add
                        </button>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
