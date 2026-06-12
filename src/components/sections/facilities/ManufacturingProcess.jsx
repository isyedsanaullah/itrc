import { motion } from 'framer-motion'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with actual ITRC manufacturing steps
const steps = [
  { step: '01', title: 'Intake & Inspection',    description: '[CONTENT SLOT] Describe the tobacco intake, weighing, and initial quality inspection process.' },
  { step: '02', title: 'Pre-conditioning',       description: '[CONTENT SLOT] Describe the pre-conditioning stage — moisture adjustment, preparation.' },
  { step: '03', title: 'Redrying Process',       description: '[CONTENT SLOT] Describe the core redrying process — temperature, time, equipment.' },
  { step: '04', title: 'Cooling & Stabilizing', description: '[CONTENT SLOT] Describe the cooling and moisture stabilization stage post-redrying.' },
  { step: '05', title: 'Quality Testing',        description: '[CONTENT SLOT] Describe in-process and final quality testing procedures and parameters.' },
  { step: '06', title: 'Packaging & Dispatch',  description: '[CONTENT SLOT] Describe packaging formats, storage, and dispatch/export process.' },
]

export default function ManufacturingProcess() {
  return (
    <section className="section-padding bg-[#141313] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#10ad3a]/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Our Process" color="green" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            From Intake to <span className="gradient-text-green">Export-Ready</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[#a09e9e] max-w-lg mx-auto mt-4 text-sm">
            {/* [CONTENT SLOT] Process section intro */}
            Our structured redrying process ensures every batch of tobacco meets precise quality specifications before leaving our facility.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map(({ step, title, description }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/25 hover:bg-[#10ad3a]/[0.02] transition-all duration-400 overflow-hidden"
            >
              {/* Large step number background */}
              <span className="absolute -top-2 -right-2 font-display font-bold text-[80px] text-white/[0.03] leading-none select-none">{step}</span>

              <div className="relative z-10">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#10ad3a]/15 border border-[#10ad3a]/30 font-mono font-bold text-[#10ad3a] text-sm mb-5">
                  {step}
                </span>
                <h3 className="font-display font-bold text-white text-base mb-2">{title}</h3>
                <p className="text-[#a09e9e] text-xs leading-relaxed">{description}</p>
                <div className="mt-5 h-px w-0 group-hover:w-12 bg-[#10ad3a] transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
