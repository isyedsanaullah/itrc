import { motion } from 'framer-motion'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with real ITRC company milestones in chronological order
const milestones = [
  { year: '[YEAR]', title: 'Company Founded',        description: '[CONTENT SLOT] Describe the founding event, location, and initial vision of ITRC.' },
  { year: '[YEAR]', title: 'First Major Contract',   description: '[CONTENT SLOT] Describe the first significant client or contract secured by ITRC.' },
  { year: '[YEAR]', title: 'Facility Expansion',     description: '[CONTENT SLOT] Describe key facility expansion or infrastructure upgrade milestone.' },
  { year: '[YEAR]', title: 'International Exports',  description: '[CONTENT SLOT] Describe when ITRC began or expanded international export operations.' },
  { year: '[YEAR]', title: 'Certification Achieved', description: '[CONTENT SLOT] Describe an important quality or international certification obtained.' },
  { year: '[YEAR]', title: 'Present Day',            description: '[CONTENT SLOT] Describe ITRC\'s current standing, market position, and future outlook.' },
]

export default function Timeline() {
  return (
    <section className="section-padding bg-[#141313] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #10ad3a 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Our Journey" color="green" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            {/* [CONTENT SLOT] Timeline heading */}
            Milestones That <span className="gradient-text-green">Shaped ITRC</span>
          </motion.h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#10ad3a]/50 via-[#10ad3a]/20 to-transparent hidden md:block" />

          <div className="flex flex-col gap-10">
            {milestones.map(({ year, title, description }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`relative grid md:grid-cols-2 gap-6 ${i % 2 === 0 ? '' : 'md:[direction:rtl]'}`}
              >
                {/* Year Badge — center dot for md+ */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-[#141313] border-2 border-[#10ad3a]/60 items-center justify-center z-10">
                  <div className="w-3 h-3 rounded-full bg-[#10ad3a]" />
                </div>

                {/* Content Card */}
                <div className={`md:[direction:ltr] ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'}`}>
                  <div className={`p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/25 transition-all duration-400 ${i % 2 !== 0 ? 'md:text-left' : ''}`}>
                    <span className="inline-block font-mono text-[#10ad3a] text-xs font-semibold tracking-wider mb-2">
                      {/* [CONTENT SLOT] Year */}
                      {year}
                    </span>
                    <h3 className="font-display font-bold text-white text-sm mb-1.5">{title}</h3>
                    <p className="text-[#a09e9e] text-xs leading-relaxed">{description}</p>
                  </div>
                </div>

                {/* Empty grid slot for alternating layout */}
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
