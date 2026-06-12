import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdWaterDrop, MdAutorenew, MdAir, MdInventory2 } from 'react-icons/md'

const steps = [
  { icon: <MdWaterDrop size={20} />, step: '01', title: 'Conditioning', desc: 'Controlled moisture preparation for optimal processing' },
  { icon: <MdAutorenew size={20} />, step: '02', title: 'Threshing', desc: 'Separation of lamina from stem while preserving quality' },
  { icon: <MdAir size={20} />, step: '03', title: 'Redrying', desc: 'Moisture stabilization for long-term preservation' },
  { icon: <MdInventory2 size={20} />, step: '04', title: 'Packing', desc: 'Secure and hygienic packing to maintain freshness and traceability' },
]

export default function GLTSection() {
  return (
    <section
      className="section-padding relative overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/images/about2.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 premium-image-overlay pointer-events-none z-0" />

      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#064d18]/15 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — copy */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <SectionLabel label="GLT Plant" color="green" className="mb-5" />
            <h2 className="font-display font-bold text-white mb-2 leading-tight" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.6rem)' }}>
              Green Leaf Threshing (GLT) Plant
            </h2>
            <p className="text-[#10ad3a] font-semibold text-sm mb-6 font-mono tracking-wide">
              Setting the Standard for Raw Tobacco Processing
            </p>
            <div className="space-y-4 text-[#a09e9e] text-sm leading-relaxed">
              <p>
                Our Green Leaf Threshing (GLT) Plant marks the <span className="text-white font-medium">first critical phase</span> in our tobacco processing journey. Here, premium tobacco leaves — sourced from trusted growers — are transformed through a meticulously managed process that upholds the integrity of each leaf.
              </p>
              <p>
                Through close partnerships with farmers and adherence to best agricultural practices, we ensure that only the finest tobacco enters our facility. Once received, the tobacco is handled with care, passing through advanced systems.
              </p>
              <p>
                Guided by international quality standards, our GLT process ensures a consistent, high-quality raw material — ready for the next stage of transformation. With a focus on efficiency, precision, and sustainability, we deliver reliability and excellence in every bale.
              </p>
            </div>
          </motion.div>

          {/* Right — 4-step process */}
          <div className="space-y-4">
            {steps.map(({ icon, step, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="group flex items-start gap-5 p-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-[#10ad3a]/30 hover:bg-[#10ad3a]/[0.04] transition-all duration-300"
              >
                {/* Step number + icon */}
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#10ad3a]/10 flex items-center justify-center text-[#10ad3a] group-hover:bg-[#10ad3a]/20 transition-colors duration-300">
                    {icon}
                  </div>
                  <span className="text-[#10ad3a] text-[10px] font-mono font-bold">{step}</span>
                </div>
                {/* Content */}
                <div>
                  <p className="text-white font-semibold text-sm mb-1.5">{title}</p>
                  <p className="text-[#6b6969] text-xs leading-relaxed">{desc}</p>
                </div>
                {/* Connector line (not last) */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[2.75rem] mt-[4.5rem] w-px h-4 bg-[#10ad3a]/20 hidden" />
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
