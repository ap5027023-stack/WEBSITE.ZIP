import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Package, Heart, MapPin, Bell, RotateCcw, Gift, Star, Settings, ChevronRight, LogOut, Crown, Ticket, MessageCircle, Download, Edit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { products } from '../data';

const navItems = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'rewards', label: 'Rewards', icon: Crown },
  { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const mockOrders = [
  { id: 'BIB-20250601', date: '1 Jun 2025', items: 3, total: 1247, status: 'Delivered', products: products.slice(0, 2) },
  { id: 'BIB-20250518', date: '18 May 2025', items: 1, total: 1299, status: 'Delivered', products: [products[4]] },
  { id: 'BIB-20250502', date: '2 May 2025', items: 2, total: 748, status: 'Cancelled', products: products.slice(1, 3) },
  { id: 'BIB-20250422', date: '22 Apr 2025', items: 1, total: 2499, status: 'Delivered', products: [products[5]] },
];

const statusColor: Record<string, string> = {
  Delivered: 'bg-green-100 text-green-700',
  Processing: 'bg-blue-100 text-[#2563EB]',
  Cancelled: 'bg-red-100 text-red-600',
  Shipped: 'bg-amber-100 text-amber-700',
};

export function UserDashboard() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="mb-8" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '24px', color: '#0F172A' }}>My Account</h1>

        <div className="grid lg:grid-cols-4 gap-7">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-4 text-center">
              <div className="relative inline-block mb-3">
                <div className="w-16 h-16 rounded-full bg-[#0F172A] flex items-center justify-center mx-auto">
                  <span className="text-white" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '24px' }}>P</span>
                </div>
                <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#2563EB] rounded-full flex items-center justify-center text-white">
                  <Edit size={11} />
                </button>
              </div>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '15px', color: '#0F172A' }}>Priya Sharma</p>
              <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>priya@example.com</p>
              <div className="flex items-center justify-center gap-1.5 mt-2 px-3 py-1.5 bg-amber-50 rounded-full">
                <Crown size={12} className="text-amber-500" />
                <span className="text-amber-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 700 }}>Gold Member</span>
              </div>
            </div>

            {/* Biblio Points */}
            <div className="bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] rounded-2xl p-5 mb-4 text-white text-center">
              <p className="text-slate-400 mb-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Biblio Points</p>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '32px' }}>1,240</p>
              <p className="text-amber-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>≈ ₹124 redeemable</p>
              <button className="mt-3 w-full py-2 bg-amber-400 text-[#0F172A] rounded-xl text-sm font-bold hover:bg-amber-300 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 700 }}>Redeem Points</button>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              {navItems.map(item => (
                <button key={item.id} onClick={() => setActiveSection(item.id)} className={`w-full flex items-center gap-3 px-4 py-3.5 border-b border-slate-50 last:border-0 transition-colors ${activeSection === item.id ? 'bg-blue-50 text-[#2563EB]' : 'text-slate-600 hover:bg-slate-50'}`}>
                  <item.icon size={16} />
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 500 }}>{item.label}</span>
                  <ChevronRight size={13} className="ml-auto text-slate-300" />
                </button>
              ))}
              <button className="w-full flex items-center gap-3 px-4 py-3.5 text-rose-500 hover:bg-rose-50 transition-colors">
                <LogOut size={16} />
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 500 }}>Sign Out</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeSection === 'overview' && (
              <div className="space-y-5">
                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Orders', value: '12', icon: Package, color: 'bg-blue-50 text-[#2563EB]' },
                    { label: 'Wishlist Items', value: '7', icon: Heart, color: 'bg-rose-50 text-rose-500' },
                    { label: 'Books Read', value: '34', icon: Star, color: 'bg-amber-50 text-amber-500' },
                    { label: 'Referrals', value: '3', icon: Gift, color: 'bg-green-50 text-green-500' },
                  ].map(stat => (
                    <div key={stat.label} className="bg-white rounded-2xl border border-slate-100 p-5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                        <stat.icon size={18} />
                      </div>
                      <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '24px', color: '#0F172A' }}>{stat.value}</p>
                      <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Recent orders */}
                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>Recent Orders</h3>
                    <button onClick={() => setActiveSection('orders')} className="text-[#2563EB]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 600 }}>View All</button>
                  </div>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 3).map(order => (
                      <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                        <div className="flex -space-x-2">
                          {order.products.slice(0, 2).map(p => (
                            <img key={p.id} src={p.image} alt={p.title} className="w-10 h-12 rounded-lg object-cover border-2 border-white" />
                          ))}
                        </div>
                        <div className="flex-1">
                          <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px', color: '#111827' }}>{order.id}</p>
                          <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{order.date} · {order.items} items</p>
                        </div>
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>₹{order.total.toLocaleString('en-IN')}</span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`} style={{ fontFamily: 'Inter, sans-serif' }}>{order.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Referral */}
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center">
                      <Gift size={18} className="text-[#0F172A]" />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '15px', color: '#0F172A' }}>Refer & Earn</p>
                      <p className="text-amber-700" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Earn ₹100 for every friend who orders</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-amber-200">
                    <Ticket size={14} className="text-amber-500" />
                    <span className="flex-1" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A', letterSpacing: '0.05em' }}>PRIYA-REF-2025</span>
                    <button className="px-3 py-1 bg-amber-400 text-[#0F172A] rounded-lg text-xs font-bold" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>Copy</button>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'orders' && (
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="p-5 border-b border-slate-100">
                  <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Order History</h3>
                </div>
                <div className="divide-y divide-slate-50">
                  {mockOrders.map(order => (
                    <div key={order.id} className="p-5 hover:bg-slate-50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#111827' }}>{order.id}</p>
                          <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Ordered on {order.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`} style={{ fontFamily: 'Inter, sans-serif' }}>{order.status}</span>
                      </div>
                      <div className="flex gap-2 mb-3">
                        {order.products.map(p => (
                          <img key={p.id} src={p.image} alt={p.title} className="w-14 h-18 rounded-xl object-cover" />
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>₹{order.total.toLocaleString('en-IN')}</span>
                        <div className="flex gap-2">
                          {order.status === 'Delivered' && (
                            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500 }}>
                              <Download size={13} /> Invoice
                            </button>
                          )}
                          {order.status === 'Delivered' && (
                            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500 }}>
                              <RotateCcw size={13} /> Return
                            </button>
                          )}
                          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F172A] text-white rounded-lg hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 500 }}>
                            <MessageCircle size={13} /> Support
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'wishlist' && (
              <div className="bg-white rounded-2xl border border-slate-100 p-5">
                <h3 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>My Wishlist</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {products.slice(0, 4).map(p => (
                    <div key={p.id} className="flex gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                      <img src={p.image} alt={p.title} className="w-16 h-20 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="truncate" style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '13px', color: '#111827' }}>{p.title}</p>
                        <p className="text-slate-400 text-xs" style={{ fontFamily: 'Inter, sans-serif' }}>{p.author || p.brand}</p>
                        <p className="mt-1" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: '#0F172A' }}>₹{p.price}</p>
                        <Link to={`/products/${p.id}`} className="mt-1.5 inline-block px-3 py-1.5 bg-[#0F172A] text-white rounded-lg text-xs font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Add to Cart</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'addresses' && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h3 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>Saved Addresses</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Home', name: 'Priya Sharma', address: '14/2, MG Road, Apt 4B, Bangalore, Karnataka 560001', phone: '+91 98765 43210', default: true },
                    { label: 'Office', name: 'Priya Sharma', address: '3rd Floor, Tech Park, Whitefield, Bangalore 560066', phone: '+91 98765 43210', default: false },
                  ].map(addr => (
                    <div key={addr.label} className={`p-4 rounded-xl border-2 ${addr.default ? 'border-[#2563EB] bg-blue-50' : 'border-slate-200'}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ fontFamily: 'Inter, sans-serif', background: addr.default ? '#2563EB' : '#F1F5F9', color: addr.default ? '#fff' : '#64748B' }}>{addr.label}</span>
                          {addr.default && <span className="text-[#2563EB] text-xs font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>Default</span>}
                        </div>
                        <button className="text-slate-400 hover:text-[#2563EB] transition-colors"><Edit size={15} /></button>
                      </div>
                      <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '14px', color: '#111827' }}>{addr.name}</p>
                      <p className="text-slate-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>{addr.address}</p>
                      <p className="text-slate-400 mt-0.5" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{addr.phone}</p>
                    </div>
                  ))}
                  <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 }}>
                    + Add New Address
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'rewards' && (
              <div className="space-y-5">
                <div className="bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] rounded-2xl p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Total Biblio Points</p>
                      <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '48px', lineHeight: 1 }}>1,240</p>
                    </div>
                    <Crown size={48} className="text-amber-400 opacity-60" />
                  </div>
                  <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: '62%' }} />
                  </div>
                  <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>760 more points to reach Platinum tier</p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <h3 className="mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '16px', color: '#0F172A' }}>Points History</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Order BIB-20250601', points: '+120', date: '1 Jun 2025', type: 'earned' },
                      { label: 'Order BIB-20250518', points: '+130', date: '18 May 2025', type: 'earned' },
                      { label: 'Referral Bonus', points: '+100', date: '10 May 2025', type: 'earned' },
                      { label: 'Redeemed', points: '-50', date: '2 May 2025', type: 'spent' },
                    ].map((h, i) => (
                      <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                        <div>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '13px', color: '#111827' }}>{h.label}</p>
                          <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px' }}>{h.date}</p>
                        </div>
                        <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '14px', color: h.type === 'earned' ? '#059669' : '#EF4444' }}>{h.points} pts</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(activeSection === 'settings' || activeSection === 'notifications' || activeSection === 'returns') && (
              <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings size={28} className="text-slate-300" />
                </div>
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '18px', color: '#0F172A' }}>
                  {activeSection === 'settings' ? 'Account Settings' : activeSection === 'notifications' ? 'Notifications' : 'Returns & Refunds'}
                </p>
                <p className="text-slate-400 mt-1" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>This section is available in the full version.</p>
                <Link to="/products" className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 bg-[#0F172A] text-white rounded-xl hover:bg-[#1E293B] transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600 }}>
                  Continue Shopping <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

