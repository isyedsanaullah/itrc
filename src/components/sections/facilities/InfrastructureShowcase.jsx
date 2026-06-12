import { motion } from 'framer-motion'
import { MdCheckCircle } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import GlassCard from '../../ui/GlassCard'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with actual infrastructure areas
const infrastructureAreas = [
  {
    id: 1,
    title: 'Redrying Plant',
    subtitle: '[CONTENT SLOT] Capacity or size specification',
    description: '[CONTENT SLOT] Description of the main redrying plant — machinery, capacity, technology used.',
    features: [
      '[CONTENT SLOT] Feature 1',
      '[CONTENT SLOT] Feature 2',
      '[CONTENT SLOT] Feature 3',
    ],
    imageAlt: 'Redrying Plant',
    flip: false,
  },
  {
    id: 2,
    title: 'Storage & Conditioning',
    subtitle: '[CONTENT SLOT] Storage capacity specification',
    description: '[CONTENT SLOT] Description of storage facilities — warehouses, conditioning rooms, humidity control.',
    features: [
      '[CONTENT SLOT] Feature 1',
      '[CONTENT SLOT] Feature 2',
      '[CONTENT SLOT] Feature 3',
    ],
    imageAlt: 'Storage Facility',
    flip: true,
  },
  {
    id: 3,
    title: 'Quality Control Lab',
    subtitle: '[CONTENT SLOT] Lab certifications',
    description: '[CONTENT SLOT] Description of quality control laboratory, testing equipment, and QC process.',
    features: [
      '[CONTENT SLOT] Feature 1',
      '[CONTENT SLOT] Feature 2',
      '[CONTENT SLOT] Feature 3',
    ],
    imageAlt: 'QC Laboratory',
    flip: false,
  },
]

export default function InfrastructureShowcase() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden">
      <div className="container-custom">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.div variants={fadeInUp}><SectionLabel label="Infrastructure" color="gold" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Built for <span className="gradient-text-gold">Scale & Precision</span>
          </motion.h2>
        </motion.div>

        <div className="flex flex-col gap-20">
          {infrastructureAreas.map(({ id, title, subtitle, description, features, imageAlt, flip }) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br from-[#242323] to-[#1a1919] flex items-center justify-center">
                {/* [CONTENT SLOT] Replace with <img src="..." alt={imageAlt} className="w-full h-full object-cover" /> */}
                <div className="flex flex-col items-center gap-2 text-center p-8">
                  <span className="text-[#6b6969] text-xs font-mono">[CONTENT SLOT]<br />{imageAlt} Image</span>
                </div>
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#917317]/40 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#10ad3a]/40 rounded-br-2xl" />
              </div>

              {/* Content */}
              <div>
                <span className="font-mono text-[#c9a940] text-xs tracking-widest uppercase mb-3 block">{subtitle}</span>
                <h3 className="font-display font-bold text-white text-2xl mb-4">{title}</h3>
                <p className="text-[#a09e9e] text-sm leading-relaxed mb-6">{description}</p>
                <div className="flex flex-col gap-2.5">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-[#a09e9e]">
                      <MdCheckCircle size={16} className="text-[#10ad3a] shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
