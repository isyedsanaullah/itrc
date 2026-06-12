import { motion } from 'framer-motion'
import { FaLinkedin } from 'react-icons/fa'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with actual leadership team data
const leaders = [
  { name: '[Leader Name]', title: '[Title / Designation]', linkedin: '#' },
  { name: '[Leader Name]', title: '[Title / Designation]', linkedin: '#' },
  { name: '[Leader Name]', title: '[Title / Designation]', linkedin: '#' },
  { name: '[Leader Name]', title: '[Title / Designation]', linkedin: '#' },
]

export default function LeadershipGrid() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#917317]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Leadership" color="gold" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            {/* [CONTENT SLOT] Leadership heading */}
            The People Behind <span className="gradient-text-gold">ITRC</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[#a09e9e] max-w-lg mx-auto mt-4 text-sm">
            {/* [CONTENT SLOT] Leadership intro sentence */}
            Our leadership team brings decades of combined experience in tobacco processing, manufacturing, and international trade.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {leaders.map(({ name, title, linkedin }, i) => (
            <motion.div key={i} variants={fadeInUp} custom={i}
              className="group flex flex-col items-center text-center p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#917317]/30 hover:bg-[#917317]/[0.04] transition-all duration-400"
            >
              {/* Photo Placeholder */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#242323] to-[#1a1919] border-2 border-white/[0.08] group-hover:border-[#917317]/50 transition-all duration-400 mb-5 flex items-center justify-center relative overflow-hidden">
                {/* [CONTENT SLOT] Replace with <img src="..." alt="..." className="w-full h-full object-cover" /> */}
                <span className="text-[#6b6969] text-xs font-mono">Photo</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#917317]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              </div>

              {/* [CONTENT SLOT] Leader name and title */}
              <h3 className="font-display font-bold text-white text-sm mb-1">{name}</h3>
              <p className="text-[#a09e9e] text-xs font-mono mb-4">{title}</p>

              {/* LinkedIn */}
              <a href={linkedin} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-[#6b6969] hover:text-[#c9a940] hover:border-[#917317]/40 transition-all duration-300"
              >
                <FaLinkedin size={16} />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
