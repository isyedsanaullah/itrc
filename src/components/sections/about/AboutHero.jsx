import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { SectionLabel } from '../../../components/ui/Badge'

export default function AboutHero() {
  return (
    <section
      className="relative min-h-[55vh] flex items-center overflow-hidden bg-fixed bg-cover bg-center pt-24"
      style={{ backgroundImage: "url('/images/about-hero.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 hero-gradient-overlay z-0 pointer-events-none" />

      {/* Background grid */}
      <div className="absolute inset-0 z-[1]"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }}
      />
      {/* Green radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#064d18]/20 rounded-full blur-[150px] pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1c1b1b]/0 via-[#1c1b1b]/0 to-[#1c1b1b] z-[1]" />

      <div className="container-custom relative z-10 py-20">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8 text-xs font-mono text-[#6b6969]"
        >
          <Link to="/" className="hover:text-[#10ad3a] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#a09e9e]">About Us</span>
        </motion.div>

        <div className="max-w-3xl mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionLabel label="Our Story" color="green" className="mb-5" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-white leading-tight mb-6"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)' }}
          >
            A Legacy of{' '}
            <span className="gradient-text-green">Excellence</span>
            <br />Since 1952
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#a09e9e] text-base leading-relaxed mb-8 max-w-xl"
          >
            International Tobacco Redrying Company — proudly representing Pakistan on the world stage for over 70 years.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex items-center gap-4">
            <Link to="/contact" className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#10ad3a] text-white font-semibold text-sm hover:bg-[#0a7a28] transition-all duration-300 shadow-[0_0_25px_rgba(16,173,58,0.35)]">
              Contact Us <MdKeyboardArrowRight size={16} />
            </Link>
            <Link to="/products" className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 text-white font-semibold text-sm hover:border-white/30 hover:bg-white/[0.04] transition-all duration-300">
              Our Products
            </Link>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
        >
          {[
            { val: '70+', label: 'Years of Heritage', sub: 'Industry leadership since 1952' },
            { val: '5', label: 'Excellence Awards', sub: 'Chamber of Commerce recognition' },
            { val: '4', label: 'Global Regions', sub: 'Asia, Europe, Africa, Americas' },
            { val: '50+', label: 'Years of Founder Experience', sub: 'Jan Bahadar Khan\'s legacy' },
          ].map(({ val, label, sub }) => (
            <div key={label} className="p-6 rounded-2xl border border-white/[0.08] bg-black/40 backdrop-blur-md hover:bg-[#10ad3a]/[0.04] hover:border-[#10ad3a]/30 transition-all duration-300">
              <p className="font-display font-bold text-white text-3xl mb-1">{val}</p>
              <p className="text-[#10ad3a] text-xs font-semibold font-mono uppercase tracking-wide mb-1.5">{label}</p>
              <p className="text-[#a09e9e] text-[11px] leading-snug">{sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
