import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdKeyboardArrowRight, MdPhone, MdEmail, MdWhatsapp } from 'react-icons/md'

export default function ContactHero() {
  return (
    <section
      className="relative min-h-[50vh] flex items-center overflow-hidden bg-fixed bg-cover bg-center pt-24"
      style={{ backgroundImage: "url('/images/contact-hero.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 hero-gradient-overlay z-0 pointer-events-none" />

      <div className="absolute inset-0 z-[1]"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#064d18]/18 rounded-full blur-[150px] pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1c1b1b] z-[1]" />

      <div className="container-custom relative z-10 py-20">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mb-8 text-xs font-mono text-[#6b6969]"
        >
          <Link to="/" className="hover:text-[#10ad3a] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#a09e9e]">Contact</span>
        </motion.div>

        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <SectionLabel label="Get In Touch" color="green" className="mb-5" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-white leading-tight mb-5"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)' }}
          >
            Let's Start a{' '}
            <span className="gradient-text-green">Conversation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#a09e9e] text-base leading-relaxed mb-10 max-w-xl"
          >
            Reach out to us through multiple channels. We're here to help and answer any questions you might have about our premium tobacco products.
          </motion.p>

          {/* Quick action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-3"
          >
            <a href="tel:+923455757574"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10ad3a] text-white font-semibold text-sm hover:bg-[#0a7a28] transition-all duration-300 shadow-[0_0_25px_rgba(16,173,58,0.35)]">
              <MdPhone size={17} /> Call Now
            </a>
            <a href="https://wa.me/923455757574" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[#10ad3a]/40 text-[#10ad3a] font-semibold text-sm hover:bg-[#10ad3a]/10 transition-all duration-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              WhatsApp
            </a>
            <a href="mailto:info@itrcpak.com"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white font-semibold text-sm hover:border-white/30 hover:bg-white/[0.04] transition-all duration-300">
              <MdEmail size={17} /> Email Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
