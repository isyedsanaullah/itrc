import { motion } from 'framer-motion'
import { MdIntegrationInstructions, MdHandshake, MdPrecisionManufacturing, MdGroupWork, MdAutorenew, MdStar } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace icons and descriptions with ITRC's real core values
const values = [
  { icon: MdStar,                    title: 'Excellence',    description: '[CONTENT SLOT] Description of ITRC\'s commitment to excellence in every operation.' },
  { icon: MdHandshake,               title: 'Integrity',     description: '[CONTENT SLOT] Description of ITRC\'s ethical standards and transparent business practices.' },
  { icon: MdPrecisionManufacturing,  title: 'Precision',     description: '[CONTENT SLOT] Description of ITRC\'s precision-focused manufacturing and quality control.' },
  { icon: MdGroupWork,               title: 'Collaboration', description: '[CONTENT SLOT] Description of how ITRC values teamwork and client partnerships.' },
  { icon: MdAutorenew,               title: 'Innovation',    description: '[CONTENT SLOT] Description of ITRC\'s continuous improvement and innovation culture.' },
  { icon: MdIntegrationInstructions, title: 'Reliability',   description: '[CONTENT SLOT] Description of ITRC\'s consistent delivery and trustworthiness.' },
]

export default function CoreValues() {
  return (
    <section className="section-padding bg-[#f0ebeb] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#10ad3a]/[0.05] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Core Values" color="green" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-[#1c1b1b] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            {/* [CONTENT SLOT] Core values heading */}
            The Principles That <span className="text-[#10ad3a]">Define Us</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {values.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title} variants={fadeInUp} custom={i}
              className="group bg-white rounded-2xl p-7 border border-[#e0d9d9] hover:border-[#10ad3a]/30 hover:shadow-[0_8px_40px_rgba(16,173,58,0.10)] transition-all duration-400 flex flex-col"
            >
              <div className="w-11 h-11 rounded-xl bg-[#10ad3a]/10 border border-[#10ad3a]/20 flex items-center justify-center mb-5 group-hover:bg-[#10ad3a]/20 transition-colors duration-300">
                <Icon size={22} className="text-[#10ad3a]" />
              </div>
              <h3 className="font-display font-bold text-[#1c1b1b] text-base mb-2">{title}</h3>
              <p className="text-[#4a4848] text-sm leading-relaxed flex-1">{description}</p>
              <div className="h-px w-6 bg-[#10ad3a] mt-5 group-hover:w-12 transition-all duration-400" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
