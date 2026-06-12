import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdKeyboardArrowRight } from 'react-icons/md'

const metrics = [
  { val: '4,000 kg/h', label: 'Processing Capacity' },
  { val: '24/7', label: 'Operation' },
  { val: '72 hrs', label: 'Cooling Period' },
  { val: '100%', label: 'Quality Control' },
]

export default function FacilitiesHero() {
  return (
    <section
      className="relative min-h-[58vh] flex items-center overflow-hidden bg-fixed bg-cover bg-center pt-24"
      style={{ backgroundImage: "url('/images/facilities-hero.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 hero-gradient-overlay z-0 pointer-events-none" />

      {/* Grid background */}
      <div className="absolute inset-0 z-[1]"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#064d18]/20 rounded-full blur-[150px] pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1c1b1b] z-[1]" />

      <div className="container-custom relative z-10 py-20">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="flex items-center gap-2 mb-8 text-xs font-mono text-[#6b6969]"
        >
          <Link to="/" className="hover:text-[#10ad3a] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#a09e9e]">Facilities</span>
        </motion.div>

        <div className="max-w-3xl mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <SectionLabel label="Our Infrastructure" color="green" className="mb-5" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-white leading-tight mb-5"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)' }}
          >
            Advanced Facilities &{' '}
            <span className="gradient-text-green">Manufacturing</span> Process
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#a09e9e] text-base leading-relaxed mb-8"
          >
            State-of-the-art infrastructure and precision processing systems for quality tobacco production.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex gap-4">
            <Link to="/contact"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#10ad3a] text-white font-semibold text-sm hover:bg-[#0a7a28] transition-all duration-300 shadow-[0_0_25px_rgba(16,173,58,0.35)]">
              Request a Visit <MdKeyboardArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Metrics bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden"
        >
          {metrics.map(({ val, label }, i) => (
            <div key={label} className="flex flex-col items-center justify-center py-6 px-4 bg-[#1c1b1b] hover:bg-[#10ad3a]/[0.05] transition-colors duration-300">
              <p className="font-display font-bold text-[#10ad3a] text-2xl md:text-3xl mb-1">{val}</p>
              <p className="text-[#6b6969] text-xs font-mono uppercase tracking-wide">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
