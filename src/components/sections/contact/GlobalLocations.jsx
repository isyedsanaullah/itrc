import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdLocationOn, MdPhone, MdEmail, MdAccessTime, MdVerified, MdDirections } from 'react-icons/md'

const offices = [
  {
    id: 'pakistan',
    country: 'Pakistan',
    flag: '🇵🇰',
    label: 'Headquarters',
    address: 'Village Shewa, Tehsil Razzar,\nDistrict Swabi, KPK, Pakistan',
    phone: ['+92 345 5757574', '+92 332 8588896'],
    email: 'info@itrcpak.com',
    hours: '24/7 Available',
    color: 'green',
    map: 'https://maps.google.com/?q=Swabi,KPK,Pakistan',
    features: ['Global Export Hub', 'Quality Control Lab', 'Processing Facility']
  },
  {
    id: 'canada',
    country: 'Canada',
    flag: '🇨🇦',
    label: 'Camp Office',
    address: 'Guelph, Ontario,\nCanada',
    phone: ['+1 519 123 4567'],
    email: 'canada@itrcpak.com',
    hours: '24/7 Available',
    color: 'gold',
    map: 'https://maps.google.com/?q=Guelph,Ontario,Canada',
    features: ['North American Hub', 'Sales & Distribution', 'Client Support']
  },
]

const colorMap = {
  green: {
    border: 'border-[#10ad3a]/20 hover:border-[#10ad3a]/50',
    hover: 'hover:bg-[#10ad3a]/[0.04]',
    badge: 'bg-[#10ad3a]/15 text-[#10ad3a] border-[#10ad3a]/30',
    flag: 'border-[#10ad3a]/20 bg-[#10ad3a]/[0.08]',
    icon: 'text-[#10ad3a]',
    btn: 'bg-[#10ad3a]/10 text-[#10ad3a] border-[#10ad3a]/30 hover:bg-[#10ad3a]/20 hover:border-[#10ad3a]/50',
    shadow: 'hover:shadow-[0_0_30px_rgba(16,173,58,0.15)]',
  },
  gold: {
    border: 'border-[#c9a940]/20 hover:border-[#c9a940]/40',
    hover: 'hover:bg-[#c9a940]/[0.04]',
    badge: 'bg-[#c9a940]/15 text-[#c9a940] border-[#c9a940]/30',
    flag: 'border-[#c9a940]/20 bg-[#c9a940]/[0.08]',
    icon: 'text-[#c9a940]',
    btn: 'bg-[#c9a940]/10 text-[#c9a940] border-[#c9a940]/30 hover:bg-[#c9a940]/20 hover:border-[#c9a940]/50',
    shadow: 'hover:shadow-[0_0_30px_rgba(201,169,64,0.1)]',
  },
}

export default function GlobalLocations() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])
  const cardsStagger = useTransform(scrollYProgress, [0.1, 0.3], [0.9, 1])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="section-padding bg-[#1c1b1b] relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10ad3a]/[0.02] to-transparent" />

      {/* Floating orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#10ad3a]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#c9a940]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #10ad3a 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <SectionLabel label="Global Locations" color="green" align="center" className="mb-4 md:mb-5" />
          <h2 className="font-display font-bold text-white mb-3 md:mb-4 px-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}>
            Our <span className="gradient-text-green">Global Presence</span>
          </h2>
          <p className="text-[#a09e9e] text-sm md:text-base max-w-xl mx-auto">
            Two strategic locations to serve our global clientele with local expertise and round-the-clock support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {offices.map((office, i) => {
            const c = colorMap[office.color]
            return (
              <motion.div
                key={office.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group relative p-6 md:p-8 rounded-2xl border transition-all duration-500 ${c.border} ${c.hover} ${c.shadow} bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-sm`}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                {/* Header with animation */}
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl border flex items-center justify-center text-3xl md:text-4xl flex-shrink-0 transition-all duration-300 ${c.flag}`}
                    >
                      {office.flag}
                    </motion.div>
                    <div>
                      <h3 className="text-white font-bold text-lg md:text-xl leading-tight group-hover:translate-x-1 transition-transform duration-300">
                        {office.country}
                      </h3>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.15 + 0.2 }}
                        className={`inline-flex mt-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase ${c.badge}`}
                      >
                        {office.label}
                      </motion.span>
                    </div>
                  </motion.div>

                  {/* Status indicator */}
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10ad3a] animate-pulse" />
                    <span className="text-white/40 text-[8px] font-mono">Active</span>
                  </div>
                </div>

                {/* Details with staggered animations */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.15 + 0.1 }}
                  className="space-y-4"
                >
                  {/* Address */}
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="flex items-start gap-3"
                  >
                    <MdLocationOn size={18} className={`${c.icon} mt-0.5 flex-shrink-0 transition-transform group-hover:scale-110 duration-300`} />
                    <p className="text-white/60 text-sm md:text-base leading-relaxed whitespace-pre-line">{office.address}</p>
                  </motion.div>

                  {/* Phone numbers */}
                  <div className="space-y-2">
                    {office.phone.map((p, idx) => (
                      <motion.div
                        key={p}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 + 0.2 + idx * 0.05 }}
                        className="flex items-center gap-3"
                      >
                        <MdPhone size={16} className={`${c.icon} flex-shrink-0`} />
                        <a href={`tel:${p.replace(/\s/g, '')}`}
                          className="text-white/60 text-sm hover:text-white transition-colors font-mono"
                        >
                          {p}
                        </a>
                      </motion.div>
                    ))}
                  </div>

                  {/* Email */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 + 0.3 }}
                    className="flex items-center gap-3"
                  >
                    <MdEmail size={16} className={`${c.icon} flex-shrink-0`} />
                    <a href={`mailto:${office.email}`}
                      className="text-white/60 text-sm hover:text-white transition-colors"
                    >
                      {office.email}
                    </a>
                  </motion.div>

                  {/* Hours */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 + 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <MdAccessTime size={16} className={`${c.icon} flex-shrink-0`} />
                    <span className="text-white/60 text-sm">{office.hours}</span>
                  </motion.div>
                </motion.div>

                {/* Features badges */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.15 + 0.5 }}
                  className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10"
                >
                  {office.features.map((feature, idx) => (
                    <motion.span
                      key={feature}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.15 + 0.5 + idx * 0.05 }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 text-white/40 text-[9px] md:text-[10px] font-mono"
                    >
                      <MdVerified size={8} className={`${c.icon}`} />
                      {feature}
                    </motion.span>
                  ))}
                </motion.div>

                {/* View on map button with animation */}
                <motion.a
                  href={office.map}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 + 0.6 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-xl border text-xs md:text-sm font-mono font-semibold transition-all duration-300 ${c.btn}`}
                >
                  <MdDirections size={14} />
                  <span>Get Directions</span>
                  <MdLocationOn size={14} className="opacity-70" />
                </motion.a>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 ${office.color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 ${office.color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </motion.div>
            )
          })}
        </div>

        {/* Global reach badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 pt-8 border-t border-white/10"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#10ad3a] animate-ping" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">24/7 Global Support</span>
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="text-[#10ad3a] text-sm" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">ISO 9001:2015 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <MdVerified className="text-[#c9a940] text-sm" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">Export Ready Facilities</span>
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