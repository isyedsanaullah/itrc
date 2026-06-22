import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MdKeyboardArrowRight, MdMail } from 'react-icons/md'
import { gsap } from 'gsap'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

export default function HeroSection() {
  const lineRef = useRef(null)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  const words = ['commitment', 'expertise', 'global vision', 'passion', 'precision', 'experience', 'teamwork', 'quality', 'dedication']
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timeout

    const animateText = () => {
      const currentWord = words[wordIndex]

      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.substring(0, displayText.length + 1))
          timeout = setTimeout(animateText, 100)
        } else {
          timeout = setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentWord.substring(0, displayText.length - 1))
          timeout = setTimeout(animateText, 50)
        } else {
          setIsDeleting(false)
          setWordIndex((prev) => (prev + 1) % words.length)
          timeout = setTimeout(animateText, 100)
        }
      }
    }

    timeout = setTimeout(animateText, 100)
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex])

  useEffect(() => {
    if (lineRef.current) {
      gsap.from(lineRef.current, {
        scaleX: 0, duration: 1.2, delay: 0.5,
        ease: 'power3.out', transformOrigin: 'left center'
      })
    }
  }, [])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="relative min-h-screen flex flex-col justify-between items-center overflow-hidden bg-[#1c1b1b]"
    >

      {/* ── Video Background ─────────────────── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/bg-hero.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
      >
        <source src="/images/video1.mp4" type="video/mp4" />
      </video>

      {/* Blackish Overlay */}
      <div className="absolute inset-0 bg-black/50 z-[1] pointer-events-none" />

      {/* ── Gradient Overlays ───────────────────── */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#1c1b1b]/60 via-[#1c1b1b]/40 to-[#1c1b1b]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#1c1b1b]/50 via-transparent to-[#1c1b1b]/50" />

      {/* Green radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#10ad3a]/[0.07] rounded-full blur-[120px] z-[1] pointer-events-none" />

      {/* ── Content ─────────────────────────────── */}
      <div className="relative z-10 container-custom flex-1 flex flex-col justify-center items-center text-center pt-28 pb-16">

        {/* Main Headline - Company Name (Smaller) */}
        <motion.h1
          custom={0} variants={fadeUp} initial="hidden" animate="visible"
          className="font-display font-bold text-white leading-[1.2] tracking-tight mb-4 max-w-4xl mx-auto"
          style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
        >
          INTERNATIONAL TOBACCO<br />
          <span className="gradient-text-green">RE-DRYING COMPANY</span>
        </motion.h1>

        {/* Animated Divider Line */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible" className="w-full flex justify-center mb-6">
          <div
            ref={lineRef}
            className="h-px w-24 bg-gradient-to-r from-transparent via-[#10ad3a] to-transparent"
          />
        </motion.div>

        {/* Tagline with Typewriter Animation */}
        <motion.div
          custom={1.5} variants={fadeUp} initial="hidden" animate="visible"
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#10ad3a]/30 bg-[#10ad3a]/5 backdrop-blur-sm">
            <span className="text-[#a09e9e] text-sm md:text-base font-medium">Built on</span>
            <span className="text-[#10ad3a] text-sm md:text-base font-semibold min-w-[120px] md:min-w-[160px] text-left">
              {displayText}
              <span className="inline-block w-0.5 h-4 md:h-5 bg-[#10ad3a] ml-1 animate-pulse align-middle">|</span>
            </span>
          </div>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          custom={2} variants={fadeUp} initial="hidden" animate="visible"
          className="text-[#a09e9e] max-w-2xl leading-relaxed mb-10 text-sm sm:text-base font-normal"
        >
          International Tobacco Re-drying Company (ITRC) is a fully integrated tobacco processor and exporter based in Swabi, Khyber Pakhtunkhwa, Pakistan. With over seven decades of experience, we serve global markets with premium tobacco products and strict quality controls.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={3} variants={fadeUp} initial="hidden" animate="visible"
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="/about"
            className="group relative flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white font-semibold text-sm tracking-wide hover:shadow-[0_0_40px_rgba(16,173,58,0.5)] transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="relative z-10">Explore More</span>
            <MdKeyboardArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            to="/contact"
            className="group relative flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-sm tracking-wide hover:border-white/40 hover:bg-white/[0.08] transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <MdMail size={16} className="text-[#10ad3a] relative z-10" />
            <span className="relative z-10">Get In Touch</span>
          </Link>
        </motion.div>
      </div>

      {/* ── Bottom Stats Strip ───────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full border-t border-white/[0.06] bg-[#1c1b1b]/80 backdrop-blur-xl py-6"
      >
        <div className="container-custom px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { value: '70+', label: 'Years of Experience', desc: 'Industry leaders since 1952', icon: '🏭' },
              { value: '15+', label: 'Export Countries', desc: 'Serving global markets', icon: '🌍' },
              { value: '10+', label: 'Tobacco Products', desc: 'Rich product portfolio', icon: '🌿' },
              { value: '4000', label: 'kg/h Capacity', desc: 'High-volume production', icon: '⚙️' },
            ].map(({ value, label, desc, icon }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex flex-col items-center justify-center p-4 md:p-5 rounded-2xl border border-white/[0.06] bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-sm hover:border-[#10ad3a]/40 hover:bg-[#10ad3a]/[0.03] transition-all duration-300 group cursor-default"
              >
                <span className="text-2xl md:text-3xl mb-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">{icon}</span>
                <span className="font-display font-bold text-[#10ad3a] text-2xl md:text-3xl mb-1 group-hover:scale-105 transition-transform duration-300">{value}</span>
                <span className="text-white text-xs md:text-sm font-semibold tracking-wide uppercase text-center mb-1">{label}</span>
                <span className="text-[#a09e9e] text-[9px] md:text-[10px] font-mono text-center">{desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}