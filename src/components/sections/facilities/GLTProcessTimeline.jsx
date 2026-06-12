import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdChevronLeft, MdChevronRight, MdPlayArrow, MdPause } from 'react-icons/md'

const steps = [
  {
    num: '01',
    title: 'Raw Material Receiving',
    desc: 'Raw tobacco received from buying centers and transferred to the plant with quality verification',
    detail: 'Each batch is logged, weighed, and tagged before entering the facility. Our receiving team conducts visual inspections and moisture checks to ensure compliance with incoming quality standards.',
    icon: '🏭',
    color: '#10ad3a',
  },
  {
    num: '02',
    title: 'Moisture Adjustment',
    desc: 'Leaf passes through feed table with precise moisture adjustment for optimal processing',
    detail: 'Advanced humidity-controlled chambers regulate moisture content to the ideal range before threshing. This critical step ensures uniform processing and prevents lamina damage during separation.',
    icon: '💧',
    color: '#3dcf60',
  },
  {
    num: '03',
    title: 'Threshing & Separation',
    desc: 'Material moves to thresher, separating midrib (stem) from lamina while preserving quality',
    detail: 'Our precision threshing machines gently separate the tobacco lamina from the stem. Multiple stages of separation ensure maximum lamina recovery with minimal damage to the leaf structure.',
    icon: '⚙️',
    color: '#10ad3a',
  },
  {
    num: '04',
    title: 'Lamina Drying',
    desc: 'Lamina dried to optimal moisture levels in controlled dryer for preservation',
    detail: 'The separated lamina enters our state-of-the-art dryers where temperature and airflow are precisely controlled. The drying process is monitored in real-time to achieve the target moisture content.',
    icon: '🌡️',
    color: '#c9a940',
  },
  {
    num: '05',
    title: 'Auto-Pressing & Packaging',
    desc: 'Dried lamina auto-pressed into 200kg packages, scrap into 50kg bags',
    detail: 'Automated press systems compress the dried lamina into standardized bales. Each package is labeled with full traceability data including origin, grade, moisture content, and processing date.',
    icon: '📦',
    color: '#10ad3a',
  },
  {
    num: '06',
    title: 'Quality Storage',
    desc: '72 hours cooling period before transfer to warehouse under quality supervision',
    detail: 'All finished bales undergo a mandatory 72-hour cooling period in temperature-controlled areas. Our quality team conducts final inspections before goods are cleared for warehouse transfer and export.',
    icon: '🏪',
    color: '#3dcf60',
  },
]

export default function GLTProcessTimeline() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const timerRef = useRef(null)

  const next = useCallback(() => setActive(a => (a + 1) % steps.length), [])
  const prev = useCallback(() => setActive(a => (a - 1 + steps.length) % steps.length), [])

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(next, 5000)
    }
    return () => clearInterval(timerRef.current)
  }, [playing, next])

  const goto = (i) => {
    setActive(i)
    setPlaying(false)
    clearInterval(timerRef.current)
  }

  const step = steps[active]

  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#1c1b1b' }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#064d18]/10 rounded-full blur-[140px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-14">
          <SectionLabel label="GLT Process Journey" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            From Raw Leaf to{' '}
            <span className="gradient-text-green">Export-Ready</span>
          </h2>
          <p className="text-[#a09e9e] text-sm max-w-xl mx-auto">
            An animated walkthrough of our 6-stage Green Leaf Threshing process
          </p>
        </div>

        {/* Step dots nav */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => (
            <button key={i} onClick={() => goto(i)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-300 ${i === active
                ? 'border-[#10ad3a] bg-[#10ad3a]/15 text-[#10ad3a]'
                : 'border-white/[0.08] text-[#6b6969] hover:border-white/20 hover:text-[#a09e9e]'}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${i === active ? 'bg-[#10ad3a]' : 'bg-current'}`} />
              {s.num}
            </button>
          ))}
        </div>

        {/* Main panel */}
        <div className="grid lg:grid-cols-5 gap-6 items-start">

          {/* Left: step list */}
          <div className="lg:col-span-2 space-y-2">
            {steps.map((s, i) => (
              <button key={i} onClick={() => goto(i)}
                className={`w-full text-left flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${i === active
                  ? 'border-[#10ad3a]/40 bg-[#10ad3a]/[0.08]'
                  : 'border-white/[0.05] bg-transparent hover:border-white/10 hover:bg-white/[0.02]'}`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold font-mono flex-shrink-0 transition-all duration-300 ${i === active ? 'bg-[#10ad3a] text-white' : 'bg-white/[0.05] text-[#6b6969]'}`}>
                  {s.num}
                </div>
                <div className="min-w-0">
                  <p className={`font-semibold text-sm truncate transition-colors duration-300 ${i === active ? 'text-white' : 'text-[#a09e9e]'}`}>{s.title}</p>
                  <p className="text-[#6b6969] text-[11px] truncate">{s.desc.slice(0, 50)}…</p>
                </div>
                {/* Progress bar for active */}
                {i === active && playing && (
                  <div className="ml-auto w-1 h-10 bg-white/[0.05] rounded-full overflow-hidden flex-shrink-0">
                    <motion.div className="w-full bg-[#10ad3a] rounded-full"
                      initial={{ height: '0%' }} animate={{ height: '100%' }}
                      transition={{ duration: 5, ease: 'linear' }}
                    />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Right: active content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="relative p-8 rounded-3xl border border-[#10ad3a]/20 bg-gradient-to-br from-[#10ad3a]/[0.06] to-transparent overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#10ad3a]/8 rounded-full blur-3xl pointer-events-none" />

                {/* Step header */}
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-[#10ad3a]/15 border border-[#10ad3a]/25 flex items-center justify-center text-3xl flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <span className="text-[#10ad3a] text-xs font-mono font-bold tracking-widest">STEP {step.num}</span>
                    <h3 className="font-display font-bold text-white text-xl mt-1">{step.title}</h3>
                  </div>
                </div>

                <p className="text-[#a09e9e] text-sm leading-relaxed mb-4">{step.desc}</p>
                <div className="w-full h-px bg-white/[0.06] mb-4" />
                <p className="text-[#7a7878] text-sm leading-relaxed">{step.detail}</p>

                {/* Progress indicator */}
                <div className="mt-8 flex items-center gap-1.5">
                  {steps.map((_, i) => (
                    <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === active ? 'flex-1 bg-[#10ad3a]' : 'w-4 bg-white/[0.08]'}`} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center gap-3 mt-5 justify-end">
              <button onClick={prev}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#a09e9e] hover:border-[#10ad3a]/40 hover:text-[#10ad3a] transition-all duration-300">
                <MdChevronLeft size={20} />
              </button>
              <button onClick={() => setPlaying(p => !p)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-[#a09e9e] text-xs font-mono hover:border-[#10ad3a]/40 hover:text-[#10ad3a] transition-all duration-300">
                {playing ? <MdPause size={14} /> : <MdPlayArrow size={14} />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button onClick={next}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#a09e9e] hover:border-[#10ad3a]/40 hover:text-[#10ad3a] transition-all duration-300">
                <MdChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
