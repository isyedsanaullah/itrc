// ProductShowcase.jsx
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { MdKeyboardArrowRight, MdDownload, MdVerified } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const showcaseItems = [
  {
    id: 1,
    name: 'Virginia Gold Premium',
    category: 'Flue-Cured Virginia',
    highlight: 'Grade A • Export Quality',
    tags: ['Export Grade', 'ISO Certified', 'EU Market', 'Premium'],
    description: 'Premium Virginia tobacco with optimal moisture control and consistent nicotine levels, ideal for international cigarette manufacturing. Processed using advanced GLT technology.',
    featured: true,
    specs: ['12.5% Moisture', '2.8-3.2% Nicotine', '18-22% Sugar', 'ISO 9001:2015']
  },
  {
    id: 2,
    name: 'Burley Classic',
    category: 'Burley Tobacco',
    highlight: 'Grade B • High Absorption',
    tags: ['Premium Grade', 'ISO Certified', 'Global Standard'],
    description: 'High-grade Burley tobacco with distinct aroma and superior absorption characteristics, perfect for international blend formulations.',
    featured: false,
    specs: ['13.0% Moisture', '3.5-4.0% Nicotine', '1-2% Sugar', 'HACCP Compliant']
  },
  {
    id: 3,
    name: 'Oriental Aromatic',
    category: 'Oriental Tobacco',
    highlight: 'Grade A • Distinct Flavor',
    tags: ['Export Grade', 'Asia Market', 'Premium Aromatic'],
    description: 'Aromatic Oriental tobacco with distinctive flavor profiles, carefully processed to preserve natural characteristics for premium cigarette blends.',
    featured: false,
    specs: ['11.0% Moisture', '1.8-2.2% Nicotine', '12-16% Sugar', 'GMO Free']
  },
  {
    id: 4,
    name: 'Custom Blend Service',
    category: 'Custom Processing',
    highlight: 'Tailored Solutions',
    tags: ['Custom', 'Contract', 'Flexible', 'B2B'],
    description: 'End-to-end custom tobacco processing solutions including blending, threshing, and redrying according to client specifications with strict quality control.',
    featured: false,
    specs: ['Custom Formulations', 'Batch Traceability', 'Quality Assured', 'Timely Delivery']
  },
]

export default function ProductShowcase() {
  const sectionRef = useRef(null)
  const [expandedCard, setExpandedCard] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const cardsStagger = useTransform(scrollYProgress, [0.1, 0.3], [0.9, 1])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity }}
      className="section-padding bg-[#141313] relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#10ad3a]/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#c9a940]/[0.02] rounded-full blur-[100px]" />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Product Showcase" color="green" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Featured <span className="gradient-text-green">Products & Grades</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-2xl mx-auto mt-4 text-sm md:text-base"
          >
            Explore our premium selection of tobacco products, each crafted with precision and meeting international standards
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {showcaseItems.map(({ id, name, category, highlight, tags, description, featured, specs }, idx) => (
            <motion.div
              key={id}
              variants={fadeInUp}
              custom={idx}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              onHoverStart={() => setExpandedCard(id)}
              onHoverEnd={() => setExpandedCard(null)}
              className={`group relative rounded-2xl border overflow-hidden transition-all duration-500
                ${featured
                  ? 'md:col-span-2 border-[#10ad3a]/30 bg-gradient-to-r from-[#10ad3a]/[0.06] to-transparent hover:border-[#10ad3a]/60'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/30'
                }`}
            >
              {featured && (
                <motion.div
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#10ad3a]/30 to-[#10ad3a]/20 border border-[#10ad3a]/40 z-10"
                >
                  <span className="text-[#10ad3a] text-[10px] font-mono font-bold tracking-widest flex items-center gap-1">
                    <MdVerified size={10} /> FEATURED
                  </span>
                </motion.div>
              )}

              <div className={`p-5 md:p-7 flex flex-col gap-4 ${featured ? 'md:flex-row md:gap-8' : ''}`}>
                {/* Image Slot with animation */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`rounded-xl bg-gradient-to-br from-[#242323] to-[#1a1919] border border-white/[0.06] flex items-center justify-center flex-shrink-0 relative overflow-hidden
                    ${featured ? 'h-48 md:w-80 md:h-auto' : 'h-40'}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#10ad3a]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-[#6b6969] text-xs font-mono z-10">[Product Image]</span>
                </motion.div>

                <div className="flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[#a09e9e] text-[10px] font-mono tracking-widest uppercase">{category}</span>
                    {featured && (
                      <span className="px-2 py-0.5 rounded bg-[#10ad3a]/20 text-[#10ad3a] text-[8px] font-mono font-bold">Bestseller</span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-white text-lg md:text-xl mb-1 group-hover:text-[#10ad3a] transition-colors duration-300">
                    {name}
                  </h3>

                  <p className="text-[#10ad3a] font-mono text-xs md:text-sm mb-3">{highlight}</p>

                  <p className="text-[#a09e9e] text-xs md:text-sm leading-relaxed mb-4 flex-1">
                    {description}
                  </p>

                  {/* Expandable specs section */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: expandedCard === id ? 'auto' : 0,
                      opacity: expandedCard === id ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-2 mb-4 pt-2">
                      {specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <MdVerified size={10} className="text-[#10ad3a]" />
                          <span className="text-white/60 text-[10px] font-mono">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Tags with stagger animation */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {tags.map((tag, idx) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-white/[0.08] text-[#a09e9e] hover:border-[#10ad3a]/40 hover:text-[#10ad3a] transition-all duration-300 cursor-default"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Actions with hover animations */}
                  <div className="flex gap-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/contact"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white text-xs font-semibold hover:shadow-[0_0_20px_rgba(16,173,58,0.3)] transition-all duration-300"
                      >
                        Enquire <MdKeyboardArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/[0.08] text-[#a09e9e] text-xs font-semibold hover:border-white/20 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
                    >
                      <MdDownload size={14} /> Spec Sheet
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Animated border glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#10ad3a]/20 via-transparent to-[#10ad3a]/20" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Animated top and bottom lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      />
    </motion.section>
  )
}