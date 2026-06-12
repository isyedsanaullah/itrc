import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import {
  MdMonitor, MdBarChart, MdBugReport,
  MdVerified, MdTune, MdWarning
} from 'react-icons/md'

const features = [
  { icon: <MdMonitor size={22} />, title: 'Human-Machine Interface', desc: 'Intuitive touchscreen HMI panels for full operator control of every processing stage' },
  { icon: <MdBarChart size={22} />, title: 'Real-time Monitoring', desc: 'Live dashboards tracking moisture, temperature, and throughput across the entire line' },
  { icon: <MdBugReport size={22} />, title: 'Automatic Diagnostics', desc: 'Self-diagnosing systems detect anomalies and alert operators before issues escalate' },
  { icon: <MdVerified size={22} />, title: 'Quality Assurance Systems', desc: 'Inline quality checks at every stage ensure consistent output meeting export standards' },
  { icon: <MdTune size={22} />, title: 'Precision Control', desc: 'Microprocessor-controlled actuators maintain exact parameters throughout processing' },
  { icon: <MdWarning size={22} />, title: 'Fault Detection', desc: 'Intelligent fault detection and automated shutdown protocols protect equipment and product' },
]

export default function ProductionFeatures() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#1c1b1b' }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[#064d18]/10 rounded-full blur-[130px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <SectionLabel label="Production Technology" color="green" className="mb-5" />
            <h2 className="font-display font-bold text-white mb-5 leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Modern Production{' '}
              <span className="gradient-text-green">Features</span>
            </h2>
            <p className="text-[#a09e9e] leading-relaxed mb-8 text-sm">
              Our facility is equipped with cutting-edge automation and control systems that ensure consistent, repeatable quality across every production run.
            </p>

            {/* Big stat */}
            <div className="flex items-center gap-6 p-6 rounded-2xl border border-[#10ad3a]/20 bg-[#10ad3a]/[0.05]">
              <div className="text-center">
                <p className="font-display font-bold text-[#10ad3a] text-4xl">4,000</p>
                <p className="text-[#6b6969] text-[11px] font-mono uppercase tracking-wide mt-1">kg/hour</p>
              </div>
              <div className="w-px h-12 bg-[#10ad3a]/20" />
              <p className="text-[#a09e9e] text-sm leading-relaxed">
                Peak processing capacity with 24/7 continuous operation capability
              </p>
            </div>
          </motion.div>

          {/* Right — feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.5 }}
                className="group p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/25 hover:bg-[#10ad3a]/[0.04] transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-[#10ad3a]/10 flex items-center justify-center text-[#10ad3a] mb-3 group-hover:bg-[#10ad3a]/20 transition-colors duration-300">
                  {icon}
                </div>
                <p className="text-white font-semibold text-xs mb-1.5">{title}</p>
                <p className="text-[#6b6969] text-[11px] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
