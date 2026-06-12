import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'

const timelineSteps = [
  {
    num: '01',
    title: 'Seed Selection & Sowing',
    desc: 'Premium tobacco seeds are carefully selected for varietal purity and vigour. Seeds are sown in nursery beds under controlled conditions to ensure strong, healthy seedling development.',
    icon: '🌱',
    phase: 'Cultivation',
  },
  {
    num: '02',
    title: 'Transplantation',
    desc: 'After 6–8 weeks, robust seedlings are transplanted to prepared fields. Soil preparation, fertilization, and irrigation systems are set up for optimal crop growth and yield.',
    icon: '🌿',
    phase: 'Cultivation',
  },
  {
    num: '03',
    title: 'Harvesting & Collection',
    desc: 'Leaves are harvested at peak maturity, either by priming (leaf by leaf) or stalk cutting. Skilled workers ensure careful handling to preserve leaf integrity and quality.',
    icon: '✂️',
    phase: 'Harvest',
  },
  {
    num: '04',
    title: 'Drying & Curing',
    desc: 'Harvested leaves undergo variety-specific curing — flue curing for FCV, air curing for Burley and DAC. This critical step develops the characteristic colour, aroma, and chemical profile of each type.',
    icon: '🌡️',
    phase: 'Processing',
  },
  {
    num: '05',
    title: 'Threshing Process',
    desc: 'Cured leaf enters our GLT plant where it is conditioned, threshed, and redried. The lamina is separated from the stem, graded, and dried to the precise target moisture level.',
    icon: '⚙️',
    phase: 'Processing',
  },
  {
    num: '06',
    title: 'Packing & Shipping',
    desc: 'Finished tobacco is auto-pressed into export bales, labelled with full traceability data, and dispatched via certified logistics partners to customers across Asia, Europe, Africa, and the Americas.',
    icon: '🚢',
    phase: 'Export',
  },
]

const phaseColors = {
  Cultivation: 'bg-[#10ad3a]/15 text-[#10ad3a] border-[#10ad3a]/25',
  Harvest: 'bg-[#c9a940]/15 text-[#c9a940] border-[#917317]/25',
  Processing: 'bg-[#3dcf60]/10 text-[#3dcf60] border-[#3dcf60]/20',
  Export: 'bg-[#10ad3a]/20 text-[#10ad3a] border-[#10ad3a]/35',
}

export default function SeedToShipTimeline() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] })
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section
      className="section-padding relative overflow-hidden bg-fixed bg-cover bg-center"
      ref={containerRef}
      style={{ backgroundImage: "url('/images/facility2.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 premium-image-overlay pointer-events-none z-0" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <SectionLabel label="Seed to Shipping" color="gold" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            From <span className="gradient-text-gold">Seed</span> to{' '}
            <span className="gradient-text-green">Shipping</span>
          </h2>
          <p className="text-[#a09e9e] text-sm max-w-xl mx-auto">
            Our complete journey — from a seed in the ground to export-ready tobacco delivered worldwide.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical spine */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/[0.06]">
            <motion.div className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#10ad3a] to-[#c9a940] origin-top rounded-full"
              style={{ height: lineHeight }} />
          </div>

          <div className="space-y-12">
            {timelineSteps.map((step, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className={`relative flex items-start gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className={`w-[calc(50%-2.5rem)] ${isLeft ? 'text-right' : 'text-left'}`}>
                    <div className={`group inline-block p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-[#10ad3a]/25 hover:bg-[#10ad3a]/[0.03] transition-all duration-400 w-full`}>
                      {/* Phase badge */}
                      <div className={`flex ${isLeft ? 'justify-end' : 'justify-start'} mb-3`}>
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase ${phaseColors[step.phase]}`}>
                          {step.phase}
                        </span>
                      </div>
                      <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'flex-row-reverse' : 'flex-row'}`}>
                        <span className="text-2xl">{step.icon}</span>
                        <h3 className="text-white font-bold text-sm">{step.title}</h3>
                      </div>
                      <p className="text-[#6b6969] text-xs leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Centre node */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full border-2 border-[#10ad3a] bg-[#1a1919] flex items-center justify-center z-10">
                      <span className="text-[#10ad3a] text-[11px] font-bold font-mono">{step.num}</span>
                    </div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="w-[calc(50%-2.5rem)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
