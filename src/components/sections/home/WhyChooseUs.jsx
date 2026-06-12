import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '../../../animations/variants'
import { MdCheckCircle, MdTimeline, MdAgriculture, MdLocalShipping, MdFactory } from 'react-icons/md'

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

export default function WhyChooseUs() {
  const sectionRef = useRef(null)
  const [visibleSteps, setVisibleSteps] = useState([])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  // Create refs for each step
  const stepRefs = useRef([])

  // Initialize refs array
  useEffect(() => {
    stepRefs.current = stepRefs.current.slice(0, processSteps.length)
  }, [])

  // Track scroll position and update visible steps
  useEffect(() => {
    const handleScroll = () => {
      const newVisibleSteps = []
      stepRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect()
          const windowHeight = window.innerHeight
          // Step is considered visible when it's in the viewport
          if (rect.top < windowHeight * 0.7 && rect.bottom > windowHeight * 0.3) {
            newVisibleSteps.push(index)
          }
        }
      })
      setVisibleSteps(newVisibleSteps)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
      {/* Enhanced Dark overlay with gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/85 via-black/80 to-black/90" />

      {/* Animated background pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L37 23 L40 33 L30 28 L20 33 L23 23 L15 15 L25 15 Z' fill='%2310ad3a' fill-opacity='0.1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '40px'
        }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#10ad3a]/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              y: [null, -30, 30],
              x: [null, 20, -20],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-24 items-start">

          {/* Left: Sticky Header with scroll-based animations */}
          <motion.div
            style={{ opacity, scale }}
            className="lg:sticky lg:top-24 xl:top-32"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel label="Our Workflow" color="green" className="mb-4 md:mb-5" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-white leading-tight mb-4 md:mb-6"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
            >
              Seed to <span className="gradient-text-green">Shipping</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -50 }}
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

            {/* Progress indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              className="hidden lg:block mt-8"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-px bg-[#10ad3a]/40" />
                <span className="text-white/40 text-[10px] font-mono tracking-wider">SCROLL TO EXPLORE</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-4 h-4 border-r border-b border-[#10ad3a]/40 rotate-45"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Steps List with scroll-triggered animations */}
          <div className="flex flex-col gap-3 md:gap-4 lg:gap-5">
            {processSteps.map(({ num, title, description, icon: Icon, details }, i) => {
              const isVisible = visibleSteps.includes(i)

              return (
                <motion.div
                  key={title}
                  ref={el => stepRefs.current[i] = el}
                  initial={{ opacity: 0, x: 50, scale: 0.95 }}
                  animate={{
                    opacity: isVisible ? 1 : 0.3,
                    x: isVisible ? 0 : 50,
                    scale: isVisible ? 1 : 0.95,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: isVisible ? i * 0.1 : 0,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  className="relative group"
                >
                  {/* Connecting line between steps - animated on scroll */}
                  {i < processSteps.length - 1 && (
                    <motion.div
                      className="absolute left-6 top-20 w-px h-12 bg-gradient-to-b from-[#10ad3a]/40 to-transparent"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: isVisible ? 1 : 0 }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                    />
                  )}

                  <motion.div
                    whileHover={{ x: 8, transition: { type: "spring", stiffness: 300 } }}
                    className={`flex gap-4 md:gap-5 p-4 md:p-5 rounded-xl border transition-all duration-400 ${isVisible
                        ? 'border-[#10ad3a]/40 bg-gradient-to-r from-[#10ad3a]/10 to-transparent shadow-[0_0_20px_rgba(16,173,58,0.1)]'
                        : 'border-white/[0.08] bg-black/40 backdrop-blur-sm hover:border-[#10ad3a]/30 hover:bg-[#10ad3a]/[0.05]'
                      }`}
                  >
                    {/* Step Number with Icon - Animated on scroll */}
                    <div className="shrink-0 relative">
                      <motion.div
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center ${isVisible
                            ? 'bg-gradient-to-br from-[#10ad3a]/30 to-[#10ad3a]/10 border border-[#10ad3a]/50'
                            : 'bg-white/[0.05] border border-white/[0.1]'
                          }`}
                        animate={{
                          rotate: isVisible ? [0, 360] : 0,
                          scale: isVisible ? [0.8, 1] : 0.8,
                        }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        whileHover={{ scale: 1.05, rotate: 5 }}
                      >
                        <Icon className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${isVisible ? 'text-[#10ad3a]' : 'text-white/40'}`} />
                      </motion.div>

                      {/* Step number badge with animation */}
                      <motion.div
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#10ad3a]/20 backdrop-blur-sm flex items-center justify-center"
                        animate={{
                          scale: isVisible ? [0, 1.2, 1] : 0,
                          rotate: isVisible ? [0, 360] : 0,
                        }}
                        transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                      >
                        <span className="text-[8px] md:text-[9px] font-mono font-bold text-[#10ad3a]">{num}</span>
                      </motion.div>
                    </div>

                    <div className="flex-1">
                      <motion.h3
                        className="font-display font-semibold text-white text-sm md:text-base lg:text-lg mb-1.5 md:mb-2"
                        animate={{
                          x: isVisible ? 0 : -20,
                          opacity: isVisible ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, delay: i * 0.1 + 0.1 }}
                      >
                        {title}
                      </motion.h3>

                      <motion.p
                        className="text-white/55 text-xs md:text-sm leading-relaxed mb-2"
                        animate={{
                          x: isVisible ? 0 : -15,
                          opacity: isVisible ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                      >
                        {description}
                      </motion.p>

                      {/* Expandable details */}
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: isVisible ? 'auto' : 0,
                          opacity: isVisible ? 1 : 0
                        }}
                        transition={{ duration: 0.3, delay: i * 0.1 + 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-white/10">
                          {details.map((detail, idx) => (
                            <motion.span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[9px] md:text-[10px] font-mono"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
                              transition={{ duration: 0.2, delay: i * 0.1 + 0.4 + idx * 0.05 }}
                            >
                              <MdCheckCircle size={8} className="text-[#10ad3a]" />
                              {detail}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Progress indicator on visible step */}
                    {isVisible && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.1 + 0.3 }}
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                      >
                        <div className="w-1.5 h-8 rounded-full bg-gradient-to-t from-[#10ad3a] to-[#0d8a2e]" />
                      </motion.div>
                    )}

                    {/* Scan line effect on scroll */}
                    {isVisible && (
                      <motion.div
                        className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#10ad3a]/10 to-transparent"
                          animate={{
                            x: ['-100%', '100%'],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 3,
                          }}
                        />
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Scroll progress indicator for this step */}
                  <motion.div
                    className="absolute left-0 bottom-0 h-0.5 bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e]"
                    initial={{ width: 0 }}
                    animate={{ width: isVisible ? '100%' : 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                  />
                </motion.div>
              )
            })}

            {/* Completion badge - animates when last step is visible */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: visibleSteps.includes(processSteps.length - 1) ? 1 : 0.5,
                y: visibleSteps.includes(processSteps.length - 1) ? 0 : 20,
                scale: visibleSteps.includes(processSteps.length - 1) ? 1 : 0.95
              }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#10ad3a]/10 to-transparent border border-[#10ad3a]/20 text-center"
            >
              <p className="text-white/60 text-xs md:text-sm">
                <span className="text-[#10ad3a] font-semibold">✓ End-to-End Control</span> • Complete traceability from farm to port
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