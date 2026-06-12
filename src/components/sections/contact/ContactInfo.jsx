import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { MdEmail, MdPhone, MdLocationOn, MdAccessTime, MdContentCopy, MdVerified } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import GlassCard from '../../ui/GlassCard'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const contactDetails = [
  {
    icon: MdEmail,
    label: 'Email Address',
    primary: 'info@itrcpak.com',
    secondary: 'sales@itrcpak.com',
    href: 'mailto:info@itrcpak.com',
    color: 'green',
    copyText: 'info@itrcpak.com',
  },
  {
    icon: MdPhone,
    label: 'Phone / WhatsApp',
    primary: '+92 42 1234567',
    secondary: '+92 300 1234567 (24/7 Support)',
    href: 'tel:+92421234567',
    color: 'green',
    copyText: '+92 42 1234567',
  },
  {
    icon: MdLocationOn,
    label: 'Headquarters',
    primary: '123 Industrial Zone, Multan Road',
    secondary: 'Lahore, Punjab, Pakistan',
    href: '#map',
    color: 'gold',
    copyText: '123 Industrial Zone, Multan Road, Lahore, Pakistan',
  },
  {
    icon: MdAccessTime,
    label: 'Business Hours',
    primary: 'Monday – Friday: 9:00 AM – 6:00 PM',
    secondary: 'Saturday: 10:00 AM – 2:00 PM (GMT+5)',
    href: null,
    color: 'gold',
    copyText: null,
  },
]

const iconBg = {
  green: 'bg-[#10ad3a]/15 border-[#10ad3a]/30',
  gold: 'bg-[#c9a940]/15 border-[#c9a940]/30'
}
const iconColor = {
  green: 'text-[#10ad3a]',
  gold: 'text-[#c9a940]'
}

export default function ContactInfo() {
  const sectionRef = useRef(null)
  const [copiedIndex, setCopiedIndex] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  const handleCopy = (text, index) => {
    if (!text) return
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="section-padding bg-[#1c1b1b] relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10ad3a]/[0.02] to-transparent" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#10ad3a]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#c9a940]/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #10ad3a 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Contact Details" color="green" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Reach Us <span className="gradient-text-green">Directly</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-2xl mx-auto mt-4 text-sm md:text-base"
          >
            Get in touch with our team for inquiries, support, or to discuss your requirements
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6"
        >
          {contactDetails.map(({ icon: Icon, label, primary, secondary, href, color, copyText }, i) => (
            <motion.div
              key={label}
              variants={fadeInUp}
              custom={i}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="relative group"
            >
              <div className={`
                relative p-6 rounded-2xl h-full flex flex-col gap-4
                bg-gradient-to-br from-black/80 to-black/60
                backdrop-blur-sm border transition-all duration-500
                ${color === 'green'
                  ? 'border-[#10ad3a]/20 hover:border-[#10ad3a]/50 hover:shadow-[0_0_30px_rgba(16,173,58,0.15)]'
                  : 'border-[#c9a940]/20 hover:border-[#c9a940]/40 hover:shadow-[0_0_30px_rgba(201,169,64,0.1)]'
                }
              `}>
                {/* Animated shine effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                {/* Icon with animation */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center ${iconBg[color]} transition-all duration-300`}
                >
                  <Icon size={24} className={iconColor[color]} />
                </motion.div>

                <div className="flex-1">
                  <p className="text-[#6b6969] text-[10px] font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                    {label}
                    {copyText && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleCopy(copyText, i)}
                        className="text-[#6b6969] hover:text-[#10ad3a] transition-colors"
                      >
                        <MdContentCopy size={12} />
                      </motion.button>
                    )}
                  </p>

                  {href ? (
                    <motion.a
                      href={href}
                      whileHover={{ x: 3 }}
                      className={`font-semibold text-sm md:text-base text-white hover:${iconColor[color]} transition-colors duration-300 block mb-1`}
                    >
                      {primary}
                    </motion.a>
                  ) : (
                    <p className="font-semibold text-sm md:text-base text-white block mb-1">{primary}</p>
                  )}

                  <p className="text-[#a09e9e] text-xs md:text-sm leading-relaxed">{secondary}</p>
                </div>

                {/* Copy notification */}
                {copiedIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-[#10ad3a] text-white text-[10px] font-mono whitespace-nowrap"
                  >
                    Copied!
                  </motion.div>
                )}

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional info strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 md:mt-16 p-5 md:p-6 rounded-2xl bg-gradient-to-r from-black/60 to-black/40 backdrop-blur-sm border border-white/10 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <MdVerified className="text-[#10ad3a] text-sm" />
              <span className="text-white/60 text-xs md:text-sm font-mono">24/7 Customer Support</span>
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="text-[#10ad3a] text-sm" />
              <span className="text-white/60 text-xs md:text-sm font-mono">Global Export Services</span>
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="text-[#10ad3a] text-sm" />
              <span className="text-white/60 text-xs md:text-sm font-mono">ISO 9001:2015 Certified</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated bottom line */}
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