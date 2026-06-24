import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MdKeyboardArrowRight, MdFactory, MdSettings, MdTimeline, MdArchive, MdSpeed, MdVerified } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../../animations/variants'

const gltSteps = [
  { icon: MdSettings, title: 'Conditioning', desc: 'Controlled moisture preparation for optimal processing' },
  { icon: MdTimeline, title: 'Threshing', desc: 'Separation of lamina from stem while preserving quality' },
  { icon: MdFactory, title: 'Redrying', desc: 'Moisture stabilization for long-term preservation' },
  { icon: MdArchive, title: 'Packing', desc: 'Secure and hygienic packing to maintain freshness and traceability' },
]

export default function FacilitiesPreview() {
  const statsRef = useRef(null)
  const isStatsInView = useInView(statsRef, { once: false, margin: "-100px" })

  return (
    <section
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: "url('/images/bg16.png')",
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >

      {/* Enhanced Dark overlay with gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18M20 20.5L17 23M20 20.5L23 23M20 20.5L20 23M20 18V15.5M20 18L17 15.5M20 18L23 15.5M20 18L20 15.5' stroke='%23c9a940' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Animated gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#c9a940]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#c9a940]/20 to-transparent" />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-center">

          {/* ── Left: Visual Block with Enhanced Stats ──────────────── */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            {/* Decorative corner accents */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-l-2 border-t-2 border-[#c9a940]/30 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#c9a940]/30 rounded-br-2xl" />

            {/* Stat floating card */}
            <motion.div
              ref={statsRef}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="rounded-2xl bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-md border border-[#c9a940]/30 p-6 md:p-8 shadow-2xl hover:shadow-[0_0_50px_rgba(201,169,64,0.15)] transition-shadow duration-500"
            >
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {[
                  { val: '4,000 kg/h', label: 'Processing Capacity', icon: MdSpeed, suffix: '' },
                  { val: '70+', label: 'Years Experience', icon: MdVerified, suffix: '' },
                  { val: '15+', label: 'Export Countries', icon: MdFactory, suffix: '' },
                  { val: '100%', label: 'Quality Verified', icon: MdVerified, suffix: '%' },
                ].map(({ val, label, icon: Icon, suffix }, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isStatsInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
                    className="group relative text-center p-3 md:p-4 rounded-xl border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-transparent hover:border-[#c9a940]/30 hover:bg-white/[0.05] transition-all duration-300"
                  >
                    {/* Icon in background */}
                    <Icon className="absolute top-2 right-2 text-[#c9a940]/10 text-2xl group-hover:scale-110 transition-transform duration-300" />

                    <motion.p
                      className="font-display font-bold bg-gradient-to-r from-[#c9a940] to-[#f0c45a] bg-clip-text text-transparent text-xl md:text-2xl lg:text-3xl"
                      initial={{ scale: 0.5 }}
                      animate={isStatsInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.4 + idx * 0.1, type: "spring", stiffness: 200 }}
                    >
                      {val}
                    </motion.p>
                    <p className="text-white/50 text-[9px] md:text-[10px] lg:text-[11px] font-mono uppercase tracking-wide mt-1 group-hover:text-white/70 transition-colors duration-300">
                      {label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Additional info badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isStatsInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="mt-6 pt-4 border-t border-white/10 text-center"
              >
                <p className="text-white/40 text-[10px] font-mono">
                  ISO Certified • HACCP Compliant • Global Standards
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ── Right: Text Content ─────────────── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-80px' }}
            className="order-1 lg:order-2"
          >
            <motion.div variants={fadeInRight}>
              <SectionLabel label="Our Facilities" color="gold" className="mb-4 md:mb-5" />
            </motion.div>

            <motion.h2
              variants={fadeInRight}
              className="font-display font-bold text-white leading-tight mb-4 md:mb-5"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
            >
              Green Leaf Threshing Plant <span className="gradient-text-gold">(GLT)</span>
            </motion.h2>

            <motion.p
              variants={fadeInRight}
              className="text-white/70 leading-relaxed mb-6 md:mb-8 text-sm md:text-base"
            >
              Our Green Leaf Threshing (GLT) Plant marks the first critical phase in our tobacco processing journey. Premium tobacco leaves are transformed through a meticulously managed process that upholds the integrity of each leaf.
            </motion.p>

            {/* GLT Steps with Enhanced Design */}
            <motion.div variants={fadeInRight} className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
              {gltSteps.map(({ icon: Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  whileHover={{ x: 5, transition: { type: "spring", stiffness: 300 } }}
                  className="group flex gap-3 md:gap-4 items-start p-3 md:p-4 rounded-xl border border-white/[0.08] bg-gradient-to-br from-black/50 to-black/30 backdrop-blur-sm hover:border-[#c9a940]/40 hover:bg-black/60 transition-all duration-300"
                >
                  <div className="p-1.5 md:p-2 rounded-lg bg-[#c9a940]/10 group-hover:bg-[#c9a940]/20 transition-colors duration-300 shrink-0">
                    <Icon size={16} className="md:w-5 md:h-5 text-[#c9a940]" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white text-xs md:text-sm font-bold font-display uppercase tracking-wider group-hover:text-[#c9a940] transition-colors duration-300">
                      {title}
                    </h4>
                    <p className="text-white/50 text-[10px] md:text-[11px] mt-1 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                      {desc}
                    </p>
                  </div>
                  {/* Step number indicator */}
                  <div className="text-white/10 font-mono text-xs font-bold">
                    {(idx + 1).toString().padStart(2, '0')}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeInRight}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/facilities"
                  className="group relative inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-xl bg-gradient-to-r from-[#917317] to-[#c9a940] text-white text-sm md:text-base font-semibold hover:from-[#c9a940] hover:to-[#d4b450] transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(201,169,64,0.4)] overflow-hidden"
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <span className="relative z-10">Explore Facilities Process</span>
                  <MdKeyboardArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}