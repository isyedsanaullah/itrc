import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdLocationOn, MdOpenInNew, MdVerified, MdDirections, MdShare } from 'react-icons/md'

const MAP_EMBED_URL = 'https://www.google.com/maps?q=Swabi,+KPK,+Pakistan&output=embed'
const MAP_LINK = 'https://maps.google.com/?q=Village+Shewa,+Tehsil+Razzar,+District+Swabi,+KPK,+Pakistan'

const pins = [
  {
    label: 'Pakistan HQ',
    sub: 'Swabi, KPK',
    flag: '🇵🇰',
    color: 'green',
    address: 'Village Shewa, Tehsil Razzar, District Swabi, KPK',
    phone: '+92 42 1234567',
    email: 'info@itrcpak.com'
  },
  {
    label: 'Canada Office',
    sub: 'Guelph, Ontario',
    flag: '🇨🇦',
    color: 'gold',
    address: '123 Industrial Parkway, Guelph, Ontario, Canada',
    phone: '+1 519 123 4567',
    email: 'canada@itrcpak.com'
  },
]

const socialLinks = [
  { name: 'LinkedIn', url: 'https://linkedin.com/company/itrc', icon: 'in', color: '#0A66C2' },
  { name: 'Facebook', url: 'https://facebook.com/itrcpak', icon: 'fb', color: '#1877F2' },
  { name: 'Twitter', url: 'https://twitter.com/itrcpak', icon: 'x', color: '#1DA1F2' },
  { name: 'WhatsApp', url: 'https://wa.me/923455757574', icon: 'wa', color: '#25D366' },
]

export default function ContactMap() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])
  const mapScale = useTransform(scrollYProgress, [0.1, 0.3], [0.9, 1])

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity: sectionOpacity, scale: sectionScale }}
      className="section-padding bg-[#1c1b1b] relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#10ad3a]/[0.02] to-transparent" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#10ad3a]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.3) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <SectionLabel label="Find Us" color="green" align="center" className="mb-4 md:mb-5" />
          <motion.h2
            className="font-display font-bold text-white px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Our <span className="gradient-text-green">Global Presence</span>
          </motion.h2>
          <motion.p
            className="text-[#a09e9e] max-w-2xl mx-auto mt-4 text-sm md:text-base"
          >
            Visit our headquarters or connect with our international offices for inquiries and support
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Map Section */}
          <motion.div
            style={{ scale: mapScale }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-white/[0.1] bg-gradient-to-br from-black/80 to-black/60 shadow-2xl"
          >
            <div className="relative" style={{ minHeight: '420px' }}>
              {/* Map iframe with enhanced styling */}
              <iframe
                title="ITRC Pakistan HQ Map"
                src="https://maps.google.com/maps?q=Shewa,%20Swabi,%20KPK,%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  border: 0,
                  filter: 'grayscale(100%) invert(90%) hue-rotate(110deg) brightness(85%) contrast(95%)',
                }}
                allowFullScreen
                loading="lazy"
              />

              {/* Dark overlay for better contrast */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/30" />

              {/* Map overlay content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md rounded-xl p-3 border border-white/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <MdLocationOn className="text-[#10ad3a] text-lg" />
                    <span className="text-white/80 text-xs font-mono">Village Shewa, Tehsil Razzar, Swabi, KPK</span>
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#10ad3a]/20 border border-[#10ad3a]/40 text-[#10ad3a] text-[10px] font-mono hover:bg-[#10ad3a]/30 transition-all duration-300"
                  >
                    Get Directions <MdOpenInNew size={12} />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Location Cards Section */}
          <div className="flex flex-col gap-4">
            {pins.map(({ label, sub, flag, color, address, phone, email }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className={`
                  relative p-6 rounded-2xl border transition-all duration-500
                  bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-sm
                  ${color === 'green'
                    ? 'border-[#10ad3a]/20 hover:border-[#10ad3a]/50 hover:shadow-[0_0_30px_rgba(16,173,58,0.15)]'
                    : 'border-[#c9a940]/20 hover:border-[#c9a940]/40 hover:shadow-[0_0_30px_rgba(201,169,64,0.1)]'
                  }
                `}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                <div className="flex items-start gap-3 mb-4">
                  <motion.span
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="text-3xl"
                  >
                    {flag}
                  </motion.span>
                  <div className="flex-1">
                    <p className="text-white font-bold text-base md:text-lg">{label}</p>
                    <p className={`text-xs font-mono mt-0.5 ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`}>
                      {sub}
                    </p>
                  </div>
                  {/* Status badge */}
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10ad3a] animate-pulse" />
                    <span className="text-white/40 text-[8px] font-mono">Active</span>
                  </div>
                </div>

                {/* Address with icon */}
                <div className="mb-3">
                  <div className="flex items-start gap-2 text-white/60 text-xs">
                    <MdLocationOn size={14} className={`flex-shrink-0 mt-0.5 ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`} />
                    <span className="leading-relaxed">{address}</span>
                  </div>
                </div>

                {/* Additional contact info */}
                <div className="space-y-1.5 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-white/40 text-[10px] font-mono">
                    <span className={`${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`}>📞</span>
                    <span>{phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/40 text-[10px] font-mono">
                    <span className={`${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`}>✉</span>
                    <span>{email}</span>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </motion.div>
            ))}

            {/* Social Links Card - Darker version */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-sm hover:border-[#10ad3a]/30 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-[#6b6969] text-[10px] font-mono uppercase tracking-widest flex items-center gap-2">
                  <MdShare size={12} /> Connect With Us
                </p>
                <MdVerified className="text-[#10ad3a] text-sm opacity-50" />
              </div>

              <div className="flex gap-3">
                {socialLinks.map(({ name, url, icon, color }) => (
                  <motion.a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 overflow-hidden"
                    style={{ '--hover-color': color }}
                  >
                    {/* Hover background */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: color, opacity: 0.2 }}
                    />

                    {icon === 'in' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    )}
                    {icon === 'fb' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    )}
                    {icon === 'x' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    )}
                    {icon === 'wa' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 relative z-10 group-hover:scale-110 transition-transform duration-300">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    )}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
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