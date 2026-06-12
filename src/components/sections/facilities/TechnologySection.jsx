import { motion } from 'framer-motion'
import { MdVerified, MdPublic, MdPrecisionManufacturing, MdScience } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with ITRC's actual technology features
const techFeatures = [
  {
    icon: MdPrecisionManufacturing,
    title: 'Advanced Redrying Equipment',
    description: '[CONTENT SLOT] Describe the main redrying machinery, brand or type, capacity, and key technical specifications.',
    spec: '[CONTENT SLOT] e.g. "XXX MT/day capacity"',
  },
  {
    icon: MdScience,
    title: 'Automated Quality Monitoring',
    description: '[CONTENT SLOT] Describe quality monitoring systems — sensors, moisture meters, automated controls.',
    spec: '[CONTENT SLOT] e.g. "Real-time moisture control"',
  },
  {
    icon: MdVerified,
    title: 'International Grade Compliance',
    description: '[CONTENT SLOT] Describe standards and certifications maintained — ISO, customer-specific, etc.',
    spec: '[CONTENT SLOT] e.g. "ISO [No.] Certified"',
  },
  {
    icon: MdPublic,
    title: 'Export-Ready Processing',
    description: '[CONTENT SLOT] Describe export-grade packaging, humidity sealing, and compliance with international phytosanitary standards.',
    spec: '[CONTENT SLOT] e.g. "Compliant with [Market] Standards"',
  },
]

export default function TechnologySection() {
  return (
    <section className="section-padding bg-[#f0ebeb] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#917317]/[0.06] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Technology" color="gold" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-[#1c1b1b] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Powered by <span className="text-[#917317]">Advanced Technology</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {techFeatures.map(({ icon: Icon, title, description, spec }, i) => (
            <motion.div key={title} variants={fadeInUp} custom={i}
              className="group bg-white rounded-2xl p-7 border border-[#e0d9d9] hover:border-[#917317]/30 hover:shadow-[0_8px_40px_rgba(145,115,23,0.08)] transition-all duration-400 flex gap-5"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-[#917317]/10 border border-[#917317]/20 flex items-center justify-center group-hover:bg-[#917317]/20 transition-colors duration-300">
                <Icon size={24} className="text-[#917317]" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-display font-bold text-[#1c1b1b] text-base mb-1.5">{title}</h3>
                <p className="text-[#4a4848] text-xs leading-relaxed mb-3">{description}</p>
                <span className="inline-block px-3 py-1 rounded-full bg-[#917317]/10 border border-[#917317]/20 text-[#917317] text-[10px] font-mono font-medium w-fit">
                  {spec}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
