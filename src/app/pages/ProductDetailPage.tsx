import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import { Star, Heart, ShoppingBag, Zap, Package, RotateCcw, Shield, ChevronRight, Plus, Minus, BookOpen, Share2, Check } from 'lucide-react';
import { products } from '../data';
import { addToCart, toggleWishlist } from '../store';
import { useStore } from '../useStore';
import { ProductCard } from '../components/ProductCard';
import { toast } from 'sonner';

const fakeReviews = [
  { name: 'Ananya S.', rating: 5, date: 'May 2025', text: 'Absolutely loved it! The packaging was premium and the book arrived in perfect condition. Will definitely order again.', helpful: 24 },
  { name: 'Rohan K.', rating: 5, date: 'Apr 2025', text: 'One of the best books I\'ve read this year. The content is incredibly insightful and practical. Highly recommend!', helpful: 18 },
  { name: 'Meera P.', rating: 4, date: 'Apr 2025', text: 'Great book. Delivery was fast and the book quality is good. Minor wear on the corners but overall excellent.', helpful: 7 },
];

export function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [addedToCart, setAddedToCart] = useState(false);
  const store = useStore();
  const isWishlisted = store.wishlist.includes(id || '');

  const images = product?.images || [product?.image, product?.image + '&w=600', product?.image + '&q=60'].filter(Boolean) as string[];
  const related = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '20px', color: '#0F172A' }}>Product not found</p>
          <Link to="/products" className="mt-4 inline-flex items-center gap-2 text-[#2563EB]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
            <ChevronRight size={16} className="rotate-180" /> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAddedToCart(true);
    toast.success(`${qty}x "${product.title}" added to cart`);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-2 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
          <Link to="/" className="hover:text-[#2563EB] transition-colors">Home</Link>
          <ChevronRight size={13} />
          <Link to="/products" className="hover:text-[#2563EB] transition-colors">Products</Link>
          <ChevronRight size={13} />
          <span className="text-slate-700 truncate">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div className="relative overflow-hidden rounded-2xl bg-white border border-slate-100 aspect-[4/5]" layoutId={`product-${product.id}`}>
              <img src={images[selectedImg]} alt={product.title} className="w-full h-full object-cover" />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-[#0F172A] text-white rounded-lg" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700 }}>{product.badge}</span>
                </div>
              )}
              {discount >= 10 && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1.5 bg-rose-500 text-white rounded-lg" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700 }}>-{discount}% OFF</span>
                </div>
              )}
            </motion.div>

            <div className="flex gap-2">
              {images.slice(0, 3).map((img, i) => (
                <button key={i} onClick={() => setSelectedImg(i)} className={`flex-1 rounded-xl overflow-hidden aspect-square border-2 transition-colors ${selectedImg === i ? 'border-[#2563EB]' : 'border-slate-100 hover:border-slate-300'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-[#2563EB] mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{product.subcategory}</p>
            <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 'clamp(22px, 3vw, 32px)', color: '#0F172A', lineHeight: 1.2 }}>{product.title}</h1>
            {(product.author || product.brand) && (
              <p className="text-slate-500 mt-1.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
                by <span className="text-[#2563EB] hover:underline cursor-pointer font-medium">{product.author || product.brand}</span>
              </p>
            )}

            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={15} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />
                ))}
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '15px', color: '#0F172A' }}>{product.rating}</span>
              <span className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>({product.reviewCount.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mt-5 pb-5 border-b border-slate-100">
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '32px', color: '#0F172A' }}>₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-slate-400 line-through" style={{ fontFamily: 'Inter, sans-serif', fontSize: '18px' }}>₹{product.originalPrice}</span>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-lg" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 700 }}>Save {discount}%</span>
                </>
              )}
            </div>

            {/* Highlights */}
            {product.description && (
              <p className="text-slate-600 mt-4 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.7 }}>{product.description}</p>
            )}

            {/* Specs */}
            {(product.pages || product.language || product.isbn) && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {product.pages && <div className="p-3 bg-slate-50 rounded-xl text-center">
                  <BookOpen size={16} className="mx-auto text-slate-400 mb-1" />
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>{product.pages}</p>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Pages</p>
                </div>}
                {product.language && <div className="p-3 bg-slate-50 rounded-xl text-center">
                  <span className="block text-slate-400 mb-1" style={{ fontSize: '16px' }}>🌐</span>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>{product.language}</p>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Language</p>
                </div>}
                <div className="p-3 bg-slate-50 rounded-xl text-center">
                  <span className="block text-slate-400 mb-1" style={{ fontSize: '16px' }}>📦</span>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: product.inStock ? '#059669' : '#DC2626' }}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </p>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Availability</p>
                </div>
              </div>
            )}

            {/* Qty + Actions */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-sm hover:shadow transition-shadow">
                    <Minus size={15} />
                  </button>
                  <span className="w-10 text-center" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-sm hover:shadow transition-shadow">
                    <Plus size={15} />
                  </button>
                </div>
                <p className="text-slate-400 text-sm" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>Total: <span className="text-slate-700 font-semibold">₹{(product.price * qty).toLocaleString('en-IN')}</span></p>
              </div>

              <div className="flex gap-3">
                <button onClick={handleAddToCart} className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all font-semibold ${addedToCart ? 'bg-green-600 text-white' : 'bg-[#0F172A] text-white hover:bg-[#1E293B]'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>
                  {addedToCart ? <><Check size={18} /> Added!</> : <><ShoppingBag size={18} /> Add to Cart</>}
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#2563EB] text-white rounded-xl hover:bg-blue-700 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>
                  <Zap size={18} />
                  Buy Now
                </button>
              </div>

              <div className="flex gap-3">
                <button onClick={() => { toggleWishlist(product.id); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-colors ${isWishlisted ? 'border-rose-300 bg-rose-50 text-rose-600' : 'border-slate-200 text-slate-600 hover:border-rose-300 hover:text-rose-500'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                  <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                <button className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:border-slate-300 transition-colors">
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { icon: Package, label: 'Free Delivery', sub: 'On orders ≥ ₹999' },
                { icon: RotateCcw, label: '7-Day Returns', sub: 'Hassle-free returns' },
                { icon: Shield, label: '100% Genuine', sub: 'Verified products' },
              ].map(b => (
                <div key={b.label} className="flex flex-col items-center p-3 bg-slate-50 rounded-xl text-center">
                  <b.icon size={18} className="text-[#2563EB] mb-1" />
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700, color: '#0F172A' }}>{b.label}</p>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px' }}>{b.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14 bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <div className="flex border-b border-slate-100">
            {['description', 'specs', 'reviews', 'faq'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-4 capitalize transition-colors ${activeTab === tab ? 'border-b-2 border-[#2563EB] text-[#2563EB]' : 'text-slate-500 hover:text-slate-700'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
                {tab === 'reviews' ? `Reviews (${product.reviewCount.toLocaleString()})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <div>
                <p className="text-slate-600 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', lineHeight: 1.8 }}>
                  {product.description}
                  <br /><br />
                  This product has been carefully selected by our editorial team for its quality, relevance, and value. Whether you're a student, professional, or enthusiast, this is a must-have addition to your collection.
                </p>
              </div>
            )}
            {activeTab === 'specs' && (
              <div className="space-y-3">
                {[
                  ['Title', product.title],
                  product.author && ['Author', product.author],
                  product.brand && ['Brand', product.brand],
                  product.pages && ['Pages', `${product.pages} pages`],
                  product.language && ['Language', product.language],
                  ['Category', product.subcategory],
                  ['In Stock', product.inStock ? 'Yes' : 'No'],
                ].filter(Boolean).map((row: any, i: number) => (
                  <div key={i} className="flex gap-4 py-3 border-b border-slate-50 last:border-0">
                    <span className="w-32 flex-shrink-0 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>{row[0]}</span>
                    <span className="text-slate-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 500 }}>{row[1]}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center gap-6 mb-8 p-5 bg-slate-50 rounded-xl">
                  <div className="text-center">
                    <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '48px', color: '#0F172A', lineHeight: 1 }}>{product.rating}</p>
                    <div className="flex mt-1">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} className="text-amber-400 fill-amber-400" />)}</div>
                    <p className="text-slate-400 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{product.reviewCount.toLocaleString()} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map(r => (
                      <div key={r} className="flex items-center gap-2">
                        <span className="w-4 text-right text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{r}</span>
                        <Star size={11} className="text-amber-400 fill-amber-400 flex-shrink-0" />
                        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: `${r === 5 ? 72 : r === 4 ? 18 : r === 3 ? 6 : r === 2 ? 2 : 2}%` }} />
                        </div>
                        <span className="text-slate-400 w-8" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{r === 5 ? '72%' : r === 4 ? '18%' : r === 3 ? '6%' : '2%'}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-5">
                  {fakeReviews.map((review, i) => (
                    <div key={i} className="py-5 border-b border-slate-100 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#0F172A] flex items-center justify-center text-white" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px' }}>{review.name[0]}</div>
                          <div>
                            <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#111827' }}>{review.name}</p>
                            <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{review.date}</p>
                          </div>
                        </div>
                        <div className="flex">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className={s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />)}</div>
                      </div>
                      <p className="text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', lineHeight: 1.7 }}>{review.text}</p>
                      <button className="mt-2 text-slate-400 hover:text-slate-600 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>👍 Helpful ({review.helpful})</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'faq' && (
              <div className="space-y-4">
                {[
                  ['Is this an original / authentic product?', 'Yes, all our products are 100% genuine and sourced directly from publishers, authors or brand-authorized distributors.'],
                  ['What is the delivery time?', 'Standard delivery takes 2–4 business days. Express delivery (1–2 days) is available in select pin codes.'],
                  ['Can I return this product?', 'Yes. We accept returns within 7 days of delivery if the product is in original, unused condition.'],
                  ['Do you offer gift wrapping?', 'Yes! We offer premium navy gift boxes with ribbon for ₹49. Select it at checkout.'],
                ].map(([q, a], i) => (
                  <div key={i} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                    <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>Q: {q}</p>
                    <p className="text-slate-500 mt-1.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: 1.7 }}>{a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-8" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '24px', color: '#0F172A' }}>You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
