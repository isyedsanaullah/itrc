import { Link } from 'react-router-dom'
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { MdKeyboardArrowRight } from 'react-icons/md'

export default function Footer() {
  return (
    <footer className="bg-[#141313] border-t border-white/[0.06] relative overflow-hidden">
      {/* Subtle Green Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#10ad3a]/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom">

        {/* ── Top Strip ─────────────────────────── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 py-8 border-b border-white/[0.06]">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white border border-white/[0.1] shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <img src="/images/logo.png" alt="ITRC Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-base tracking-wide flex items-center gap-1.5">
                ITRC <span className="text-[10px] text-[#c9a940] border border-[#917317]/40 px-1.5 py-0.5 rounded font-mono">SINCE 1952</span>
              </p>
              <p className="text-[9px] text-[#a09e9e] tracking-[0.12em] uppercase font-mono">International Tobacco Redrying Company</p>
            </div>
          </Link>
          <Link
            to="/contact"
            className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[#10ad3a]/40 text-[#10ad3a] text-sm font-semibold hover:bg-[#10ad3a]/10 transition-all duration-300"
          >
            Order Now <MdKeyboardArrowRight size={16} />
          </Link>
        </div>

        {/* ── Main Grid ─────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-14">

          {/* Brand Column */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wide mb-5 font-display">ITRC</h4>
            <p className="text-[#a09e9e] text-sm leading-relaxed mb-6">
              Leading the tobacco industry with excellence, innovation, and seven decades of expertise in premium tobacco processing and export.
            </p>
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="mailto:info@itrcpak.com" className="flex items-center gap-2.5 text-xs text-[#a09e9e] hover:text-[#10ad3a] transition-colors duration-300">
                <span className="w-7 h-7 rounded-lg glass flex items-center justify-center text-[#10ad3a] shrink-0">
                  <MdEmail size={13} />
                </span>
                info@itrcpak.com
              </a>
              <a href="tel:+923455757574" className="flex items-center gap-2.5 text-xs text-[#a09e9e] hover:text-[#10ad3a] transition-colors duration-300">
                <span className="w-7 h-7 rounded-lg glass flex items-center justify-center text-[#10ad3a] shrink-0">
                  <MdPhone size={13} />
                </span>
                +92 345 5757574
              </a>
              <div className="flex items-start gap-2.5 text-xs text-[#a09e9e]">
                <span className="w-7 h-7 rounded-lg glass flex items-center justify-center text-[#10ad3a] shrink-0 mt-0.5">
                  <MdLocationOn size={13} />
                </span>
                Swabi, Khyber Pakhtunkhwa,<br />Pakistan
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:pl-10">
            <h4 className="text-white font-semibold text-sm tracking-wide mb-5 font-display">⚡ Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Products', path: '/products' },
                { label: 'Facilities Process', path: '/facilities' },
                { label: 'Contact Us', path: '/contact' },
              ].map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="text-[#a09e9e] text-sm hover:text-[#10ad3a] transition-colors duration-300 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-2 overflow-hidden transition-all duration-300">
                      <MdKeyboardArrowRight size={12} className="text-[#10ad3a]" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us Column */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wide mb-5 font-display">🌐 Connect With Us</h4>
            <p className="text-[#a09e9e] text-xs mb-4">Follow Our Journey</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/923455757574"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-white/[0.08] text-[#a09e9e] hover:text-[#10ad3a] hover:border-[#10ad3a]/40 bg-white/[0.01] hover:bg-[#10ad3a]/5 transition-all duration-300 text-xs"
              >
                <FaWhatsapp size={14} className="text-[#10ad3a]" />
                <span>Chat on WhatsApp (Quick Response)</span>
              </a>
              <a
                href="mailto:info@itrcpak.com"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-white/[0.08] text-[#a09e9e] hover:text-[#10ad3a] hover:border-[#10ad3a]/40 bg-white/[0.01] hover:bg-[#10ad3a]/5 transition-all duration-300 text-xs"
              >
                <FaEnvelope size={12} className="text-[#10ad3a]" />
                <span>Send Email: info@itrcpak.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-white/[0.06]">
          <p className="text-[#6b6969] text-xs font-mono">
            © 2026 International Tobacco Redrying Company. All rights reserved.
          </p>
          <p className="text-[#6b6969] text-xs font-mono">
            Crafted with ❤️ by <span className="text-white hover:text-[#10ad3a] transition-colors">webTechSolutions</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
