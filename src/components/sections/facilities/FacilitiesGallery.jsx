import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import { MdClose, MdChevronLeft, MdChevronRight, MdZoomIn } from 'react-icons/md'

const galleryItems = [
  { id: 0, title: 'Plant Exterior', desc: 'Our state-of-the-art GLT facility in Swabi, KPK', cols: 2, rows: 2, icon: '🏭' },
  { id: 1, title: 'Processing Lines', desc: 'Advanced threshing and separation equipment', cols: 1, rows: 1, icon: '⚙️' },
  { id: 2, title: 'Warehouse', desc: 'Climate-controlled tobacco storage facility', cols: 1, rows: 1, icon: '🏪' },
  { id: 3, title: 'Quality Labs', desc: 'In-house analytical and testing laboratory', cols: 1, rows: 2, icon: '🔬' },
  { id: 4, title: 'Export Packaging', desc: 'Auto-pressed 200kg export bales ready for dispatch', cols: 2, rows: 1, icon: '📦' },
  { id: 5, title: 'Loading Operations', desc: 'Efficient container loading and dispatch systems', cols: 1, rows: 1, icon: '🚢' },
]

function Lightbox({ items, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const item = items[current]

  const prev = () => setCurrent(c => (c - 1 + items.length) % items.length)
  const next = () => setCurrent(c => (c + 1) % items.length)

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-xl"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10">
        <MdClose size={20} />
      </button>
      <div className="absolute top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-mono z-10">
        {current + 1} / {items.length}
      </div>
      <button onClick={(e) => { e.stopPropagation(); prev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#10ad3a]/40 flex items-center justify-center text-white transition-colors z-10">
        <MdChevronLeft size={26} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); next() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#10ad3a]/40 flex items-center justify-center text-white transition-colors z-10">
        <MdChevronRight size={26} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div key={current}
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col items-center gap-5"
          onClick={e => e.stopPropagation()}
        >
          <div className="w-[600px] h-[400px] max-w-[85vw] rounded-2xl border border-white/10 bg-white/[0.04] flex flex-col items-center justify-center gap-4">
            <span className="text-7xl">{item.icon}</span>
            <p className="text-white/50 text-xs font-mono">[ Replace with actual facility photo ]</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-lg">{item.title}</p>
            <p className="text-[#a09e9e] text-sm mt-1">{item.desc}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {items.map((_, i) => (
          <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-[#10ad3a]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`} />
        ))}
      </div>
    </motion.div>
  )
}

export default function FacilitiesGallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section className="section-padding bg-[#1c1b1b] relative">
      <div className="section-transition-overlay" style={{ '--color-section-bg': '#1c1b1b' }} />
      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <SectionLabel label="Facilities Gallery" color="green" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Inside Our <span className="gradient-text-green">Facilities</span>
          </h2>
          <p className="text-[#a09e9e] text-sm max-w-xl mx-auto">
            Click any image to open the full gallery. Real facility photos will be displayed here.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: '160px' }}>
          {galleryItems.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setLightbox(i)}
              className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-[#10ad3a]/35 overflow-hidden cursor-pointer transition-all duration-300"
              style={{
                gridColumn: `span ${Math.min(item.cols, 2)}`,
                gridRow: `span ${item.rows}`,
              }}
            >
              {/* Placeholder content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="text-5xl opacity-40 group-hover:opacity-70 transition-opacity duration-300">{item.icon}</span>
                <div className="text-center px-3">
                  <p className="text-[#a09e9e] text-xs font-semibold group-hover:text-white transition-colors duration-300">{item.title}</p>
                  <p className="text-[#6b6969] text-[10px] mt-0.5 group-hover:text-[#a09e9e] transition-colors duration-300">{item.desc}</p>
                </div>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#10ad3a]/0 group-hover:bg-[#10ad3a]/[0.06] transition-colors duration-300 flex items-center justify-center">
                <MdZoomIn size={28} className="text-white opacity-0 group-hover:opacity-80 transition-opacity duration-300 drop-shadow-lg" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox items={galleryItems} startIndex={lightbox} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
