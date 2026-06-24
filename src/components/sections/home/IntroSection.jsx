import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MdKeyboardArrowRight, MdVerified, MdPrecisionManufacturing, MdEco } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import GlassCard from '../../ui/GlassCard'
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, fadeIn } from '../../../animations/variants'

const fadeInRightGlass = {
  hidden:  { x: 50 },
  visible: {
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

const features = [
  {
    icon: MdVerified,
    title: 'Quality Assurance',
    description: 'Rigorous quality checks at every stage of processing',
    color: 'green'
  },
  {
    icon: MdPrecisionManufacturing,
    title: 'Advanced Technology',
    description: 'State-of-the-art equipment for precision processing',
    color: 'gold'
  },
  {
    icon: MdEco,
    title: 'Sustainable Sourcing',
    description: 'Ethical and sustainable tobacco sourcing practices',
    color: 'green'
  }
]

export default function IntroSection() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])
  const contentY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="relative py-16 md:py-24 lg:py-32 overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/bg13.png')",
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Enhanced Dark overlay with gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

      {/* Subtle pattern overlay for texture */}
      <div className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-start lg:items-center">

          {/* ── Left: Text Content ──────────────── */}
          <motion.div
            style={{ y: contentY }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-80px' }}
            className="space-y-4 md:space-y-5 lg:space-y-6"
          >
            <motion.div variants={fadeInLeft}>
              <SectionLabel label="Our Philosophy" color="green" className="mb-3 md:mb-4 lg:mb-5" />
            </motion.div>

            <motion.h2
              variants={fadeInLeft}
              className="font-display font-bold text-white leading-[1.2] md:leading-[1.25]"
              style={{ fontSize: 'clamp(1.75rem, 5vw, 2.8rem)' }}
            >
              A Seamless, End-to-End <span className="gradient-text-green">Tobacco Processing Journey</span>
            </motion.h2>

            <motion.p
              variants={fadeInLeft}
              className="text-white/70 md:text-white/75 leading-relaxed text-sm sm:text-base"
            >
              From sourcing to processing, blending to packing, our integrated approach ensures traceability, consistency, and customer satisfaction across the entire supply chain.
            </motion.p>

            <motion.div
              variants={fadeInLeft}
              className="border-l-3 border-[#10ad3a] pl-4 md:pl-5 py-2 md:py-3 bg-gradient-to-r from-[#10ad3a]/[0.08] to-transparent rounded-r-lg"
            >
              <p className="text-white font-semibold italic text-sm sm:text-base leading-relaxed">
                "We don't just process tobacco — We craft the foundation of exceptional smoking experience"
              </p>
            </motion.div>

            <motion.div
              variants={fadeInLeft}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2"
            >
              <Link
                to="/about"
                className="group flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-xl bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white text-sm md:text-base font-semibold hover:from-[#0d8a2e] hover:to-[#0a7024] transition-all duration-300 shadow-lg hover:shadow-[#10ad3a]/30 hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span>Explore More</span>
                <MdKeyboardArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/facilities"
                className="group flex items-center justify-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-xl border border-white/30 text-white text-sm md:text-base font-medium hover:bg-white/[0.1] hover:border-white/50 transition-all duration-300 backdrop-blur-sm"
              >
                <span>View Facilities</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right: Feature Cards ──────────────── */}
          <motion.div
            style={{ y: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50]) }}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-80px' }}
            className="flex flex-col gap-3 md:gap-4 mt-8 lg:mt-0"
          >
            {features.map(({ icon: Icon, title, description, color }, i) => (
              <motion.div
                key={title}
                variants={fadeInRightGlass}
                custom={i}
                whileHover={{ x: 8, transition: { type: "spring", stiffness: 300 } }}
              >
                <GlassCard
                  variant={color}
                  hoverable
                  className="p-4 md:p-5 lg:p-6 bg-black/40 backdrop-blur-md hover:bg-black/50 transition-all duration-300 border border-white/10 hover:border-white/20"
                >
                  <motion.div
                    variants={fadeIn}
                    className="w-full flex items-start gap-3 md:gap-4"
                  >
                    <div className={`p-2.5 md:p-3 rounded-xl shrink-0 transition-all duration-300 ${color === 'green'
                      ? 'bg-[#10ad3a]/20 text-[#10ad3a] group-hover:bg-[#10ad3a]/30'
                      : 'bg-[#c9a940]/20 text-[#c9a940] group-hover:bg-[#c9a940]/30'
                      }`}>
                      <Icon size={20} className="md:w-6 md:h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-white text-sm md:text-base lg:text-lg mb-1">
                        {title}
                      </h3>
                      <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                        {description}
                      </p>
                    </div>
                    {/* Decorative arrow indicator on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white/30">
                      <MdKeyboardArrowRight size={20} />
                    </div>
                  </motion.div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Animated bottom gradient line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      />
    </motion.section>
  )
}