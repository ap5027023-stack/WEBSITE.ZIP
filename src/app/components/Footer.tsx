import { Link } from 'react-router';
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-400 rounded flex items-center justify-center">
                <span className="text-[#0F172A] font-bold" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '14px' }}>B</span>
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '20px' }}>Bibliotheca</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', lineHeight: '1.7' }}>
              India's most trusted premium destination for books, stationery & educational supplies. Curated for learners, creators & dreamers.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F59E0B' }}>Explore</h4>
            <ul className="space-y-3">
              {['All Books', 'Stationery', 'New Arrivals', 'Bestsellers', 'Flash Deals', 'Bundle Offers', 'Gift Cards'].map(link => (
                <li key={link}>
                  <Link to="/products" className="text-slate-400 hover:text-white transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F59E0B' }}>Account</h4>
            <ul className="space-y-3">
              {['My Profile', 'Order History', 'Wishlist', 'Track Order', 'Return & Refund', 'Loyalty Rewards', 'Refer & Earn'].map(link => (
                <li key={link}>
                  <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F59E0B' }}>Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-amber-400" />
                14/2 Reading Lane, Connaught Place, New Delhi 110001
              </li>
              <li className="flex items-center gap-2 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                <Phone size={14} className="flex-shrink-0 text-amber-400" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2 text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
                <Mail size={14} className="flex-shrink-0 text-amber-400" />
                hello@bibliotheca.in
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-white mb-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', fontWeight: 600 }}>Customer Support</p>
              <p className="text-slate-400" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>Mon – Sat, 9:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🔒', title: 'Secure Payments', sub: '256-bit SSL encryption' },
            { icon: '🚚', title: 'Free Shipping', sub: 'On orders above ₹999' },
            { icon: '↩️', title: 'Easy Returns', sub: '7-day return policy' },
            { icon: '⭐', title: '4.9 Rating', sub: '50,000+ happy customers' },
          ].map(badge => (
            <div key={badge.title} className="flex items-center gap-3">
              <span style={{ fontSize: '20px' }}>{badge.icon}</span>
              <div>
                <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '12px', color: '#fff' }}>{badge.title}</p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', color: '#64748B' }}>{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>© 2025 Bibliotheca. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(link => (
              <a key={link} href="#" className="text-slate-500 hover:text-slate-300 transition-colors" style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px' }}>{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
