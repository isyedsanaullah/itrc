import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdPublic, MdVerified, MdGroups, MdFactory } from 'react-icons/md'

const differentiators = [
  { icon: <MdFactory size={22} />, title: 'Vertically Integrated Production', desc: 'From farm to finished product and exports' },
  { icon: <MdGroups size={22} />, title: 'Expert Team', desc: 'A motivated and experienced team with deep industry knowledge' },
  { icon: <MdPublic size={22} />, title: 'Global Partnerships', desc: 'Long-term global partnerships built on trust and performance' },
  { icon: <MdVerified size={22} />, title: 'Business Excellence', desc: 'Proud recipient of 5 Business Excellence Awards' },
]

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 }
  })
}

export default function WhatSetsUsApart() {
  return (
    <section
      className="relative section-padding overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/images/about1.png')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 z-0 premium-image-overlay pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <SectionLabel label="What Sets Us Apart" color="gold" align="center" className="mb-4" />
          <h3 className="font-display font-bold text-white text-3xl mb-4">Our Competitive Edge</h3>
          <p className="text-[#a09e9e] text-sm max-w-2xl mx-auto leading-relaxed">
            What distinguishes ITRC in the global tobacco processing and export industry.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {differentiators.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group p-6 rounded-2xl border border-white/[0.07] bg-black/45 backdrop-blur-sm hover:border-[#10ad3a]/30 hover:bg-[#10ad3a]/[0.04] transition-all duration-400"
            >
              <div className="w-10 h-10 rounded-xl bg-[#10ad3a]/10 flex items-center justify-center text-[#10ad3a] mb-4 group-hover:bg-[#10ad3a]/20 transition-colors duration-300">
                {icon}
              </div>
              <p className="text-white font-semibold text-sm mb-2">{title}</p>
              <p className="text-[#a09e9e] text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
