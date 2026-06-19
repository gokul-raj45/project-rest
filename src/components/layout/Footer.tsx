import Link from 'next/link';
import { UtensilsCrossed, Phone, Mail, MapPin, Instagram, Facebook, Youtube, Clock } from 'lucide-react';

const QUICK_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/menu', label: 'Our Menu' },
  { href: '/reservation', label: 'Reserve Table' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-brown-950 border-t border-gold-500/20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-dark-bg" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display text-lg font-bold gold-text">Gokul Garden</div>
                <div className="text-[10px] text-gold-500/60 tracking-[0.2em] uppercase">Restaurant</div>
              </div>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              Where every meal is a celebration of authentic flavors, warm hospitality, and culinary artistry passed down through generations.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-gold-500/30 flex items-center justify-center text-gold-500/60 hover:text-gold-500 hover:border-gold-500 hover:bg-gold-500/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-gold-500 font-semibold mb-5 tracking-wide">Quick Links</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-cream/60 hover:text-gold-500 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500/40 group-hover:bg-gold-500 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-gold-500 font-semibold mb-5 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+919047632485" className="flex items-start gap-3 group">
                  <Phone className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-cream/60 group-hover:text-cream transition-colors">
                    +91 90476 32485<br />+91 90476 32486
                  </span>
                </a>
              </li>
              <li>
                <a href="mailto:info@gokulgarden.com" className="flex items-start gap-3 group">
                  <Mail className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-cream/60 group-hover:text-cream transition-colors">info@gokulgarden.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-cream/60">
                    123 Garden Street,<br />Panruti, Tamil Nadu 607 106
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-gold-500 font-semibold mb-5 tracking-wide">Opening Hours</h3>
            <ul className="space-y-3">
              {[
                { day: 'Mon – Thu', hours: '11:00 AM – 11:00 PM' },
                { day: 'Fri – Sat', hours: '11:00 AM – 11:30 PM' },
                { day: 'Sunday', hours: '10:00 AM – 11:00 PM' },
              ].map(({ day, hours }) => (
                <li key={day} className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-gold-500/70 font-medium">{day}</div>
                    <div className="text-sm text-cream/60">{hours}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 p-3 rounded-lg border border-green-500/30 bg-green-500/5">
              <div className="flex items-center gap-2 text-sm text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-medium">Currently Open</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream/40 text-center sm:text-left">
            © {new Date().getFullYear()} Gokul Garden Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="text-xs text-cream/30 hover:text-gold-500/60 transition-colors">
              Admin
            </Link>
            <span className="text-cream/20">·</span>
            <span className="text-xs text-cream/30">Privacy Policy</span>
            <span className="text-cream/20">·</span>
            <span className="text-xs text-cream/30">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
