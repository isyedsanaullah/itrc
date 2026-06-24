import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MdKeyboardArrowRight, MdPhone, MdVerified, MdSpeed, MdSecurity } from 'react-icons/md'
import { scaleIn, staggerContainer } from '../../../animations/variants'

export default function CtaSection({ bgImage }) {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])
  const contentY = useTransform(scrollYProgress, [0, 0.3], [50, 0])

  return (
    <motion.section
      ref={sectionRef}
      style={{
        opacity: sectionOpacity,
        scale: sectionScale,
        ...(bgImage && { backgroundImage: `url('${bgImage}')` })
      }}
      className={`py-20 md:py-28 lg:py-32 relative overflow-hidden ${bgImage ? 'bg-fixed bg-cover bg-center' : 'bg-gradient-to-br from-[#141313] to-[#1c1b1b]'}`}
    >
      {/* Enhanced Dark overlay for background image */}
      {bgImage && <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/45 to-black/65 z-0 pointer-events-none" />}

      {/* Animated gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br from-[#064d18]/30 via-transparent to-[#1c1b1b]/40 z-[1] pointer-events-none`} />

      {/* Animated particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#10ad3a]/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              y: [null, -50, 50],
              x: [null, 30, -30],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Floating orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-10 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#10ad3a]/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-10 bottom-1/2 translate-y-1/2 w-[300px] h-[300px] bg-[#c9a940]/10 rounded-full blur-[100px]"
        />
      </div>

      {/* Animated gradient lines */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/60 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/40 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1, delay: 0.2 }}
      />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #10ad3a 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-80px' }}
          className="text-center max-w-4xl mx-auto"
          style={{ y: contentY }}
        >
          {/* Animated badge */}
          <motion.div
            variants={scaleIn}
            whileHover={{ scale: 1.05 }}
            className="inline-block mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10ad3a]/10 border border-[#10ad3a]/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10ad3a] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10ad3a]"></span>
              </span>
              <span className="font-mono text-[#10ad3a] text-[10px] md:text-xs tracking-[0.15em] uppercase font-semibold">
                Ready to Partner?
              </span>
            </span>
          </motion.div>

          {/* Main heading with text animation */}
          <motion.h2
            variants={scaleIn}
            className="font-display font-bold text-white leading-tight mb-6 px-4"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)' }}
          >
            Let's Build Something{' '}
            <motion.span
              className="gradient-text-green inline-block"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: '200% auto' }}
            >
              Exceptional Together
            </motion.span>
          </motion.h2>

          {/* Description with fade animation */}
          <motion.p
            variants={scaleIn}
            className="text-white/60 leading-relaxed mb-8 text-sm md:text-base max-w-2xl mx-auto"
          >
            Whether you're a tobacco manufacturer, international buyer, or industry partner — ITRC has the capacity, expertise, and commitment to meet your requirements.
          </motion.p>

          {/* Trust indicators */}
          <motion.div
            variants={scaleIn}
            className="flex flex-wrap items-center justify-center gap-4 mb-10"
          >
            {[
              { icon: MdVerified, text: 'ISO 9001:2015', color: '#10ad3a' },
              { icon: MdSpeed, text: 'Fast Turnaround', color: '#c9a940' },
              { icon: MdSecurity, text: 'Quality Assured', color: '#10ad3a' }
            ].map((item, idx) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10"
              >
                <item.icon className="text-sm" style={{ color: item.color }} />
                <span className="text-white/50 text-[10px] md:text-xs font-mono">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Buttons with enhanced animations */}
          <motion.div
            variants={scaleIn}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {/* Primary CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                y: [0, -3, 0],
              }}
              transition={{
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 400 }
              }}
            >
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white font-semibold text-sm md:text-base overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(16,173,58,0.5)] transition-all duration-300"
              >
                {/* Button shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Button pulse ring */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 rounded-xl ring-2 ring-[#10ad3a] ring-offset-2 ring-offset-transparent animate-pulse" />
                </div>

                <span className="relative z-10">Start Your Order</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <MdKeyboardArrowRight size={18} />
                </motion.div>
              </Link>
            </motion.div>

            {/* Secondary CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="tel:+923455757574"
                className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-sm md:text-base hover:border-white/40 hover:bg-white/[0.08] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 1, repeat: Infinity, repeatDelay: 3 }}
                >
                  <MdPhone size={18} className="text-[#10ad3a]" />
                </motion.div>
                <span className="relative z-10">Call +92 345 5757574</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Additional trust message */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 pt-6 border-t border-white/10"
          >
            <p className="text-white/30 text-[10px] md:text-xs font-mono">
              🚀 Join 50+ satisfied clients worldwide • 24/7 customer support • Fast response guaranteed
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated corner accents */}
      <motion.div
        className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#10ad3a]/30 rounded-tl-2xl"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <motion.div
        className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#10ad3a]/30 rounded-br-2xl"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
    </motion.section>
  )
}