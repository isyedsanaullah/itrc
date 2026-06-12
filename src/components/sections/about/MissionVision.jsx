import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdRocketLaunch, MdVisibility } from 'react-icons/md'

const fade = (i) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.15, duration: 0.6 },
})

export default function MissionVision() {
  return (
    <section className="section-padding bg-[#1a1919] relative">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#1a1919' }} />
      <div className="container-custom">

        <div className="text-center mb-14">
          <SectionLabel label="Mission & Vision" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Our Guiding <span className="gradient-text-green">Purpose</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {/* Mission */}
          <motion.div {...fade(0)}
            className="relative p-8 rounded-3xl border border-[#10ad3a]/25 bg-gradient-to-br from-[#10ad3a]/[0.06] to-transparent overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#10ad3a]/8 rounded-full blur-3xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-[#10ad3a]/15 flex items-center justify-center text-[#10ad3a] mb-6">
              <MdRocketLaunch size={24} />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#10ad3a] text-[10px] font-mono font-bold tracking-[0.2em] uppercase">Mission</span>
              <div className="flex-1 h-px bg-[#10ad3a]/20" />
            </div>
            <p className="text-white text-base leading-relaxed font-medium">
              To lead the way in advancing the tobacco industry through unwavering commitment to exceptional quality and sustainable practices.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div {...fade(1)}
            className="relative p-8 rounded-3xl border border-[#917317]/25 bg-gradient-to-br from-[#917317]/[0.06] to-transparent overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#917317]/8 rounded-full blur-3xl pointer-events-none" />
            <div className="w-12 h-12 rounded-2xl bg-[#917317]/15 flex items-center justify-center text-[#c9a940] mb-6">
              <MdVisibility size={24} />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#c9a940] text-[10px] font-mono font-bold tracking-[0.2em] uppercase">Vision</span>
              <div className="flex-1 h-px bg-[#917317]/20" />
            </div>
            <p className="text-white text-base leading-relaxed font-medium">
              To lead the tobacco industry through unparalleled innovation and excellence, setting benchmarks in quality, sustainability, and international competitiveness.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
