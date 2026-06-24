import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SectionLabel } from '../../ui/Badge'
import { MdCheckCircle, MdTimeline, MdAgriculture, MdLocalShipping, MdFactory, MdVerified } from 'react-icons/md'

const processSteps = [
  {
    num: '01',
    title: 'Seed Selection & Sowing',
    description: 'High-quality seed stock selection and nursery preparation under strict agronomic control.',
    icon: MdAgriculture,
    color: 'green',
    details: ['Premium seeds', 'Controlled environment', 'Expert agronomists']
  },
  {
    num: '02',
    title: 'Transplantation',
    description: 'Moving seedlings to main fields under controlled soil nutrition and moisture monitoring.',
    icon: MdTimeline,
    color: 'green',
    details: ['Soil testing', 'Moisture control', 'Nutrient optimization']
  },
  {
    num: '03',
    title: 'Harvesting & Collection',
    description: 'Hand-picking mature leaves with field-level grade and color sorting to maximize quality.',
    icon: MdCheckCircle,
    color: 'gold',
    details: ['Hand-picked', 'Grade sorting', 'Quality assurance']
  },
  {
    num: '04',
    title: 'Processing & Manufacturing',
    description: 'Advanced Green Leaf Threshing (GLT) plant processing and moisture stabilization via redrying.',
    icon: MdFactory,
    color: 'green',
    details: ['GLT Technology', 'Moisture control', 'Precision processing']
  },
  {
    num: '05',
    title: 'Packing & Shipping',
    description: 'Export-ready packaging in cardboard cases or bales, meeting international phytosanitary standards.',
    icon: MdLocalShipping,
    color: 'gold',
    details: ['Export-ready', 'Phytosanitary', 'Global standards']
  },
]

const cardFadeUp = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
}

export default function WhyChooseUs() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero12.jpeg')",
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Enhanced Dark overlay with gradient (lighter for premium look) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/55 via-black/45 to-black/65" />

      {/* Animated background pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L37 23 L40 33 L30 28 L20 33 L23 23 L15 15 L25 15 Z' fill='%2310ad3a' fill-opacity='0.1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '40px'
        }} />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-start">

          {/* Left: Sticky Header with scroll-based animations */}
          <motion.div
            style={{ opacity, scale }}
            className="lg:col-span-4 lg:sticky lg:top-24 xl:top-32 space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel label="Our Workflow" color="green" className="mb-4 md:mb-5" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-white leading-tight mb-4 md:mb-6"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
            >
              Seed to <span className="gradient-text-green">Shipping</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 leading-relaxed mb-6 md:mb-8 text-sm md:text-base"
            >
              ITRC maintains a meticulous, quality-assured supply chain from sowing the seeds with contracted growers to delivering premium processed tobacco to international shipping docks.
            </motion.p>

            {/* Enhanced Year Badge with animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="relative w-full aspect-[2/1] max-w-[280px] rounded-2xl overflow-hidden bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-md p-6 md:p-8 flex flex-col justify-center group/year shadow-2xl hover:shadow-[0_0_30px_rgba(16,173,58,0.2)] transition-all duration-500"
            >
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-[#10ad3a]/30"
                animate={{
                  borderColor: ['rgba(16,173,58,0.3)', 'rgba(16,173,58,0.6)', 'rgba(16,173,58,0.3)']
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              <span className="text-white/60 text-[10px] md:text-xs font-mono tracking-widest uppercase mb-1">Established</span>
              <motion.span
                className="font-display font-bold bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Since 1952
              </motion.span>

              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 md:w-10 md:h-10 border-t-2 border-l-2 border-[#10ad3a]/40 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 border-b-2 border-r-2 border-[#10ad3a]/40 rounded-br-2xl" />

              {/* Animated pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  boxShadow: ['0 0 0 0 rgba(16,173,58,0)', '0 0 0 10px rgba(16,173,58,0)', '0 0 0 20px rgba(16,173,58,0)']
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>

          {/* Right: Responsive Grid of Workflow steps + Completion Badge */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {processSteps.map(({ num, title, description, icon: Icon, details }, i) => (
              <motion.div
                key={title}
                variants={cardFadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: '-100px' }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative flex gap-4 p-5 rounded-xl border border-white/[0.08] bg-black/40 backdrop-blur-sm hover:border-[#10ad3a]/40 hover:bg-black/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(16,173,58,0.15)] h-full"
              >
                {/* Step Number with Icon */}
                <div className="shrink-0 relative">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-white/[0.05] border border-white/[0.1] group-hover:bg-[#10ad3a]/10 group-hover:border-[#10ad3a]/30 transition-colors duration-300">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white/55 group-hover:text-[#10ad3a] transition-colors duration-300" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#10ad3a]/20 backdrop-blur-sm flex items-center justify-center border border-[#10ad3a]/30">
                    <span className="text-[9px] font-mono font-bold text-[#10ad3a]">{num}</span>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-white text-sm md:text-base lg:text-lg mb-1.5 group-hover:text-[#10ad3a] transition-colors duration-300">
                    {title}
                  </h3>
                  <p className="text-white/55 text-xs md:text-sm leading-relaxed mb-3">
                    {description}
                  </p>

                  {/* Details tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/10">
                    {details.map((detail, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[9px] md:text-[10px] font-mono"
                      >
                        <MdCheckCircle size={8} className="text-[#10ad3a]" />
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Completion badge in the 6th slot */}
            <motion.div
              variants={cardFadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: '-100px' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="p-5 md:p-6 rounded-xl bg-gradient-to-br from-[#10ad3a]/15 to-[#10ad3a]/5 border border-[#10ad3a]/25 flex flex-col justify-center items-center text-center shadow-lg hover:border-[#10ad3a]/40 hover:shadow-[0_0_20px_rgba(16,173,58,0.15)] transition-all duration-300 h-full"
            >
              <div className="w-12 h-12 rounded-xl bg-[#10ad3a]/20 flex items-center justify-center mb-3">
                <MdVerified size={24} className="text-[#10ad3a]" />
              </div>
              <h4 className="text-white text-xs md:text-sm font-bold font-display uppercase tracking-wider mb-2">
                ✓ End-to-End Control
              </h4>
              <p className="text-white/60 text-xs leading-relaxed max-w-[240px]">
                Complete quality control and origin traceability from seed selection to global shipping.
              </p>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Bottom decorative line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      />

      {/* Scroll progress bar at top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#10ad3a] via-[#0d8a2e] to-[#10ad3a] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </section>
  )
}