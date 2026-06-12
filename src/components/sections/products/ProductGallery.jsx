// ProductGallery.jsx
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { MdKeyboardArrowRight, MdZoomIn } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const galleryImages = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  label: `Premium Tobacco Product ${i + 1}`,
  caption: i === 0 ? 'Flue-Cured Virginia Gold Grade' :
    i === 1 ? 'Burley Premium Processing' :
      i === 2 ? 'Oriental Aromatic Series' :
        i === 3 ? 'Quality Control Laboratory' :
          i === 4 ? 'Packaging Facility' :
            i === 5 ? 'Redrying Process' :
              i === 6 ? 'Storage Warehouse' :
                'Export-Ready Shipment',
  aspect: i === 0 || i === 5 ? 'tall' : 'normal',
  image: `/images/product${i + 1}.jpg`
}))

export default function ProductGallery() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="section-padding bg-[#1c1b1b] relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10ad3a]/[0.02] to-transparent" />
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-[#10ad3a]/[0.03] rounded-full blur-[100px]" />

      <div className="container-custom px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Product Gallery" color="gold" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            A Visual Look at Our <span className="gradient-text-gold">Premium Products</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-2xl mx-auto mt-4 text-sm md:text-base"
          >
            Explore our state-of-the-art facilities and premium tobacco products through our visual showcase
          </motion.p>
        </motion.div>

        {/* Masonry-style Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {galleryImages.map(({ id, label, caption }, i) => (
            <motion.div
              key={id}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`group relative rounded-xl overflow-hidden border border-white/[0.06] cursor-pointer hover:border-[#c9a940]/40 transition-all duration-500
                ${id === 1 || id === 6 ? 'row-span-2' : ''}
              `}
            >
              {/* Image placeholder with gradient */}
              <div className={`bg-gradient-to-br from-[#242323] to-[#1a1919] flex items-center justify-center relative overflow-hidden ${id === 1 || id === 6 ? 'h-full min-h-[320px] md:min-h-[400px]' : 'aspect-square'
                }`}>
                <div className="absolute inset-0 bg-gradient-to-br from-[#10ad3a]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* [CONTENT SLOT] Replace with actual images */}
                <span className="text-[#6b6969] text-[10px] md:text-xs font-mono text-center px-2 z-10">
                  {label}
                </span>

                {/* Zoom icon on hover */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center z-20"
                >
                  <MdZoomIn size={32} className="text-white/60" />
                </motion.div>
              </div>

              {/* Hover Overlay with slide-up animation */}
              <motion.div
                initial={{ y: 100 }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 md:p-4"
              >
                <div>
                  <p className="text-white text-[10px] md:text-xs font-mono leading-relaxed">{caption}</p>
                  <p className="text-[#c9a940] text-[8px] md:text-[9px] font-mono mt-1">Click to view details</p>
                </div>
              </motion.div>

              {/* Decorative corner on hover */}
              <div className="absolute top-0 left-0 w-6 h-6 md:w-8 md:h-8 border-t-2 border-l-2 border-[#c9a940]/40 rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA with scroll animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-12 md:mt-16"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-xl bg-gradient-to-r from-[#917317]/20 to-transparent border border-[#917317]/40 hover:border-[#c9a940] text-[#c9a940] text-sm md:text-base font-semibold transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#c9a940]/20 to-transparent" />
              <span className="relative z-10">Request Full Catalogue</span>
              <MdKeyboardArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated bottom line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a940]/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      />
    </motion.section>
  )
}