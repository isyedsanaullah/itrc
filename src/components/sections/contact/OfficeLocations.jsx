import { motion } from 'framer-motion'
import { MdLocationOn } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with real office locations
const offices = [
  {
    name: '[Office / Location Name]',
    type: 'Headquarters',
    address: '[CONTENT SLOT] Full address line 1',
    city:    '[City], [Province]',
    country: 'Pakistan',
    mapUrl:  '#', // [CONTENT SLOT] Replace with Google Maps link
  },
  {
    name: '[Office / Location Name]',
    type: 'Processing Facility',
    address: '[CONTENT SLOT] Full address line 1',
    city:    '[City], [Province]',
    country: 'Pakistan',
    mapUrl:  '#',
  },
]

export default function OfficeLocations() {
  return (
    <section className="section-padding bg-[#1c1b1b] relative overflow-hidden" id="locations">
      <div className="container-custom">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <motion.div variants={fadeInUp}><SectionLabel label="Our Locations" color="green" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
            Find <span className="gradient-text-green">ITRC</span>
          </motion.h2>
        </motion.div>

        {/* Map Embed Slot + Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#141313]"
            style={{ minHeight: 320 }}
            id="map"
          >
            {/* [INTEGRATION SLOT] Replace this div with:
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!..."
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            */}
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-3 text-center p-8">
              <MdLocationOn size={40} className="text-[#10ad3a]/40" />
              <p className="text-[#6b6969] text-sm font-mono">[INTEGRATION SLOT]<br />Google Maps Embed</p>
              <p className="text-[#6b6969] text-xs font-mono">Replace with Google Maps iframe</p>
            </div>
          </motion.div>

          {/* Location Cards */}
          <div className="flex flex-col gap-4">
            {offices.map(({ name, type, address, city, country, mapUrl }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/25 transition-all duration-400"
              >
                <span className="text-[#10ad3a] text-[10px] font-mono tracking-widest uppercase block mb-1">{type}</span>
                <h3 className="font-display font-bold text-white text-sm mb-2">{name}</h3>
                <p className="text-[#a09e9e] text-xs leading-relaxed mb-3">
                  {address}<br />{city}<br />{country}
                </p>
                <a href={mapUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#10ad3a] font-medium hover:gap-2.5 transition-all duration-300"
                >
                  <MdLocationOn size={14} /> View on Map
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
