import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionLabel } from '../../../components/ui/Badge'
import {
  MdClose, MdChevronLeft, MdChevronRight, MdZoomIn,
  MdEmojiEvents, MdVerified
} from 'react-icons/md'

/* ── Real image data ─────────────────────────────────── */
const awards = [
  { id: 0, title: 'Business Excellence Award', year: 2022, issuer: 'Chamber of Commerce', src: '/images/award1.jpeg', color: 'gold' },
  { id: 1, title: 'Export Achievement Award',   year: 2023, issuer: 'Trade Authority',      src: '/images/award2.jpeg', color: 'gold' },
  { id: 2, title: 'Industry Leadership Award',  year: 2021, issuer: 'Tobacco Board',        src: null,                 color: 'green' },
  { id: 3, title: 'Quality Excellence Award',   year: 2020, issuer: 'Commerce Ministry',    src: null,                 color: 'gold' },
  { id: 4, title: 'Innovation Award',           year: 2019, issuer: 'Chamber of Commerce',  src: null,                 color: 'green' },
]

const certificates = [
  { id: 0, title: 'Quality Management Certificate', year: 2021, src: '/images/certificate1.jpeg', color: 'green' },
  { id: 1, title: 'Export Excellence Certification', year: 2022, src: null,                        color: 'green' },
  { id: 2, title: 'Global Trade Compliance',         year: 2023, src: null,                        color: 'green' },
]

/* ── Lightbox ─────────────────────────────────────────── */
function Lightbox({ items, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const [zoomed, setZoomed] = useState(false)

  const prev = useCallback(() => setCurrent(c => (c - 1 + items.length) % items.length), [items.length])
  const next = useCallback(() => setCurrent(c => (c + 1) % items.length), [items.length])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', handler); document.body.style.overflow = '' }
  }, [onClose, prev, next])

  let touchStartX = 0
  const handleTouchStart = (e) => { touchStartX = e.touches[0].clientX }
  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX
    if (dx > 50) prev()
    else if (dx < -50) next()
  }

  const item = items[current]

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-xl"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
        <MdClose size={20} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); setZoomed(z => !z) }}
        className="absolute top-5 right-16 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
        <MdZoomIn size={20} />
      </button>
      <div className="absolute top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-mono">
        {current + 1} / {items.length}
      </div>
      <button onClick={(e) => { e.stopPropagation(); prev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#10ad3a]/50 flex items-center justify-center text-white transition-colors">
        <MdChevronLeft size={26} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); next() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-[#10ad3a]/50 flex items-center justify-center text-white transition-colors">
        <MdChevronRight size={26} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.25 }}
          className="relative"
          onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
          onClick={e => e.stopPropagation()}
        >
          {item.src ? (
            <img
              src={item.src} alt={item.title}
              className={`max-h-[75vh] max-w-[85vw] object-contain rounded-2xl transition-transform duration-300 shadow-2xl ${zoomed ? 'scale-150' : 'scale-100'}`}
            />
          ) : (
            <div className={`w-[480px] h-[340px] max-w-[85vw] rounded-2xl border-2 flex flex-col items-center justify-center gap-4 ${item.color === 'gold' ? 'border-[#c9a940]/40 bg-[#917317]/10' : 'border-[#10ad3a]/40 bg-[#10ad3a]/10'}`}>
              <MdEmojiEvents size={64} className={item.color === 'gold' ? 'text-[#c9a940]/60' : 'text-[#10ad3a]/60'} />
              <div className="text-center px-8">
                <p className="text-white font-bold text-lg">{item.title}</p>
                {item.year && <p className="text-[#a09e9e] text-sm mt-1">{item.year}</p>}
                {item.issuer && <p className="text-[#6b6969] text-xs mt-0.5">{item.issuer}</p>}
              </div>
            </div>
          )}
          <div className="mt-4 text-center">
            <p className="text-white font-semibold text-sm">{item.title}</p>
            {item.year && <p className="text-[#a09e9e] text-xs mt-1">{item.year} {item.issuer ? `· ${item.issuer}` : ''}</p>}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {items.map((_, i) => (
          <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
            className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-[#10ad3a]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
          />
        ))}
      </div>
    </motion.div>
  )
}

/* ── Thumbnail ────────────────────────────────────────── */
function Thumb({ item, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.04, y: -4 }} whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`group relative rounded-2xl border overflow-hidden aspect-[4/3] flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300
        ${item.color === 'gold'
          ? 'border-[#917317]/25 bg-[#917317]/[0.07] hover:border-[#c9a940]/50 hover:bg-[#917317]/15'
          : 'border-[#10ad3a]/20 bg-[#10ad3a]/[0.05] hover:border-[#10ad3a]/45 hover:bg-[#10ad3a]/12'}`}
    >
      {item.src
        ? <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        : (
          <>
            <MdEmojiEvents size={36} className={item.color === 'gold' ? 'text-[#c9a940]/60 group-hover:text-[#c9a940]/90' : 'text-[#10ad3a]/60 group-hover:text-[#10ad3a]/90'} style={{ transition: 'color .3s' }} />
            <div className="text-center px-3">
              <p className="text-white/80 text-xs font-semibold leading-snug group-hover:text-white" style={{ transition: 'color .3s' }}>{item.title}</p>
              {item.year && <p className="text-[#6b6969] text-[10px] mt-0.5">{item.year}</p>}
            </div>
          </>
        )
      }
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
        <MdZoomIn size={28} className="text-white drop-shadow-lg" />
      </div>
    </motion.button>
  )
}

/* ── Main section ─────────────────────────────────────── */
export default function RecognitionGallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section
      className="relative py-24 lg:py-32 overflow-hidden bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('/images/fcv premium.jpeg')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 z-0 premium-image-overlay" />

      <div className="container-custom relative z-10">
        <div className="text-center mb-14">
          <SectionLabel label="Recognition & Certifications" color="gold" align="center" className="mb-5" />
          <h2 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Our <span className="gradient-text-gold">Awards & Certifications</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm">
            Click any thumbnail to open the full gallery with navigation and zoom.
          </p>
        </div>

        {/* Awards Gallery */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#917317]/20 flex items-center justify-center text-[#c9a940]">
              <MdEmojiEvents size={18} />
            </div>
            <h3 className="text-white font-bold text-base">Business Excellence Awards</h3>
            <span className="ml-auto text-[#6b6969] text-xs font-mono">5 Awards</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {awards.map((item, i) => (
              <Thumb key={item.id} item={item} onClick={() => setLightbox({ items: awards, index: i })} />
            ))}
          </div>
        </div>

        {/* Certificates Gallery */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#10ad3a]/15 flex items-center justify-center text-[#10ad3a]">
              <MdVerified size={18} />
            </div>
            <h3 className="text-white font-bold text-base">Certifications</h3>
            <span className="ml-auto text-[#6b6969] text-xs font-mono">Click to view full size</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {certificates.map((item, i) => (
              <Thumb key={item.id} item={item} onClick={() => setLightbox({ items: certificates, index: i })} />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox portal */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox items={lightbox.items} startIndex={lightbox.index} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
