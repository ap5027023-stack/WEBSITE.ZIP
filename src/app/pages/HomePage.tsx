import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Star, Clock, Zap, BookOpen, Package, Gift, Users, ChevronLeft, ChevronRight, Play, Award } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, categories, testimonials, authors, flashSaleProducts, bundles } from '../data';

function SectionTitle({ label, title, sub }: { label: string; title: string; sub?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="mb-10">
      <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] mb-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</span>
      <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 32px)', color: '#0F172A', lineHeight: 1.2 }}>{title}</h2>
      {sub && <p className="mt-2 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px' }}>{sub}</p>}
    </motion.div>
  );
}

function FlashTimer({ endsAt }: { endsAt: Date }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const update = () => {
      const diff = endsAt.getTime() - Date.now();
      if (diff <= 0) { setTimeLeft('Expired'); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endsAt]);

  return (
    <div className="flex items-center gap-1.5">
      {timeLeft.split(':').map((seg, i) => (
        <span key={i} className="flex items-center gap-1">
          <span className="px-2 py-1 bg-[#0F172A] text-amber-400 rounded-lg" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', fontVariantNumeric: 'tabular-nums' }}>{seg}</span>
          {i < 2 && <span className="text-[#0F172A] font-bold">:</span>}
        </span>
      ))}
    </div>
  );
}

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    {
      tag: 'New Arrivals 2025',
      title: 'Discover Your\nNext Great Read',
      sub: 'Curated collection of 10,000+ premium books, stationery & educational supplies delivered to your door.',
      cta: 'Shop Books',
      href: '/products?cat=novels',
      image: 'https://images.unsplash.com/photo-1777969586942-691b1f622181?w=900&h=700&fit=crop&auto=format',
      accent: 'from-blue-900 via-[#0F172A] to-slate-900',
    },
    {
      tag: 'Premium Stationery',
      title: 'Write With\nPrecision & Style',
      sub: 'Explore our premium collection of notebooks, journals and fountain pens from world-class brands.',
      cta: 'Shop Stationery',
      href: '/products?cat=notebooks',
      image: 'https://images.unsplash.com/photo-1617177435596-1c9e30d6d608?w=900&h=700&fit=crop&auto=format',
      accent: 'from-amber-900 via-[#0F172A] to-slate-900',
    },
    {
      tag: 'Exam Season Ready',
      title: 'Ace Every\nCompetitive Exam',
      sub: 'India\'s largest collection of competitive exam books, study guides and test prep materials.',
      cta: 'Shop Exam Books',
      href: '/products?cat=competitive',
      image: 'https://images.unsplash.com/photo-1767277680055-34f1eeec0c26?w=900&h=700&fit=crop&auto=format',
      accent: 'from-emerald-900 via-[#0F172A] to-slate-900',
    },
  ];

  useEffect(() => {
    const id = setInterval(() => setCurrentSlide(s => (s + 1) % heroSlides.length), 5500);
    return () => clearInterval(id);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="bg-[#FAFAFA]">
      {/* ── Hero ── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img key={slide.image} src={slide.image} alt="" className="w-full h-full object-cover transition-opacity duration-1000" />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} opacity-85`} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div key={currentSlide} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-amber-400 border border-white/20 mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600 }}>
              <Zap size={12} />
              {slide.tag}
            </span>
            <h1 className="text-white mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.1, whiteSpace: 'pre-line' }}>
              {slide.title}
            </h1>
            <p className="text-slate-300 mb-8 max-w-md" style={{ fontFamily: 'Inter, sans-serif', fontSize: '16px', lineHeight: 1.7 }}>{slide.sub}</p>
            <div className="flex items-center gap-4">
              <Link to={slide.href} className="inline-flex items-center gap-2 px-6 py-3.5 bg-amber-400 text-[#0F172A] rounded-xl hover:bg-amber-300 transition-colors font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 700 }}>
                {slide.cta}
                <ArrowRight size={16} />
              </Link>
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors border border-white/30" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px' }}>
                Browse All
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12">
              {[{ value: '50K+', label: 'Happy Readers' }, { value: '10K+', label: 'Titles' }, { value: '4.9★', label: 'Avg Rating' }].map(stat => (
                <div key={stat.label}>
                  <p className="text-white" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '22px' }}>{stat.value}</p>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Slide dots */}
          <div className="hidden lg:flex flex-col items-end justify-end gap-2 self-end pb-4">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 h-2 bg-amber-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Browse by Category" title="Find What You're Looking For" sub="From bestselling novels to premium stationery — we have it all." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <Link to={`/products?cat=${cat.id}`} className="group block relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-100">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-70 group-hover:opacity-80 transition-opacity`} />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                  <span style={{ fontSize: '24px' }}>{cat.icon}</span>
                  <p className="text-white mt-1" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '12px', lineHeight: 1.3 }}>{cat.name}</p>
                  <p className="text-white/70 mt-0.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px' }}>{cat.count.toLocaleString()} items</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Bestsellers ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle label="Bestsellers" title="Most Loved by Readers" />
            <Link to="/products?sort=bestsellers" className="hidden sm:flex items-center gap-1 text-[#2563EB] hover:gap-2 transition-all" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
              View All <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-5">
            {products.slice(0, 4).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flash Sale ── */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap size={18} className="text-amber-400 fill-amber-400" />
                <span className="text-amber-400" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Flash Sale</span>
              </div>
              <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 32px)', color: '#fff' }}>Today's Hot Deals</h2>
            </div>
            <div>
              <p className="text-slate-400 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Ends in:</p>
              <FlashTimer endsAt={flashSaleProducts[0]?.endsAt || new Date(Date.now() + 3600000)} />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {flashSaleProducts.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link to={`/products/${p.id}`} className="group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors">
                  <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-rose-500 text-white rounded-lg" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700 }}>
                        -{Math.round(((p.price - p.flashPrice) / p.price) * 100)}%
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-white truncate" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px' }}>{p.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-amber-400" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px' }}>₹{p.flashPrice}</span>
                      <span className="text-slate-500 line-through" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>₹{p.price}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending / New Arrivals ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <SectionTitle label="Trending Now" title="New Arrivals This Week" />
          <Link to="/products?sort=newest" className="hidden sm:flex items-center gap-1 text-[#2563EB] hover:gap-2 transition-all" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
            View All <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.slice(4, 8).map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Bundle Offers ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle label="Bundle Offers" title="More Value, Better Savings" sub="Handpicked combos to help you save more on essentials." />
          <div className="grid md:grid-cols-2 gap-6">
            {bundles.map((bundle, i) => (
              <motion.div key={bundle.id} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row">
                  <div className="sm:w-48 flex-shrink-0 overflow-hidden">
                    <img src={bundle.image} alt={bundle.title} className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 p-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-full mb-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700 }}>
                      <Gift size={11} />
                      Bundle Deal
                    </span>
                    <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>{bundle.title}</h3>
                    <p className="text-slate-400 mt-1 mb-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>{bundle.description}</p>
                    <ul className="space-y-1 mb-4">
                      {bundle.items.map(item => (
                        <li key={item} className="flex items-center gap-2 text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <div>
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '20px', color: '#0F172A' }}>₹{bundle.bundlePrice}</span>
                        <span className="text-slate-400 line-through ml-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>₹{bundle.originalPrice}</span>
                        <p className="text-green-600 mt-0.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600 }}>Save ₹{bundle.savings}</p>
                      </div>
                      <Link to="/products" className="px-4 py-2 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>
                        Get Bundle
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Authors ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle label="Meet the Authors" title="Featured Authors" sub="Explore curated collections by the world's most celebrated authors." />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {authors.map((author, i) => (
            <motion.div key={author.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link to={`/products?author=${author.name}`} className="group block text-center">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-[#2563EB] transition-colors mb-3">
                  <img src={author.image} alt={author.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>{author.name}</p>
                <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{author.genre} · {author.books} books</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Stationery Collection ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle label="Premium Collection" title="Stationery That Inspires" sub="Elevate your workspace with world-class stationery." />
            <Link to="/products?cat=notebooks" className="hidden sm:flex items-center gap-1 text-[#2563EB] hover:gap-2 transition-all" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
              View All <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.filter(p => ['notebooks', 'pens', 'art'].includes(p.category)).slice(0, 4).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-900/50 text-blue-300 mb-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Why Bibliotheca</span>
            <h2 className="text-white" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 32px)' }}>The Premium Difference</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, title: 'Expert Curation', desc: 'Every book and product personally vetted by our editorial team for quality and relevance.', color: 'text-blue-400' },
              { icon: Package, title: 'Premium Packaging', desc: 'Books delivered in our signature navy gift boxes — gift-ready every time.', color: 'text-amber-400' },
              { icon: Award, title: 'Authentic Products', desc: '100% genuine books and stationery directly from publishers and brand distributors.', color: 'text-emerald-400' },
              { icon: Users, title: 'Loyalty Rewards', desc: 'Earn Biblio Points on every purchase and redeem them for discounts and free books.', color: 'text-rose-400' },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors h-full">
                  <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 ${item.color}`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px' }}>{item.title}</h3>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle label="Customer Love" title="What Our Readers Say" sub="Trusted by 50,000+ students, teachers, writers and book lovers across India." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="flex mb-3">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={13} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 flex-1 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: 1.7 }}>"{t.text}"</p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px', color: '#111827' }}>{t.name}</p>
                      <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-10 sm:p-16 text-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            <div className="relative">
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-400 mb-4" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Newsletter</span>
              <h2 className="text-white mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(24px, 4vw, 40px)' }}>Get Exclusive Reading Picks</h2>
              <p className="text-slate-400 mb-8 max-w-xl mx-auto" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: 1.7 }}>
                Join 20,000+ book lovers who get weekly curated recommendations, early access to deals & author spotlights.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={e => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 outline-none focus:border-amber-400 transition-colors"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}
                />
                <button type="submit" className="px-6 py-3.5 bg-amber-400 text-[#0F172A] rounded-xl hover:bg-amber-300 transition-colors flex-shrink-0" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 700 }}>
                  Subscribe
                </button>
              </form>
              <p className="text-slate-500 mt-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>No spam. Unsubscribe anytime. We respect your privacy.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── More Products ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle label="Complete Collection" title="All Products" />
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-[#2563EB] hover:gap-2 transition-all" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
              Browse All <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.slice(8).map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
