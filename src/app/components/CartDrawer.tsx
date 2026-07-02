import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router';
import { useStore } from '../useStore';
import { setCartOpen, removeFromCart, updateQty, getCartTotal } from '../store';
import { motion, AnimatePresence } from 'motion/react';

const FREE_SHIPPING_THRESHOLD = 999;

export function CartDrawer() {
  const store = useStore();
  const total = getCartTotal();
  const progress = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - total, 0);

  if (!store.isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100]">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        />

        {/* Drawer */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#0F172A]" />
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', color: '#0F172A' }}>
                My Cart
              </span>
              {store.cart.length > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-[#2563EB] text-white rounded-full" style={{ fontSize: '11px', fontFamily: 'Inter, sans-serif' }}>
                  {store.cart.reduce((s, i) => s + i.quantity, 0)} items
                </span>
              )}
            </div>
            <button onClick={() => setCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <X size={18} />
            </button>
          </div>

          {store.cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-slate-300" />
              </div>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '16px', color: '#0F172A' }}>Your cart is empty</p>
              <p className="text-slate-400 mt-1 mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>Add some books or stationery to get started</p>
              <button onClick={() => setCartOpen(false)} className="px-6 py-2.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Free shipping bar */}
              <div className="px-5 py-3 bg-amber-50 border-b border-amber-100">
                {remaining > 0 ? (
                  <p className="text-amber-700 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>
                    Add <span className="font-semibold">₹{remaining}</span> more for free shipping!
                  </p>
                ) : (
                  <p className="text-green-700 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600 }}>
                    🎉 You qualify for free shipping!
                  </p>
                )}
                <div className="w-full h-1.5 bg-amber-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {store.cart.map(item => (
                  <motion.div key={item.product.id} layout className="flex gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                    <img src={item.product.image} alt={item.product.title} className="w-16 h-20 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '13px', color: '#111827' }}>{item.product.title}</p>
                      <p className="text-slate-400 text-xs mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{item.product.author || item.product.brand}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '15px', color: '#0F172A' }}>₹{item.product.price}</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>{item.quantity}</span>
                          <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                            <Plus size={12} />
                          </button>
                          <button onClick={() => removeFromCart(item.product.id)} className="w-6 h-6 rounded-lg flex items-center justify-center text-rose-400 hover:bg-rose-50 transition-colors ml-1">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Coupon */}
              <div className="px-5 py-3 border-t border-slate-100">
                <div className="flex items-center gap-2 p-3 rounded-xl border border-dashed border-slate-200 bg-slate-50">
                  <Tag size={14} className="text-slate-400" />
                  <input type="text" placeholder="Enter coupon code" className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }} />
                  <button className="text-[#2563EB] hover:text-blue-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>Apply</button>
                </div>
              </div>

              {/* Footer */}
              <div className="p-5 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>Subtotal</span>
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <Link to="/checkout" onClick={() => setCartOpen(false)} className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors">
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </Link>
                <button onClick={() => setCartOpen(false)} className="w-full py-2.5 text-center text-slate-500 hover:text-slate-800 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                  Continue Shopping
                </button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
