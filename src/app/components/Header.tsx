import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Bell, Mic, Sparkles } from 'lucide-react';
import { useStore } from '../useStore';
import { setCartOpen, setSearchOpen, getCartCount } from '../store';
import { products } from '../data';

const navCategories = [
  {
    label: 'Books',
    mega: [
      { name: 'Novels & Fiction', href: '/products?cat=novels' },
      { name: 'Academic Books', href: '/products?cat=academic' },
      { name: 'Competitive Exams', href: '/products?cat=competitive' },
      { name: 'School Books', href: '/products?cat=school' },
      { name: 'College Books', href: '/products?cat=college' },
      { name: 'Self Help', href: '/products?cat=self-help' },
    ],
  },
  {
    label: 'Stationery',
    mega: [
      { name: 'Notebooks & Journals', href: '/products?cat=notebooks' },
      { name: 'Premium Pens', href: '/products?cat=pens' },
      { name: 'Art Supplies', href: '/products?cat=art' },
      { name: 'Office Supplies', href: '/products?cat=office' },
      { name: 'Study Materials', href: '/products?cat=study' },
    ],
  },
  { label: 'New Arrivals', href: '/products?sort=newest' },
  { label: 'Bestsellers', href: '/products?sort=bestsellers' },
  { label: 'Deals', href: '/products?deals=true' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const store = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.length > 1) {
      const results = products.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.author?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.includes(searchQuery.toLowerCase()))
      ).slice(0, 5);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const cartCount = getCartCount();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-white'}`}>
      {/* Top strip */}
      <div className="bg-[#0F172A] text-white py-2 px-4 text-center" style={{ fontSize: '12px' }}>
        <span className="text-slate-300">Free shipping on orders above ₹999</span>
        <span className="mx-3 text-slate-500">|</span>
        <span className="text-amber-400 font-medium">Use code BOOKS10 for extra 10% off</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0F172A] rounded flex items-center justify-center">
              <span className="text-amber-400 font-bold" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '14px' }}>B</span>
            </div>
            <span className="text-[#0F172A] hidden sm:block" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', letterSpacing: '-0.02em' }}>Bibliotheca</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 ml-4">
            {navCategories.map(cat => (
              <div key={cat.label} className="relative" onMouseEnter={() => setOpenMega(cat.mega ? cat.label : null)} onMouseLeave={() => setOpenMega(null)}>
                {cat.href ? (
                  <Link to={cat.href} className="flex items-center gap-1 px-3 py-2 text-slate-700 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                    {cat.label}
                  </Link>
                ) : (
                  <button className="flex items-center gap-1 px-3 py-2 text-slate-700 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                    {cat.label}
                    <ChevronDown size={14} className={`transition-transform ${openMega === cat.label ? 'rotate-180' : ''}`} />
                  </button>
                )}

                {cat.mega && openMega === cat.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                    {cat.mega.map(item => (
                      <Link key={item.name} to={item.href} className="flex items-center px-4 py-2.5 text-slate-600 hover:text-[#2563EB] hover:bg-blue-50 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4 relative hidden md:block" ref={searchRef}>
            <div className={`relative flex items-center rounded-xl border transition-all duration-200 ${searchFocused ? 'border-[#2563EB] shadow-md shadow-blue-100' : 'border-slate-200 bg-slate-50'}`}>
              <Search size={16} className="ml-3 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search books, authors, stationery..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                className="flex-1 py-2.5 px-3 bg-transparent outline-none text-slate-800 placeholder-slate-400"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}
              />
              <button className="mr-2 p-1 text-slate-400 hover:text-[#2563EB] transition-colors">
                <Mic size={14} />
              </button>
            </div>

            {/* Search Dropdown */}
            {searchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                {searchQuery.length === 0 ? (
                  <div className="p-4">
                    <p className="text-xs text-slate-400 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Popular Searches</p>
                    {['Atomic Habits', 'GATE 2025', 'LAMY Pen', 'Leuchtturm Notebook', 'Sapiens'].map(q => (
                      <button key={q} onClick={() => setSearchQuery(q)} className="flex items-center gap-2 w-full py-2 px-2 text-slate-600 hover:text-[#2563EB] hover:bg-blue-50 rounded-lg text-left transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                        <Search size={12} className="text-slate-300" />
                        {q}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div>
                    {searchResults.map(p => (
                      <button key={p.id} onClick={() => { navigate(`/products/${p.id}`); setSearchQuery(''); setSearchFocused(false); }} className="flex items-center gap-3 w-full p-3 hover:bg-slate-50 transition-colors text-left border-b border-slate-50 last:border-0">
                        <img src={p.image} alt={p.title} className="w-10 h-12 object-cover rounded" />
                        <div>
                          <p className="text-slate-800" style={{ fontFamily: 'Manrope, sans-serif', fontSize: '13px', fontWeight: 600 }}>{p.title}</p>
                          <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{p.author || p.brand} · ₹{p.price}</p>
                        </div>
                      </button>
                    ))}
                    {searchResults.length === 0 && (
                      <div className="p-4 text-center text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>No results for "{searchQuery}"</div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto">
            <button onClick={() => setSearchOpen(true)} className="md:hidden p-2 text-slate-600 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50">
              <Search size={20} />
            </button>
            <button className="hidden sm:flex p-2 text-slate-600 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#F59E0B] rounded-full"></span>
            </button>
            <button className="p-2 text-slate-600 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50 relative">
              <Heart size={20} />
              {store.wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center" style={{ fontSize: '10px' }}>{store.wishlist.length}</span>
              )}
            </button>
            <button onClick={() => setCartOpen(true)} className="p-2 text-slate-600 hover:text-[#2563EB] transition-colors rounded-lg hover:bg-blue-50 relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#2563EB] text-white rounded-full flex items-center justify-center" style={{ fontSize: '10px' }}>{cartCount}</span>
              )}
            </button>
            <Link to="/dashboard" className="hidden sm:flex items-center gap-2 ml-1 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#0F172A] flex items-center justify-center">
                <User size={15} className="text-white" />
              </div>
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-slate-600 hover:text-[#2563EB] transition-colors rounded-lg">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="p-4">
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50 mb-4">
              <Search size={16} className="ml-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 py-3 px-3 bg-transparent outline-none text-slate-800 placeholder-slate-400"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}
              />
            </div>
            {navCategories.map(cat => (
              <div key={cat.label}>
                {cat.href ? (
                  <Link to={cat.href} onClick={() => setMobileOpen(false)} className="flex items-center py-3 px-2 text-slate-700 border-b border-slate-50" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 500 }}>
                    {cat.label}
                  </Link>
                ) : (
                  <div>
                    <p className="py-3 px-2 text-slate-700 border-b border-slate-50" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 500 }}>{cat.label}</p>
                    {cat.mega?.map(item => (
                      <Link key={item.name} to={item.href} onClick={() => setMobileOpen(false)} className="flex items-center py-2.5 pl-6 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 mt-4 p-3 bg-[#0F172A] text-white rounded-xl">
              <User size={16} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>My Account</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
