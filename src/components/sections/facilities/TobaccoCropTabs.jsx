import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'

const tabs = [
  {
    id: 'fcv-plains',
    label: 'FCV Plains',
    fullName: 'Flue Cured Virginia — Plains',
    specs: [
      { key: 'Moisture', val: '12–14%' },
      { key: 'Nicotine', val: '1.8–2.8%' },
      { key: 'Sugar', val: '14–22%' },
      { key: 'Fill Value', val: '3.5–4.2 cc/g' },
      { key: 'Origin', val: 'Plains regions of KPK, Pakistan' },
      { key: 'Curing Method', val: 'Flue Cured' },
      { key: 'Colour', val: 'Lemon to Orange' },
      { key: 'Export Markets', val: 'Asia, Europe, Americas' },
    ],
    desc: 'Grown in the fertile plains of Khyber Pakhtunkhwa, FCV Plains tobacco is known for its bright colour, high sugar content, and mild, smooth smoke characteristics. Ideal for blending in premium cigarette manufacturing.',
    color: 'green',
  },
  {
    id: 'fcv-sub',
    label: 'FCV Sub-Mountanius',
    fullName: 'Flue Cured Virginia — Sub-Mountanius',
    specs: [
      { key: 'Moisture', val: '12–14%' },
      { key: 'Nicotine', val: '2.0–3.0%' },
      { key: 'Sugar', val: '12–18%' },
      { key: 'Fill Value', val: '3.8–4.5 cc/g' },
      { key: 'Origin', val: 'Sub-mountanius zones, KPK' },
      { key: 'Curing Method', val: 'Flue Cured' },
      { key: 'Colour', val: 'Orange to Mahogany' },
      { key: 'Export Markets', val: 'Asia, Africa' },
    ],
    desc: 'Cultivated in the cooler sub-mountain terrain, this variety delivers richer body and slightly higher nicotine levels. Its unique terroir imparts a distinct, complex flavour profile prized in specialty blends.',
    color: 'green',
  },
  {
    id: 'rustica',
    label: 'Rustica',
    fullName: 'Nicotiana Rustica',
    specs: [
      { key: 'Moisture', val: '12–15%' },
      { key: 'Nicotine', val: '5–10%' },
      { key: 'Sugar', val: '2–6%' },
      { key: 'Fill Value', val: '2.5–3.2 cc/g' },
      { key: 'Origin', val: 'Pakistan' },
      { key: 'Curing Method', val: 'Sun/Air Cured' },
      { key: 'Colour', val: 'Brown to Dark Brown' },
      { key: 'Export Markets', val: 'Middle East, Asia' },
    ],
    desc: 'A high-nicotine variety of tobacco used in traditional smoking blends and specialty products. Rustica is valued for its strong character and is widely used in hookah and local cigarette manufacturing.',
    color: 'gold',
  },
  {
    id: 'dac',
    label: 'Dark Air Cured',
    fullName: 'Dark Air Cured Virginia (DAC)',
    specs: [
      { key: 'Moisture', val: '13–16%' },
      { key: 'Nicotine', val: '2.5–4.0%' },
      { key: 'Sugar', val: '1–4%' },
      { key: 'Fill Value', val: '3.0–3.8 cc/g' },
      { key: 'Origin', val: 'Pakistan' },
      { key: 'Curing Method', val: 'Air Cured (Dark)' },
      { key: 'Colour', val: 'Dark Brown to Black' },
      { key: 'Export Markets', val: 'Europe, Africa' },
    ],
    desc: 'Dark Air Cured tobacco undergoes a prolonged natural air-curing process that develops its characteristic rich, dark colour and strong, full-bodied flavour. Popular in cigars and traditional pipe tobacco blends.',
    color: 'gold',
  },
  {
    id: 'burley',
    label: 'BY (Burley)',
    fullName: 'Burley Tobacco',
    specs: [
      { key: 'Moisture', val: '12–14%' },
      { key: 'Nicotine', val: '2.5–3.5%' },
      { key: 'Sugar', val: '0.5–2%' },
      { key: 'Fill Value', val: '4.0–5.0 cc/g' },
      { key: 'Origin', val: 'Pakistan' },
      { key: 'Curing Method', val: 'Air Cured' },
      { key: 'Colour', val: 'Tan to Light Brown' },
      { key: 'Export Markets', val: 'Americas, Europe' },
    ],
    desc: 'Burley is a light air-cured variety with low sugar and excellent absorbing capacity, making it ideal for flavoured and mentholated cigarettes. Its neutral base character accepts casing and top flavours well.',
    color: 'green',
  },
  {
    id: 'hookah',
    label: 'Hookah Tobacco',
    fullName: 'Hookah / Shisha Tobacco',
    specs: [
      { key: 'Moisture', val: '15–20%' },
      { key: 'Nicotine', val: '0.5–3%' },
      { key: 'Sugar', val: '20–35% (with molasses)' },
      { key: 'Fill Value', val: 'N/A' },
      { key: 'Origin', val: 'Pakistan & Blended' },
      { key: 'Curing Method', val: 'Mixed / Flavoured' },
      { key: 'Colour', val: 'Variable by flavour' },
      { key: 'Export Markets', val: 'Middle East, Global' },
    ],
    desc: 'Premium hookah tobacco prepared from select varieties, treated with molasses and flavour compounds. Our hookah tobacco meets international quality standards demanded by premium shisha lounges and retail markets worldwide.',
    color: 'gold',
  },
]

const colorMap = {
  green: {
    tab: 'border-[#10ad3a]/40 bg-[#10ad3a]/10 text-[#10ad3a]',
    inactive: 'border-transparent text-[#6b6969] hover:text-[#a09e9e] hover:border-white/10',
    badge: 'bg-[#10ad3a]/10 text-[#10ad3a] border-[#10ad3a]/20',
    row: 'hover:bg-[#10ad3a]/[0.03]',
  },
  gold: {
    tab: 'border-[#917317]/40 bg-[#917317]/10 text-[#c9a940]',
    inactive: 'border-transparent text-[#6b6969] hover:text-[#a09e9e] hover:border-white/10',
    badge: 'bg-[#917317]/10 text-[#c9a940] border-[#917317]/20',
    row: 'hover:bg-[#917317]/[0.03]',
  },
}

export default function TobaccoCropTabs() {
  const [active, setActive] = useState(tabs[0].id)
  const tab = tabs.find(t => t.id === active)
  const c = colorMap[tab.color]

  return (
    <section
      className="section-padding relative overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/images/facility1.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 premium-image-overlay pointer-events-none z-0" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <SectionLabel label="Crop Specifications" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Tobacco Crop <span className="gradient-text-green">Specifications</span>
          </h2>
          <p className="text-[#a09e9e] text-sm max-w-xl mx-auto">
            Detailed specifications for each tobacco variety we process and export
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)}
              className={`px-4 py-2 rounded-xl border text-xs font-mono font-semibold tracking-wide transition-all duration-300 ${t.id === active ? colorMap[t.color].tab : 'border-white/[0.07] text-[#6b6969] hover:text-[#a09e9e] hover:border-white/15 bg-transparent'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid lg:grid-cols-5 gap-8"
          >
            {/* Specs table */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-white/[0.07] overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
                  <div>
                    <p className="text-white font-bold text-sm">{tab.fullName}</p>
                    <p className="text-[#6b6969] text-xs mt-0.5">Technical specifications</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold tracking-widest uppercase ${c.badge}`}>
                    {tab.label}
                  </span>
                </div>
                <div className="divide-y divide-white/[0.04]">
                  {tab.specs.map(({ key, val }) => (
                    <div key={key} className={`flex items-center justify-between px-6 py-3 transition-colors duration-200 ${c.row}`}>
                      <span className="text-[#6b6969] text-xs font-mono">{key}</span>
                      <span className="text-white text-sm font-semibold">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] flex-1">
                <p className="text-[#10ad3a] text-[10px] font-mono font-bold tracking-[0.2em] uppercase mb-3">Overview</p>
                <p className="text-[#a09e9e] text-sm leading-relaxed">{tab.desc}</p>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Curing', val: tab.specs.find(s => s.key === 'Curing Method')?.val },
                  { label: 'Markets', val: tab.specs.find(s => s.key === 'Export Markets')?.val },
                ].map(({ label, val }) => (
                  <div key={label} className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                    <p className="text-[#6b6969] text-[10px] font-mono uppercase tracking-wide mb-1.5">{label}</p>
                    <p className="text-white text-xs font-semibold leading-snug">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
