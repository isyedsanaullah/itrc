import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdPublic, MdVerified, MdGroups, MdFactory } from 'react-icons/md'

const regions = ['Asia', 'Europe', 'Africa', 'Americas']

const differentiators = [
  { icon: <MdFactory size={22} />, title: 'Vertically Integrated Production', desc: 'From farm to finished product and exports' },
  { icon: <MdGroups size={22} />, title: 'Expert Team', desc: 'A motivated and experienced team with deep industry knowledge' },
  { icon: <MdPublic size={22} />, title: 'Global Partnerships', desc: 'Long-term global partnerships built on trust and performance' },
  { icon: <MdVerified size={22} />, title: 'Business Excellence', desc: 'Proud recipient of 5 Business Excellence Awards' },
]

const distinctions = [
  '5 Business Excellence Awards from the Chamber of Commerce',
  '70+ years of heritage in the tobacco industry',
  'Trusted by clients across continents',
  'Technologically advanced facilities',
  'Highly trained and committed expert team',
]

const fade = { hidden: { opacity: 0, y: 30 }, show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }) }

export default function CompanyProfile() {
  return (
    <section className="relative section-padding overflow-hidden bg-[#141313]">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#141313' }} />
      <div className="container-custom relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <SectionLabel label="Corporate Profile" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-5" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
            Pakistan's Premier Tobacco <span className="gradient-text-green">Processor & Exporter</span>
          </h2>
          <p className="text-[#a09e9e] text-base max-w-3xl mx-auto leading-relaxed">
            With a legacy spanning over 70 years, International Tobacco Redrying Co. is a leading player in the global tobacco export business, proudly representing Pakistan on the world stage. We specialize in exporting a full range of tobacco types, varieties, and grades produced across the globe.
          </p>
        </div>

        {/* Main copy + Global presence */}
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-5">
            <p className="text-[#a09e9e] leading-relaxed">
              Our operations cover <span className="text-white font-medium">leaf procurement, green leaf threshing, primary processing, cigarette production</span> and Leaf Exports. Over the years, we've built lasting relationships with customers worldwide, earning a reputation for consistent quality and reliable service.
            </p>
            <p className="text-[#a09e9e] leading-relaxed">
              We take pride in our global customer base, which includes satisfied clients across Asia, Africa, Europe, and the Americas. Through a combination of expertise, innovation, and a commitment to sustainability, we continue to meet the growing demand for premium tobacco products.
            </p>

            {/* Distinctions */}
            <div className="mt-8 p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02]">
              <p className="text-[#10ad3a] text-xs font-mono font-semibold uppercase tracking-widest mb-4">Our Distinctions</p>
              <ul className="space-y-3">
                {distinctions.map((d, i) => (
                  <motion.li key={i} custom={i} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}
                    className="flex items-start gap-3 text-[#a09e9e] text-sm"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#10ad3a] flex-shrink-0" />
                    {d}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Global presence */}
          <div className="lg:col-span-2">
            <div className="p-6 rounded-2xl border border-[#10ad3a]/20 bg-[#10ad3a]/[0.04] mb-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-[#10ad3a]/15 flex items-center justify-center text-[#10ad3a]">
                  <MdPublic size={20} />
                </div>
                <p className="text-white font-semibold">Global Presence</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {regions.map((r) => (
                  <div key={r} className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#10ad3a]/10 border border-[#10ad3a]/15">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10ad3a]" />
                    <span className="text-white text-sm font-medium">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-2 gap-3">
              {[['15+', 'Export Countries'], ['10+', 'Product Types'], ['4000 kg/h', 'Processing'], ['70+', 'Years Active']].map(([val, lbl]) => (
                <div key={lbl} className="p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] text-center">
                  <p className="font-display font-bold text-[#10ad3a] text-xl">{val}</p>
                  <p className="text-[#6b6969] text-[11px] mt-0.5">{lbl}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
