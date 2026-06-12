import { motion } from 'framer-motion'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

export default function CompanyOverview() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#917317]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#242323] to-[#1a1919] border border-white/[0.06] flex items-center justify-center">
              {/* [CONTENT SLOT] Replace with actual company image (facility exterior, team photo, etc.) */}
              <div className="flex flex-col items-center gap-3 text-center p-8">
                <div className="w-16 h-16 rounded-full bg-[#10ad3a]/20 border border-[#10ad3a]/30 flex items-center justify-center">
                  <span className="font-display font-bold text-[#10ad3a] text-2xl">IT</span>
                </div>
                <p className="text-[#6b6969] text-xs font-mono">[CONTENT SLOT] Company Image</p>
              </div>
            </div>
            {/* Decorative corners */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-[#10ad3a]/50 rounded-tl-lg" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-[#917317]/50 rounded-br-lg" />

            {/* Small accent card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -bottom-8 left-6 bg-[#141313] border border-white/[0.08] rounded-xl px-5 py-3 flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-[#10ad3a] animate-pulse" />
              {/* [CONTENT SLOT] A brief founding or milestone note */}
              <span className="text-white text-xs font-mono">Est. [YEAR] · Pakistan</span>
            </motion.div>
          </motion.div>

          {/* Right: Text */}
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
            <motion.div variants={fadeInUp}>
              <SectionLabel label="Company Overview" color="green" className="mb-5" />
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
              {/* [CONTENT SLOT] Overview heading */}
              Who We Are
            </motion.h2>
            <motion.div variants={fadeInUp} className="space-y-4 text-[#a09e9e] text-sm leading-relaxed">
              {/* [CONTENT SLOT] Company overview paragraphs — history, founding, growth */}
              <p>International Tobacco Redrying Company (ITRC) was established with a clear vision: to bring international-grade tobacco processing capability to Pakistan and serve global markets with precision and reliability.</p>
              <p>[CONTENT SLOT] Second paragraph covering founding story, key milestones, and overall company growth trajectory.</p>
              <p>[CONTENT SLOT] Third paragraph covering ITRC's market position, geographical presence, and key partnerships or achievements.</p>
            </motion.div>

            {/* Divider */}
            <motion.div variants={fadeInUp} className="h-px w-full bg-gradient-to-r from-[#10ad3a]/30 to-transparent my-6" />

            {/* Key Facts */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4">
              {[
                { label: 'Founded',   value: '[YEAR]'    },
                { label: 'HQ',        value: 'Pakistan'  },
                { label: 'Employees', value: '[No.]+'    },
              ].map(({ label, value }) => (
                <div key={label} className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  {/* [CONTENT SLOT] Real fact values */}
                  <p className="font-display font-bold text-white text-lg">{value}</p>
                  <p className="text-[#6b6969] text-[10px] font-mono mt-0.5">{label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
