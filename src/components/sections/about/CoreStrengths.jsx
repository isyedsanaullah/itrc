import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdFactory, MdGroups, MdPublic, MdScience } from 'react-icons/md'

const strengths = [
  {
    icon: <MdFactory size={24} />,
    title: 'Integrated Processing',
    desc: 'Fully integrated processing chain — from farm procurement to final export packaging',
    color: 'green',
  },
  {
    icon: <MdGroups size={24} />,
    title: 'Farmer Relationships',
    desc: 'Strong relationships with local farmers ensuring consistent quality and traceability',
    color: 'green',
  },
  {
    icon: <MdPublic size={24} />,
    title: 'Global Sourcing',
    desc: 'Multi-origin sourcing partnerships across Brazil, Bangladesh, Zimbabwe, and Pakistan',
    color: 'gold',
  },
  {
    icon: <MdScience size={24} />,
    title: 'Quality Assurance',
    desc: 'In-house labs for testing chemical and physical parameters of tobacco',
    color: 'gold',
  },
]

const colorMap = {
  green: {
    icon: 'bg-[#10ad3a]/10 text-[#10ad3a]',
    border: 'border-[#10ad3a]/20 hover:border-[#10ad3a]/40',
    glow: 'hover:bg-[#10ad3a]/[0.04]',
    dot: 'bg-[#10ad3a]',
  },
  gold: {
    icon: 'bg-[#917317]/10 text-[#c9a940]',
    border: 'border-[#917317]/20 hover:border-[#917317]/40',
    glow: 'hover:bg-[#917317]/[0.04]',
    dot: 'bg-[#c9a940]',
  },
}

export default function CoreStrengths() {
  return (
    <section
      className="section-padding relative overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/images/about3.png')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 premium-image-overlay pointer-events-none z-0" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-14">
          <SectionLabel label="Core Strengths" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            What Powers <span className="gradient-text-green">Our Excellence</span>
          </h2>
          <p className="text-[#a09e9e] max-w-2xl mx-auto text-sm leading-relaxed">
            From field to export, every stage of our operation is built on a foundation of expertise, relationships, and technology.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {strengths.map(({ icon, title, desc, color }, i) => {
            const c = colorMap[color]
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className={`group p-7 rounded-2xl border bg-white/[0.02] transition-all duration-400 ${c.border} ${c.glow}`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${c.icon}`}>
                  {icon}
                </div>
                <h3 className="text-white font-bold text-base mb-2">{title}</h3>
                <p className="text-[#6b6969] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
