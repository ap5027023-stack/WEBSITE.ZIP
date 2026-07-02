import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, Grid, List, ChevronDown, Star, X, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data';
import { addToCart } from '../store';

const sortOptions = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'bestsellers', label: 'Bestsellers' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const priceRanges = [
  { label: 'Under ₹299', min: 0, max: 299 },
  { label: '₹299 – ₹599', min: 299, max: 599 },
  { label: '₹599 – ₹999', min: 599, max: 999 },
  { label: '₹999 – ₹1999', min: 999, max: 1999 },
  { label: 'Above ₹1999', min: 1999, max: Infinity },
];

export function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState(searchParams.get('cat') || '');
  const [selectedRating, setSelectedRating] = useState(0);
  const [selectedPrice, setSelectedPrice] = useState<{ min: number; max: number } | null>(null);
  const [searchWithin, setSearchWithin] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCat) list = list.filter(p => p.category === selectedCat);
    if (selectedRating) list = list.filter(p => p.rating >= selectedRating);
    if (selectedPrice) list = list.filter(p => p.price >= selectedPrice.min && p.price <= selectedPrice.max);
    if (searchWithin) list = list.filter(p => p.title.toLowerCase().includes(searchWithin.toLowerCase()) || p.author?.toLowerCase().includes(searchWithin.toLowerCase()));
    if (inStockOnly) list = list.filter(p => p.inStock);
    if (searchParams.get('deals') === 'true') list = list.filter(p => p.originalPrice);

    switch (sortBy) {
      case 'bestsellers': list.sort((a, b) => b.reviewCount - a.reviewCount); break;
      case 'newest': list.reverse(); break;
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    }

    return list;
  }, [selectedCat, selectedRating, selectedPrice, searchWithin, inStockOnly, sortBy, searchParams]);

  const activeFilters = [
    selectedCat && categories.find(c => c.id === selectedCat)?.name,
    selectedRating && `${selectedRating}+ Stars`,
    selectedPrice && priceRanges.find(r => r.min === selectedPrice.min)?.label,
    inStockOnly && 'In Stock Only',
  ].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Page header */}
      <div className="bg-white border-b border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(20px, 3vw, 28px)', color: '#0F172A' }}>
            {selectedCat ? categories.find(c => c.id === selectedCat)?.name || 'Products' : 'All Products'}
          </h1>
          <p className="text-slate-400 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
            {filtered.length} products found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <button onClick={() => setFiltersOpen(!filtersOpen)} className="flex items-center gap-2 px-4 py-2.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>
            <SlidersHorizontal size={15} />
            Filters
            {activeFilters.length > 0 && <span className="px-1.5 py-0.5 bg-amber-400 text-[#0F172A] rounded-full" style={{ fontSize: '10px', fontWeight: 700 }}>{activeFilters.length}</span>}
          </button>

          {/* Search within */}
          <div className="flex items-center gap-2 flex-1 max-w-xs bg-white rounded-xl border border-slate-200 px-3">
            <Search size={14} className="text-slate-400" />
            <input
              value={searchWithin}
              onChange={e => setSearchWithin(e.target.value)}
              placeholder="Search within results..."
              className="flex-1 py-2.5 bg-transparent outline-none text-slate-700 placeholder-slate-400"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}
            />
          </div>

          {/* Sort */}
          <div className="relative ml-auto">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="appearance-none pl-4 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 cursor-pointer outline-none hover:border-slate-300 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1">
            <button onClick={() => setView('grid')} className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-[#0F172A] text-white' : 'text-slate-400 hover:text-slate-700'}`}>
              <Grid size={15} />
            </button>
            <button onClick={() => setView('list')} className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-[#0F172A] text-white' : 'text-slate-400 hover:text-slate-700'}`}>
              <List size={15} />
            </button>
          </div>
        </div>

        {/* Active filters */}
        {activeFilters.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-5">
            <span className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Active:</span>
            {activeFilters.map(f => (
              <span key={f} className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#2563EB] rounded-full" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600 }}>
                {f}
                <button onClick={() => {
                  if (f.includes('Stars')) setSelectedRating(0);
                  else if (f.includes('₹')) setSelectedPrice(null);
                  else if (f === 'In Stock Only') setInStockOnly(false);
                  else setSelectedCat('');
                }} className="ml-1 hover:text-blue-800">
                  <X size={12} />
                </button>
              </span>
            ))}
            <button onClick={() => { setSelectedCat(''); setSelectedRating(0); setSelectedPrice(null); setInStockOnly(false); }} className="text-slate-400 hover:text-slate-700 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-7">
          {/* Sidebar filters */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.aside
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="w-60 flex-shrink-0 hidden lg:block"
              >
                <div className="bg-white rounded-2xl border border-slate-100 p-5 sticky top-28 space-y-6">
                  {/* Categories */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>Category</h4>
                    <div className="space-y-1">
                      <button onClick={() => setSelectedCat('')} className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors ${selectedCat === '' ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>All Categories</button>
                      {categories.map(cat => (
                        <button key={cat.id} onClick={() => setSelectedCat(cat.id)} className={`w-full text-left py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${selectedCat === cat.id ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                          <span>{cat.name}</span>
                          <span className="text-xs text-slate-400">{cat.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>Price Range</h4>
                    <div className="space-y-1">
                      {priceRanges.map(range => (
                        <button key={range.label} onClick={() => setSelectedPrice(selectedPrice?.min === range.min ? null : { min: range.min, max: range.max })} className={`w-full text-left py-2 px-3 rounded-lg transition-colors ${selectedPrice?.min === range.min ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>Minimum Rating</h4>
                    <div className="space-y-1">
                      {[4, 3, 2].map(r => (
                        <button key={r} onClick={() => setSelectedRating(selectedRating === r ? 0 : r)} className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-2 transition-colors ${selectedRating === r ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`}>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={11} className={s <= r ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />)}
                          </div>
                          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>& above</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Availability */}
                  <div>
                    <h4 className="mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>Availability</h4>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} className="w-4 h-4 accent-[#2563EB]" />
                      <span className="text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>In Stock Only</span>
                    </label>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-slate-400" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '18px' }}>No products found</p>
                <p className="text-slate-400 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>Try adjusting your filters</p>
              </div>
            ) : (
              <div className={`grid gap-5 ${view === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                {filtered.map((p, i) => (
                  <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.4) }}>
                    {view === 'grid' ? (
                      <ProductCard product={p} />
                    ) : (
                      <div className="bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow flex gap-4 p-4">
                        <img src={p.image} alt={p.title} className="w-24 h-32 object-cover rounded-xl flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-xs text-[#2563EB] mb-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>{p.subcategory}</p>
                          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '15px', color: '#111827' }}>{p.title}</h3>
                          <p className="text-slate-400 text-xs mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{p.author || p.brand}</p>
                          {p.description && <p className="text-slate-500 text-xs mt-2 line-clamp-2" style={{ fontFamily: 'Inter, sans-serif' }}>{p.description}</p>}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2">
                              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>₹{p.price}</span>
                              {p.originalPrice && <span className="text-slate-400 line-through text-sm">₹{p.originalPrice}</span>}
                            </div>
                            <button onClick={() => addToCart(p)} className="px-4 py-2 bg-[#0F172A] text-white rounded-xl text-sm hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters panel */}
      {filtersOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setFiltersOpen(false)}>
          <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl overflow-y-auto p-5" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>Filters</h3>
              <button onClick={() => setFiltersOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            <div className="space-y-5">
              <div>
                <h4 className="mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>Category</h4>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => { setSelectedCat(cat.id); setFiltersOpen(false); }} className={`w-full text-left py-2 px-3 rounded-lg mb-1 ${selectedCat === cat.id ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
