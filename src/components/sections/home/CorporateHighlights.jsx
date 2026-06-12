import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MdPublic, MdSecurity, MdEmojiEvents, MdSchool, MdAutorenew, MdStar, MdVerified, MdTrendingUp } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const highlights = [
  {
    icon: MdPublic,
    title: 'Global Reach',
    description: 'We export to leading international markets including the European Union, Middle East, North America, and Asia, meeting strict international standards.',
    color: 'green',
    tags: ['EU', 'Middle East', 'North America', 'Asia'],
    image: '/images/global-reach-icon.png',
    layout: 'odd',
    stats: [{ value: '15+', label: 'Countries' }, { value: '30%', label: 'Export Growth' }]
  },
  {
    icon: MdSecurity,
    title: 'Quality & Sustainability',
    description: "ITRC is recognized across Pakistan's tobacco industry for its commitment to innovation, leadership, and service excellence. We invest in environmentally responsible practices.",
    color: 'gold',
    tags: ['Innovation', 'Sustainability', 'Eco-Friendly'],
    image: '/images/fcv premium.jpeg',
    layout: 'even',
    certs: ['ISO Certified', 'HACCP Compliant']
  },
  {
    icon: MdEmojiEvents,
    title: 'Industry Recognition',
    description: 'A trusted industry leader with seven decades of experience, recognized for reliability, consistency, and premium grade exports.',
    color: 'green',
    tags: ['70+ Years', 'Leadership', 'Trusted Partner'],
    image: '/images/industry-recognition.png',
    layout: 'odd-reverse',
    achievements: ['Top Exporter', 'Quality Award']
  },
  {
    icon: MdSchool,
    title: 'Staff Training',
    description: 'We invest continuously in our workforce, conducting regular training in advanced processing technologies, safety compliance, and grading standards.',
    color: 'gold',
    tags: ['Expertise', 'Safety', 'Continuous Learning'],
    image: '/images/barlay premium.jpeg',
    layout: 'even-gold',
    training: ['500+ Trained', 'Annual Workshops']
  },
  {
    icon: MdAutorenew,
    title: 'Continuous Innovation',
    description: 'Constantly upgrading our Green Leaf Threshing (GLT) plant machinery and laboratory equipment to ensure optimal moisture control and leaf integrity.',
    color: 'green',
    tags: ['Tech Upgrades', 'Precision', 'R&D'],
    image: '/images/continous-innovation.png',
    layout: 'odd',
    upgrades: ['2024 Upgrades', 'Smart Systems']
  }
]

export default function CorporateHighlights() {
  return (
    <section className="bg-gradient-to-b from-[#141313] to-[#0f0f0f] text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#10ad3a]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c9a940]/5 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #10ad3a 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="section-transition-overlay" style={{ '--color-section-bg': '#141313' }} />

      {/* Header section */}
      <div className="pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Our Core Strengths" color="green" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight px-4"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Built for <span className="gradient-text-green">International Excellence</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-xl mx-auto mt-3 md:mt-4 text-sm md:text-base leading-relaxed px-4"
          >
            Every aspect of ITRC's operations is designed to deliver consistent, premium quality that meets the highest international benchmarks.
          </motion.p>
        </motion.div>
      </div>

      {/* Alternating Highlights Rows */}
      <div className="flex flex-col">
        {highlights.map((item, idx) => {
          const { icon: Icon, title, description, color, tags, image, layout, stats, certs, achievements, training, upgrades } = item

          if (layout === 'odd' || layout === 'odd-reverse') {
            return (
              <div
                key={title}
                className="py-12 md:py-16 lg:py-20 border-t border-white/[0.04] bg-gradient-to-b from-[#141313] to-transparent relative overflow-hidden"
              >
                {/* Decorative element */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-[#10ad3a] to-transparent rounded-full blur-3xl" />
                </div>

                <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
                  <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
                    {/* Text block */}
                    <motion.div
                      initial={{ opacity: 0, x: layout === 'odd' ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={layout === 'odd-reverse' ? 'md:order-2' : ''}
                    >
                      {/* Icon with animation */}
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-xl border flex items-center justify-center mb-5 transition-all duration-300 ${color === 'green'
                          ? 'bg-gradient-to-br from-[#10ad3a]/20 to-[#10ad3a]/5 border-[#10ad3a]/30 text-[#10ad3a] shadow-[0_0_20px_rgba(16,173,58,0.2)]'
                          : 'bg-gradient-to-br from-[#c9a940]/20 to-[#c9a940]/5 border-[#c9a940]/30 text-[#c9a940] shadow-[0_0_20px_rgba(201,169,64,0.2)]'
                          }`}
                      >
                        <Icon size={24} className="md:w-6 md:h-6" />
                      </motion.div>

                      <h3 className="font-display font-bold text-white text-xl md:text-2xl lg:text-3xl mb-3 md:mb-4 leading-tight">
                        {title}
                      </h3>

                      <p className="text-[#a09e9e] text-sm md:text-base leading-relaxed mb-4 md:mb-6">
                        {description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                        {tags.map(tag => (
                          <motion.span
                            key={tag}
                            whileHover={{ scale: 1.05 }}
                            className={`px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[10px] md:text-[11px] font-mono uppercase font-semibold ${color === 'green' ? 'hover:border-[#10ad3a]/40 hover:text-[#10ad3a]' : 'hover:border-[#c9a940]/40 hover:text-[#c9a940]'
                              } transition-all duration-300 cursor-default`}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>

                      {/* Additional Stats - FIXED: Properly render objects as strings */}
                      {(stats || achievements || training || upgrades) && (
                        <div className="flex flex-wrap gap-3 md:gap-4 pt-3 md:pt-4 border-t border-white/10">
                          {stats && stats.map((stat, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <MdVerified className={`text-xs ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`} />
                              <span className="text-white/60 text-xs md:text-sm">
                                {stat.value} {stat.label}
                              </span>
                            </div>
                          ))}
                          {achievements && achievements.map((achievement, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <MdVerified className={`text-xs ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`} />
                              <span className="text-white/60 text-xs md:text-sm">{achievement}</span>
                            </div>
                          ))}
                          {training && training.map((train, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <MdVerified className={`text-xs ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`} />
                              <span className="text-white/60 text-xs md:text-sm">{train}</span>
                            </div>
                          ))}
                          {upgrades && upgrades.map((upgrade, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <MdVerified className={`text-xs ${color === 'green' ? 'text-[#10ad3a]' : 'text-[#c9a940]'}`} />
                              <span className="text-white/60 text-xs md:text-sm">{upgrade}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>

                    {/* Image block */}
                    <motion.div
                      initial={{ opacity: 0, x: layout === 'odd' ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                      className={`relative rounded-2xl overflow-hidden aspect-[16/10] bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border ${color === 'green' ? 'border-[#10ad3a]/20' : 'border-[#c9a940]/20'
                        } group shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-500 ${layout === 'odd-reverse' ? 'md:order-1' : ''}`}
                    >
                      <motion.img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.7 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Corner decorations */}
                      <div className={`absolute top-0 left-0 w-12 h-12 md:w-16 md:h-16 border-t-2 border-l-2 ${color === 'green' ? 'border-[#10ad3a]/40' : 'border-[#c9a940]/40'
                        } rounded-tl-2xl`} />
                      <div className={`absolute bottom-0 right-0 w-12 h-12 md:w-16 md:h-16 border-b-2 border-r-2 ${color === 'green' ? 'border-[#10ad3a]/40' : 'border-[#c9a940]/40'
                        } rounded-br-2xl`} />

                      {/* Hover overlay text
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/60 backdrop-blur-sm">
                        <span className="text-white text-sm md:text-base font-semibold">View Details →</span>
                      </div> */}
                    </motion.div>
                  </div>
                </div>
              </div>
            )
          } else {
            // Even layout: full image bg with enhanced overlay
            return (
              <div
                key={title}
                className="relative min-h-[60vh] md:min-h-[70vh] flex items-center py-16 md:py-20 lg:py-24 bg-cover bg-center bg-fixed border-t border-white/[0.04]"
                style={{ backgroundImage: `url('${image}')` }}
              >
                {/* Enhanced gradient overlay */}
                <div className={`absolute inset-0 z-0 ${layout === 'even'
                  ? 'bg-gradient-to-r from-black via-black/90 via-[#064d18]/60 to-black/80'
                  : 'bg-gradient-to-r from-black via-black/90 via-[#917317]/60 to-black/80'
                  }`} />

                {/* Animated overlay pattern */}
                <div className="absolute inset-0 z-0 opacity-20">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.03) 20px, rgba(255,255,255,0.03) 40px)'
                  }} />
                </div>

                <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-xl lg:max-w-2xl"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-xl border flex items-center justify-center mb-5 ${color === 'green'
                        ? 'bg-[#10ad3a]/20 border-[#10ad3a]/40 text-white shadow-[0_0_30px_rgba(16,173,58,0.3)]'
                        : 'bg-[#c9a940]/20 border-[#c9a940]/40 text-white shadow-[0_0_30px_rgba(201,169,64,0.3)]'
                        } backdrop-blur-sm`}
                    >
                      <Icon size={24} className="md:w-6 md:h-6" />
                    </motion.div>

                    <h3 className="font-display font-bold text-white text-2xl md:text-3xl lg:text-4xl mb-3 md:mb-4 leading-tight">
                      {title}
                    </h3>

                    <p className="text-white/80 md:text-white/85 text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                      {description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {tags.map(tag => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.05 }}
                          className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-white border border-white/20 text-[10px] md:text-[11px] font-mono uppercase font-semibold hover:border-[#10ad3a]/50 transition-all duration-300"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Certs for even layout */}
                    {certs && (
                      <div className="flex flex-wrap gap-3 pt-3 border-t border-white/20">
                        {certs.map((cert, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <MdVerified className="text-[#10ad3a] text-sm" />
                            <span className="text-white/70 text-xs md:text-sm">{cert}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Scroll indicator line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>
            )
          }
        })}
      </div>

      {/* Bottom decorative element */}
      <div className="relative py-8 md:py-12 text-center border-t border-white/[0.04] bg-gradient-to-r from-transparent via-[#10ad3a]/5 to-transparent">
        <p className="text-white/30 text-xs md:text-sm font-mono">
          Committed to Excellence • Driven by Innovation • Rooted in Quality
        </p>
      </div>
    </section>
  )
}