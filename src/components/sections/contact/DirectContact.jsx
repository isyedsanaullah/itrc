import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SectionLabel } from '../../../components/ui/Badge'

const channels = [
  {
    id: 'phone',
    title: 'Phone Numbers',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
    color: 'green',
    contacts: [
      { label: '+92 345 5757574', href: 'tel:+923455757574', sub: 'Primary Line - 24/7 Support' },
      { label: '+92 332 8588896', href: 'tel:+923328588896', sub: 'Secondary Line - Sales' },
    ],
    action: { label: 'Call Now', href: 'tel:+923455757574' },
    stats: ['24/7 Support', 'Instant Response', 'Toll Free']
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    color: 'green',
    contacts: [
      { label: '+92 345 5757574', href: 'https://wa.me/923455757574', sub: 'Primary WhatsApp - Fast Response' },
      { label: '+92 332 8588896', href: 'https://wa.me/923328588896', sub: 'Secondary WhatsApp - Sales' },
    ],
    action: { label: 'Chat Now', href: 'https://wa.me/923455757574', external: true },
    stats: ['Instant Chat', 'Media Share', 'Voice Notes']
  },
  {
    id: 'email',
    title: 'Email',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    color: 'gold',
    contacts: [
      { label: 'info@itrcpak.com', href: 'mailto:info@itrcpak.com', sub: 'General Enquiries - Response within 24h' },
      { label: 'sales@itrcpak.com', href: 'mailto:sales@itrcpak.com', sub: 'Export & Trade - Dedicated Team' },
    ],
    action: { label: 'Send Email', href: 'mailto:info@itrcpak.com' },
    stats: ['24h Response', 'Attachment Support', 'Auto Confirmation']
  },
]

const colorMap = {
  green: {
    card: 'border-[#10ad3a]/20 hover:border-[#10ad3a]/50',
    icon: 'bg-[#10ad3a]/15 text-[#10ad3a]',
    link: 'hover:text-[#10ad3a]',
    btn: 'bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] hover:shadow-[0_0_25px_rgba(16,173,58,0.4)]',
    dot: 'bg-[#10ad3a]',
    glow: 'hover:shadow-[0_0_30px_rgba(16,173,58,0.15)]',
  },
  gold: {
    card: 'border-[#c9a940]/20 hover:border-[#c9a940]/40',
    icon: 'bg-[#c9a940]/15 text-[#c9a940]',
    link: 'hover:text-[#c9a940]',
    btn: 'bg-gradient-to-r from-[#c9a940] to-[#b88d1a] hover:shadow-[0_0_25px_rgba(201,169,64,0.4)]',
    dot: 'bg-[#c9a940]',
    glow: 'hover:shadow-[0_0_30px_rgba(201,169,64,0.1)]',
  },
}

export default function DirectContact() {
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
      style={{
        opacity: sectionOpacity,
        scale: sectionScale,
        backgroundImage: "url('/images/reach-us.png')"
      }}
      className="section-padding relative overflow-hidden bg-fixed bg-cover bg-center"
    >
      {/* Enhanced Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/45 to-black/65 pointer-events-none z-0" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L37 23 L40 33 L30 28 L20 33 L23 23 L15 15 L25 15 Z' fill='%2310ad3a' fill-opacity='0.05'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '40px'
        }} />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#10ad3a]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c9a940]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <SectionLabel label="Direct Channels" color="green" align="center" className="mb-4 md:mb-5" />
          <h2 className="font-display font-bold text-white mb-3 md:mb-4 px-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}>
            Reach Us <span className="gradient-text-green">Instantly</span>
          </h2>
          <p className="text-white/60 text-sm md:text-base max-w-xl mx-auto">
            Every contact action is live — call, WhatsApp, or email us instantly for prompt assistance
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {channels.map(({ id, title, icon, color, contacts, action, stats }, i) => {
            const c = colorMap[color]
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group relative p-6 md:p-7 rounded-2xl border transition-all duration-500 ${c.card} ${c.glow} bg-gradient-to-br from-black/80 to-black/60 backdrop-blur-sm`}
              >
                {/* Animated shine effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                </div>

                {/* Icon with animation */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${c.icon} border border-current/20 shadow-lg`}
                >
                  {icon}
                </motion.div>

                <h3 className="text-white font-bold text-base md:text-lg mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {title}
                </h3>

                {/* Contacts list */}
                <div className="space-y-3 mb-6 flex-1">
                  {contacts.map(({ label, href, sub }) => (
                    <motion.a
                      key={label + sub}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="block group/link"
                      whileHover={{ x: 3 }}
                    >
                      <div className="flex items-start gap-2.5">
                        <motion.span
                          whileHover={{ scale: 1.5 }}
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot} shadow-[0_0_5px_currentColor]`}
                        />
                        <div>
                          <p className={`text-white/70 text-xs md:text-sm font-mono transition-colors duration-200 ${c.link} group-hover/link:text-white`}>
                            {label}
                          </p>
                          <p className="text-white/40 text-[9px] md:text-[10px] mt-0.5 leading-relaxed">{sub}</p>
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Stats badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {stats.map((stat, idx) => (
                    <span
                      key={idx}
                      className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/30 text-[8px] font-mono"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                {/* CTA button with animation */}
                <motion.a
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noreferrer' : undefined}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold text-sm transition-all duration-300 ${c.btn} shadow-lg`}
                >
                  <span>{action.label}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 border-t-2 border-r-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`absolute bottom-0 left-0 w-8 h-8 md:w-10 md:h-10 border-b-2 border-l-2 ${color === 'green' ? 'border-[#10ad3a]/30' : 'border-[#c9a940]/30'} rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </motion.div>
            )
          })}
        </div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 pt-8 border-t border-white/10"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10ad3a] animate-pulse" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">All calls are answered within 30 seconds</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10ad3a] animate-pulse" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">Emails replied within 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10ad3a] animate-pulse" />
              <span className="text-white/50 text-[10px] md:text-xs font-mono">WhatsApp support available 24/7</span>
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