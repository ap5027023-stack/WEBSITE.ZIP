import { useState } from 'react';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import type { Product } from '../data';
import { addToCart, toggleWishlist, getState } from '../store';
import { useStore } from '../useStore';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const store = useStore();
  const isWishlisted = store.wishlist.includes(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`"${product.title}" added to cart`, { duration: 2000 });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', { duration: 1500 });
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-100/80 transition-all duration-300"
    >
      <Link to={`/products/${product.id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-slate-50" style={{ aspectRatio: '3/4' }}>
          {!imageLoaded && (
            <div className="absolute inset-0 bg-slate-100 animate-pulse" />
          )}
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badge && (
              <span className="px-2.5 py-1 rounded-lg text-white" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 700, letterSpacing: '0.04em', background: product.badge === 'Bestseller' ? '#0F172A' : product.badge === 'Trending' ? '#2563EB' : product.badge === 'Premium' ? '#92400E' : '#047857' }}>
                {product.badge}
              </span>
            )}
            {discount >= 10 && (
              <span className="px-2.5 py-1 bg-rose-500 text-white rounded-lg" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', fontWeight: 700 }}>
                -{discount}%
              </span>
            )}
          </div>

          {/* Hover actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
            <button onClick={handleWishlist} className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-md transition-colors ${isWishlisted ? 'bg-rose-500 text-white' : 'bg-white text-slate-600 hover:text-rose-500'}`}>
              <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
            <Link to={`/products/${product.id}`} className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-md text-slate-600 hover:text-[#2563EB] transition-colors" onClick={e => e.stopPropagation()}>
              <Eye size={14} />
            </Link>
          </div>

          {/* Add to cart - bottom overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button onClick={handleAddToCart} className="w-full py-2.5 bg-[#0F172A] text-white rounded-xl flex items-center justify-center gap-2 hover:bg-[#1E293B] transition-colors">
              <ShoppingBag size={14} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>Add to Cart</span>
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-[#2563EB] mb-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>{product.subcategory}</p>
          <h3 className="mb-0.5 line-clamp-2" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#111827', lineHeight: '1.4' }}>{product.title}</h3>
          {(product.author || product.brand) && (
            <p className="text-slate-400 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{product.author || product.brand}</p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={11} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />
              ))}
            </div>
            <span className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>({product.reviewCount.toLocaleString('en-IN')})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '17px', color: '#0F172A' }}>₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-slate-400 line-through" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>₹{product.originalPrice}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
