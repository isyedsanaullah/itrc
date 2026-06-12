import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { fadeInUp, staggerContainer } from '../../../animations/variants'
import { SectionLabel } from '../../ui/Badge'

export default function ProductsHero() {
  return (
    <section className="relative min-h-[55vh] flex items-end pb-20 pt-40 bg-[#1c1b1b] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#064d18]/30 via-[#1c1b1b] to-[#1c1b1b]" />
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.03) 1px, transparent 1px)', backgroundSize: '80px 80px' }}
      />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-[#10ad3a]/[0.07] rounded-full blur-[100px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-6 text-xs font-mono text-[#6b6969]"
        >
          <Link to="/" className="hover:text-[#10ad3a] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#a09e9e]">Products</span>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeInUp}><SectionLabel label="Products" color="green" className="mb-5" /></motion.div>
          <motion.h1 variants={fadeInUp} className="font-display font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Premium Tobacco <span className="gradient-text-green">Processing</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-[#a09e9e] max-w-2xl leading-relaxed text-sm">
            {/* [CONTENT SLOT] Products page hero description */}
            Explore ITRC's full portfolio of redried tobacco products — crafted with precision, consistency, and a commitment to international grade standards.
          </motion.p>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/30 to-transparent" />
    </section>
  )
}
