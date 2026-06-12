// ProductCategories.jsx
import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import GlassCard from '../../ui/GlassCard'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const categories = [
  {
    id: 'fcv',
    label: 'Flue-Cured Virginia',
    code: 'FCV',
    description: 'Premium Flue-Cured Virginia tobacco varieties processed with precision, offering consistent quality and optimal moisture control for international markets.',
    products: [
      { name: 'Virginia Gold', grade: 'VGL-01', spec: 'Moisture: 12.5% ± 0.5%, Nicotine: 2.8-3.2%, Sugar: 18-22%' },
      { name: 'Virginia Bright', grade: 'VBR-02', spec: 'Moisture: 12.0% ± 0.5%, Nicotine: 2.5-2.9%, Sugar: 20-24%' },
      { name: 'Virginia Special', grade: 'VSP-03', spec: 'Moisture: 11.5% ± 0.5%, Nicotine: 3.0-3.5%, Sugar: 16-20%' },
    ],
  },
  {
    id: 'burley',
    label: 'Burley Tobacco',
    code: 'BLY',
    description: 'High-grade Burley tobacco with distinct aroma and absorption characteristics, ideal for international blend formulations.',
    products: [
      { name: 'Burley Classic', grade: 'BCL-01', spec: 'Moisture: 13.0% ± 0.5%, Nicotine: 3.5-4.0%, Sugar: 1-2%' },
      { name: 'Burley Premium', grade: 'BPR-02', spec: 'Moisture: 12.5% ± 0.5%, Nicotine: 3.8-4.2%, Sugar: 1.5-2.5%' },
    ],
  },
  {
    id: 'oriental',
    label: 'Oriental Tobacco',
    code: 'ORT',
    description: 'Aromatic Oriental tobacco varieties known for their distinctive flavor profiles, perfect for premium cigarette blends.',
    products: [
      { name: 'Oriental Classic', grade: 'OCL-01', spec: 'Moisture: 11.0% ± 0.5%, Nicotine: 1.8-2.2%, Sugar: 12-16%' },
      { name: 'Oriental Aromatic', grade: 'OAR-02', spec: 'Moisture: 10.5% ± 0.5%, Nicotine: 2.0-2.4%, Sugar: 14-18%' },
    ],
  },
  {
    id: 'custom',
    label: 'Custom Processing',
    code: 'CSP',
    description: 'Tailored tobacco processing solutions including blending, threshing, and redrying according to client specifications.',
    products: [
      { name: 'Custom Blend Service', grade: 'CBS-01', spec: 'Custom formulations based on client requirements, strict quality control, and batch traceability' },
    ],
  },
]

export default function ProductCategories() {
  const [active, setActive] = useState('fcv')
  const sectionRef = useRef(null)
  const current = categories.find(c => c.id === active)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionY = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, -50])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, y: sectionY }}
      className="section-padding bg-[#1c1b1b] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#10ad3a]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a940]/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Product Categories" color="green" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Our <span className="gradient-text-green">Processing Portfolio</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-2xl mx-auto mt-4 text-sm md:text-base"
          >
            Discover our comprehensive range of tobacco processing capabilities, from premium leaf varieties to custom solutions
          </motion.p>
        </motion.div>

        {/* Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-12"
        >
          {categories.map(({ id, label, code }) => (
            <motion.button
              key={id}
              onClick={() => setActive(id)}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold font-mono tracking-wide transition-all duration-300
                ${active === id
                  ? 'bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white shadow-[0_0_25px_rgba(16,173,58,0.4)]'
                  : 'border border-white/[0.08] text-[#a09e9e] hover:border-[#10ad3a]/40 hover:text-white bg-white/[0.02] hover:bg-white/[0.05]'
                }`}
            >
              {code} — {label}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="grid lg:grid-cols-3 gap-6 md:gap-8"
          >
            {/* Description Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-1"
            >
              <GlassCard variant="green" className="p-6 md:p-7 h-full flex flex-col hover:shadow-[0_0_30px_rgba(16,173,58,0.15)] transition-shadow duration-500">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="font-mono text-[#10ad3a] text-xs tracking-widest mb-3"
                >
                  {current.code}
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-display font-bold text-white text-xl md:text-2xl mb-4"
                >
                  {current.label}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-[#a09e9e] text-sm leading-relaxed flex-1"
                >
                  {current.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link to="/contact" className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#10ad3a] hover:gap-3 transition-all duration-300 group">
                    Request Specifications
                    <MdKeyboardArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </motion.div>
              </GlassCard>
            </motion.div>

            {/* Products List */}
            <div className="lg:col-span-2 flex flex-col gap-3 md:gap-4">
              {current.products.map(({ name, grade, spec }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 8, transition: { type: "spring", stiffness: 300 } }}
                  className="group relative flex items-start gap-4 md:gap-5 p-4 md:p-5 rounded-xl border border-white/[0.06] bg-gradient-to-r from-white/[0.02] to-transparent hover:border-[#10ad3a]/30 hover:bg-[#10ad3a]/[0.03] transition-all duration-400"
                >
                  <div className="shrink-0 px-3 py-1.5 rounded-lg bg-[#10ad3a]/10 border border-[#10ad3a]/20 group-hover:bg-[#10ad3a]/20 transition-all duration-300">
                    <span className="font-mono text-[#10ad3a] text-[10px] md:text-[11px] font-bold">{grade}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display font-semibold text-white text-sm md:text-base mb-1 group-hover:text-[#10ad3a] transition-colors duration-300">
                      {name}
                    </h4>
                    <p className="text-[#a09e9e] text-xs md:text-sm leading-relaxed">{spec}</p>
                  </div>
                  <MdKeyboardArrowRight size={18} className="text-[#6b6969] group-hover:text-[#10ad3a] group-hover:translate-x-1 transition-all duration-300 mt-1" />

                  {/* Hover line effect */}
                  <div className="absolute inset-0 rounded-xl pointer-events-none overflow-hidden">
                    <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  )
}