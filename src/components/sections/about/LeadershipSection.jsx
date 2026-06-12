import { motion } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdPerson, MdStars, MdWorkHistory } from 'react-icons/md'

const principles = [
  { title: 'Participative Environment', desc: 'Encouraging input from all levels to improve quality and innovation' },
  { title: 'Continuous Innovation', desc: 'Always seeking better ways to serve our customers and improve processes' },
  { title: 'Quality Focus', desc: 'Uncompromising commitment to excellence in every aspect of our work' },
]

export default function LeadershipSection() {
  return (
    <section className="section-padding bg-[#1a1919] relative">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#1a1919' }} />
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — Founder Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <SectionLabel label="Founder & Leadership" color="gold" className="mb-8" />

            <div className="relative p-8 rounded-3xl border border-[#917317]/25 bg-gradient-to-br from-[#917317]/[0.07] to-transparent overflow-hidden">
              {/* Decorative corner glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#c9a940]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Avatar placeholder */}
              <div className="flex items-center gap-5 mb-8">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#917317]/30 to-[#5a480e]/20 border border-[#c9a940]/30 flex items-center justify-center flex-shrink-0">
                  <MdPerson size={36} className="text-[#c9a940]/70" />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#10ad3a] border-2 border-[#1a1919] flex items-center justify-center">
                    <MdStars size={10} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-xl leading-tight">Mr. Jan Bahadar Khan</h3>
                  <p className="text-[#c9a940] text-sm font-medium mt-0.5">Chief Executive & Founder</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <MdWorkHistory size={13} className="text-[#6b6969]" />
                    <span className="text-[#6b6969] text-xs">50+ Years of Experience</span>
                  </div>
                </div>
              </div>

              <p className="text-[#a09e9e] leading-relaxed text-sm mb-6">
                Mr. Jan Bahadar Khan is the visionary founder whose five decades of experience and entrepreneurship laid the foundation for the company. Under his leadership, International Tobacco Redrying Company (ITRC) evolved from a domestic-focused operation to a major exporter and processor of premium tobacco products.
              </p>

              {/* Experience badge */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#917317]/10 border border-[#917317]/20">
                <div className="text-center">
                  <p className="font-display font-bold text-[#c9a940] text-3xl leading-none">50+</p>
                  <p className="text-[#917317] text-[10px] font-mono uppercase tracking-wider mt-1">Years</p>
                </div>
                <div className="w-px h-10 bg-[#917317]/30" />
                <p className="text-[#a09e9e] text-xs leading-relaxed">
                  Decades of hands-on expertise transforming ITRC into a world-class tobacco processing enterprise
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Guiding Principles + Culture */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-8"
          >
            <div>
              <SectionLabel label="Our People & Culture" color="green" className="mb-6" />
              <p className="text-[#a09e9e] leading-relaxed mb-8">
                Our employees are the foundation of our success. ITRC fosters a participative work environment, encouraging input from all levels to improve quality, efficiency, and innovation.
              </p>
            </div>

            <div>
              <p className="text-[#10ad3a] text-xs font-mono font-semibold uppercase tracking-widest mb-5">Our Guiding Principles</p>
              <div className="space-y-4">
                {principles.map(({ title, desc }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: 0.1 * i + 0.2, duration: 0.5 }}
                    className="flex gap-4 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/25 hover:bg-[#10ad3a]/[0.03] transition-all duration-300"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#10ad3a]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#10ad3a] text-xs font-bold font-mono">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">{title}</p>
                      <p className="text-[#6b6969] text-xs leading-relaxed">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
