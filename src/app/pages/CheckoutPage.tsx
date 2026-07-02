import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { ChevronRight, CreditCard, Smartphone, Banknote, Lock, MapPin, Package, Gift, Tag } from 'lucide-react';
import { useStore } from '../useStore';
import { getCartTotal, getState } from '../store';

const steps = ['Cart', 'Delivery', 'Payment', 'Confirm'];

const paymentMethods = [
  { id: 'upi', label: 'UPI', icon: Smartphone, desc: 'GPay, PhonePe, Paytm & more' },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: Banknote, desc: 'All major banks' },
  { id: 'cod', label: 'Cash on Delivery', icon: Package, desc: 'Pay when delivered' },
];

export function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState('upi');
  const [giftWrap, setGiftWrap] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const store = useStore();
  const total = getCartTotal();
  const navigate = useNavigate();

  const shipping = total >= 999 ? 0 : 49;
  const giftWrapFee = giftWrap ? 49 : 0;
  const discount = couponApplied ? Math.round(total * 0.1) : 0;
  const finalTotal = total + shipping + giftWrapFee - discount;

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    upiId: '', cardNum: '', cardExp: '', cardCvv: '', cardName: '',
    giftNote: '',
  });

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  const handlePlaceOrder = () => {
    navigate('/order-success');
  };

  const inputCls = "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 transition-all placeholder-slate-400 text-slate-800";
  const inputStyle = { fontFamily: 'Inter, sans-serif', fontSize: '14px' };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <Link to="/products" className="text-[#2563EB] hover:underline" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>Products</Link>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>Checkout</span>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-0 mb-10 bg-white rounded-2xl border border-slate-100 p-4">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${i <= step ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-slate-400'}`} style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px' }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`hidden sm:block ${i <= step ? 'text-[#0F172A]' : 'text-slate-400'}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: i === step ? 600 : 400 }}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={`h-px flex-1 mx-2 ${i < step ? 'bg-[#0F172A]' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form area */}
          <div className="lg:col-span-2 space-y-5">
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h2 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Contact & Delivery</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Full Name</label>
                      <input value={form.name} onChange={update('name')} placeholder="Priya Sharma" className={inputCls} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Phone Number</label>
                      <input value={form.phone} onChange={update('phone')} placeholder="+91 98765 43210" className={inputCls} style={inputStyle} />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Email Address</label>
                    <input value={form.email} onChange={update('email')} placeholder="priya@example.com" type="email" className={inputCls} style={inputStyle} />
                  </div>
                  <div>
                    <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Street Address</label>
                    <input value={form.address} onChange={update('address')} placeholder="14/2, MG Road, Apartment 4B" className={inputCls} style={inputStyle} />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>City</label>
                      <input value={form.city} onChange={update('city')} placeholder="Bangalore" className={inputCls} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>State</label>
                      <input value={form.state} onChange={update('state')} placeholder="Karnataka" className={inputCls} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>PIN Code</label>
                      <input value={form.pincode} onChange={update('pincode')} placeholder="560001" className={inputCls} style={inputStyle} />
                    </div>
                  </div>

                  {/* Shipping options */}
                  <div>
                    <label className="block mb-2 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Shipping Option</label>
                    <div className="space-y-2">
                      {[
                        { id: 'standard', label: 'Standard Delivery', sub: 'Delivered in 2–4 business days', price: total >= 999 ? 'Free' : '₹49' },
                        { id: 'express', label: 'Express Delivery', sub: 'Delivered in 1–2 business days', price: '₹99' },
                      ].map(opt => (
                        <label key={opt.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 cursor-pointer hover:border-[#2563EB] transition-colors">
                          <div className="flex items-center gap-3">
                            <input type="radio" name="shipping" defaultChecked={opt.id === 'standard'} className="accent-[#2563EB]" />
                            <div>
                              <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>{opt.label}</p>
                              <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{opt.sub}</p>
                            </div>
                          </div>
                          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: opt.price === 'Free' ? '#059669' : '#0F172A' }}>{opt.price}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Gift wrap */}
                  <label className="flex items-center justify-between p-4 rounded-xl border border-slate-200 cursor-pointer hover:border-amber-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" checked={giftWrap} onChange={e => setGiftWrap(e.target.checked)} className="accent-[#F59E0B]" />
                      <div className="flex items-center gap-2">
                        <Gift size={16} className="text-amber-500" />
                        <div>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>Premium Gift Wrapping</p>
                          <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>Navy gift box with gold ribbon & gift note card</p>
                        </div>
                      </div>
                    </div>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>+₹49</span>
                  </label>
                  {giftWrap && (
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Gift Note (optional)</label>
                      <input value={form.giftNote} onChange={update('giftNote')} placeholder="Happy Birthday! Wishing you a wonderful year of reading..." className={inputCls} style={inputStyle} />
                    </div>
                  )}
                </div>

                <button onClick={() => setStep(2)} className="w-full mt-6 py-3.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors flex items-center justify-center gap-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>
                  Continue to Payment <ChevronRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h2 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Payment Method</h2>

                {/* Payment methods */}
                <div className="space-y-3 mb-6">
                  {paymentMethods.map(method => (
                    <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${payMethod === method.id ? 'border-[#2563EB] bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                      <input type="radio" name="payment" checked={payMethod === method.id} onChange={() => setPayMethod(method.id)} className="accent-[#2563EB]" />
                      <method.icon size={20} className={payMethod === method.id ? 'text-[#2563EB]' : 'text-slate-400'} />
                      <div>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '14px', color: '#0F172A' }}>{method.label}</p>
                        <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* UPI form */}
                {payMethod === 'upi' && (
                  <div>
                    <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>UPI ID</label>
                    <input value={form.upiId} onChange={update('upiId')} placeholder="yourname@upi" className={inputCls} style={inputStyle} />
                  </div>
                )}

                {/* Card form */}
                {payMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Card Number</label>
                      <input value={form.cardNum} onChange={update('cardNum')} placeholder="4242 4242 4242 4242" className={inputCls} style={inputStyle} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Expiry</label>
                        <input value={form.cardExp} onChange={update('cardExp')} placeholder="MM / YY" className={inputCls} style={inputStyle} />
                      </div>
                      <div>
                        <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>CVV</label>
                        <input value={form.cardCvv} onChange={update('cardCvv')} placeholder="•••" type="password" className={inputCls} style={inputStyle} />
                      </div>
                    </div>
                    <div>
                      <label className="block mb-1 text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Name on Card</label>
                      <input value={form.cardName} onChange={update('cardName')} placeholder="PRIYA SHARMA" className={inputCls} style={inputStyle} />
                    </div>
                  </div>
                )}

                <div className="mt-5 p-3 rounded-xl bg-green-50 border border-green-100 flex items-center gap-2">
                  <Lock size={14} className="text-green-600 flex-shrink-0" />
                  <p className="text-green-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Your payment information is encrypted with 256-bit SSL. We never store your card details.</p>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="px-5 py-3.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>Back</button>
                  <button onClick={() => setStep(3)} className="flex-1 py-3.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>Review Order</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h2 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Review & Place Order</h2>
                <div className="space-y-3 mb-6">
                  {store.cart.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                      <img src={item.product.image} alt={item.product.title} className="w-14 h-18 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px', color: '#111827' }}>{item.product.title}</p>
                        <p className="text-slate-400 text-xs">Qty: {item.quantity}</p>
                      </div>
                      <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-slate-50 rounded-xl space-y-2 mb-6">
                  <div className="flex items-center justify-between text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                    <span>Delivery Address:</span>
                    <span className="text-slate-800 font-medium">{form.address || 'Not set'}, {form.city}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                    <span>Payment:</span>
                    <span className="text-slate-800 font-medium">{paymentMethods.find(m => m.id === payMethod)?.label}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="px-5 py-3.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>Back</button>
                  <button onClick={handlePlaceOrder} className="flex-1 py-3.5 bg-[#2563EB] text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 600 }}>
                    <Lock size={16} />
                    Place Order — ₹{finalTotal.toLocaleString('en-IN')}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-100 p-5 sticky top-28">
              <h3 className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>Order Summary</h3>

              <div className="space-y-3 mb-4">
                {store.cart.map(item => (
                  <div key={item.product.id} className="flex items-center gap-2">
                    <img src={item.product.image} alt={item.product.title} className="w-10 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="truncate" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, fontSize: '12px', color: '#111827' }}>{item.product.title}</p>
                      <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>×{item.quantity}</p>
                    </div>
                    <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '13px', color: '#0F172A' }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="flex items-center gap-2 p-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 mb-4">
                <Tag size={13} className="text-slate-400" />
                <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 bg-transparent outline-none text-slate-700 placeholder-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }} />
                <button onClick={() => { if (coupon === 'BOOKS10') setCouponApplied(true); }} className="text-[#2563EB]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600 }}>Apply</button>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-4">
                <div className="flex justify-between text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                  <span>Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                  <span>Shipping</span><span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                {giftWrap && <div className="flex justify-between text-slate-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                  <span>Gift Wrap</span><span>₹49</span>
                </div>}
                {couponApplied && <div className="flex justify-between text-green-600" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>
                  <span>Discount (BOOKS10)</span><span>−₹{discount.toLocaleString('en-IN')}</span>
                </div>}
                <div className="flex justify-between pt-3 border-t border-slate-100">
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>Total</span>
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '20px', color: '#0F172A' }}>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>
                <Lock size={11} />
                <span>Secured by 256-bit SSL encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
