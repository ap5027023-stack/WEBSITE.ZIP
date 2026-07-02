import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { CheckCircle, Package, Download, Star, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';

const ORDER_ID = `BIB-${Date.now().toString().slice(-8)}`;
const ESTIMATED_DELIVERY = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
})();

const trackingSteps = [
  { label: 'Order Placed', done: true, date: 'Today' },
  { label: 'Order Confirmed', done: true, date: 'Today' },
  { label: 'Packed & Ready', done: false, date: 'Tomorrow' },
  { label: 'Out for Delivery', done: false, date: 'In 2 days' },
  { label: 'Delivered', done: false, date: ESTIMATED_DELIVERY },
];

export function OrderSuccessPage() {
  const confettiRef = useRef(false);

  useEffect(() => {
    if (confettiRef.current) return;
    confettiRef.current = true;
    const fire = (opts: confetti.Options) => confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 }, colors: ['#0F172A', '#2563EB', '#F59E0B', '#FFFFFF'], ...opts });
    fire({ angle: 60, origin: { x: 0, y: 0.6 } });
    setTimeout(() => fire({ angle: 120, origin: { x: 1, y: 0.6 } }), 300);
    setTimeout(() => fire({ angle: 90, origin: { x: 0.5, y: 0.4 } }), 600);
  }, []);

  const recommendations = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Success card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl shadow-slate-100/80"
        >
          <div className="bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] p-10 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring', stiffness: 200 }} className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={36} className="text-white" fill="white" />
            </motion.div>
            <h1 className="text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '28px' }}>Order Placed!</h1>
            <p className="text-slate-300" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px' }}>Thank you for your order. We're getting it ready for you!</p>
          </div>

          <div className="p-8">
            {/* Order info */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: 'Order ID', value: ORDER_ID },
                { label: 'Estimated Delivery', value: ESTIMATED_DELIVERY },
                { label: 'Payment', value: 'UPI — Confirmed' },
                { label: 'Status', value: '✅ Confirmed' },
              ].map(info => (
                <div key={info.label} className="p-4 bg-slate-50 rounded-xl">
                  <p className="text-slate-400 mb-0.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{info.label}</p>
                  <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>{info.value}</p>
                </div>
              ))}
            </div>

            {/* Tracking */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Package size={16} className="text-[#2563EB]" />
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '15px', color: '#0F172A' }}>Order Tracking</h3>
              </div>
              <div className="space-y-1">
                {trackingSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-green-500' : 'bg-slate-100'}`}>
                      {step.done ? <CheckCircle size={16} className="text-white" /> : <div className="w-2 h-2 rounded-full bg-slate-300" />}
                    </div>
                    <div className="flex-1 flex items-center justify-between py-2">
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: step.done ? 600 : 400, color: step.done ? '#0F172A' : '#94A3B8' }}>{step.label}</span>
                      <span className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{step.date}</span>
                    </div>
                    {i < trackingSteps.length - 1 && (
                      <div className="absolute ml-4 mt-8 w-px h-6 bg-slate-100" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                <Download size={16} />
                Download Invoice
              </button>
              <Link to="/" className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
                Continue Shopping
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Rate experience */}
            <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-xl text-center">
              <p className="text-amber-800 mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>Enjoying your purchase? Rate your experience</p>
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <button key={s} className="p-1 hover:scale-110 transition-transform">
                    <Star size={22} className="text-amber-400 fill-amber-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recommendations */}
        <div className="mt-12">
          <h2 className="mb-6 text-center" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '22px', color: '#0F172A' }}>You Might Also Love</h2>
          <div className="grid grid-cols-2 gap-4">
            {recommendations.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
