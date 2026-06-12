import { motion } from 'framer-motion'
import { SectionLabel } from '../../ui/Badge'
import GlassCard from '../../ui/GlassCard'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace metric values and labels
const metrics = [
  { value: '[No.]', unit: 'Acres',        label: 'Total Campus Area'     },
  { value: '[No.]', unit: 'MT/Day',       label: 'Processing Capacity'   },
  { value: '[No.]', unit: '+',            label: 'Equipment Units'        },
  { value: '[No.]', unit: 'Certifications', label: 'Quality Standards'   },
]

export default function FacilitiesOverview() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#917317]/[0.05] rounded-full blur-[100px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div variants={fadeInUp}><SectionLabel label="Facilities Overview" color="gold" className="mb-5" /></motion.div>
            <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight mb-5" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              {/* [CONTENT SLOT] Overview heading */}
              A Campus Designed <span className="gradient-text-gold">For Excellence</span>
            </motion.h2>
            <motion.div variants={fadeInUp} className="space-y-4 text-[#a09e9e] text-sm leading-relaxed">
              {/* [CONTENT SLOT] 2–3 paragraphs describing the overall facility campus */}
              <p>ITRC's manufacturing campus spans [X] acres and houses a complete end-to-end tobacco redrying operation, from intake inspection to export packaging. [CONTENT SLOT]</p>
              <p>[CONTENT SLOT] Second paragraph: describe layout, zones, or notable infrastructure features.</p>
              <p>[CONTENT SLOT] Third paragraph: describe regulatory compliance, environmental considerations, or expansion plans.</p>
            </motion.div>
          </motion.div>

          {/* Metric Cards */}
          <motion.div
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {metrics.map(({ value, unit, label }, i) => (
              <motion.div key={label} variants={fadeInUp} custom={i}>
                <GlassCard variant={i % 2 === 0 ? 'gold' : 'default'} className="p-5 flex flex-col gap-1">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-white text-3xl">{value}</span>
                    <span className="text-[#c9a940] font-mono text-sm">{unit}</span>
                  </div>
                  <span className="text-[#a09e9e] text-xs">{label}</span>
                  <div className="h-px w-6 bg-gradient-to-r from-[#c9a940] to-transparent mt-2" />
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
