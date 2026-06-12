import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdAdd, MdRemove } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

// [CONTENT SLOT] Replace with real FAQs relevant to ITRC's business
const faqs = [
  {
    q: 'What types of tobacco does ITRC process?',
    a: '[CONTENT SLOT] Answer describing all tobacco types ITRC handles — FCV, Burley, Oriental, etc.',
  },
  {
    q: 'What is your minimum order quantity (MOQ)?',
    a: '[CONTENT SLOT] Answer with specific MOQ details, or note that it varies by product type and agreement.',
  },
  {
    q: 'Do you offer export services to international markets?',
    a: '[CONTENT SLOT] Answer confirming export capabilities, listing key markets served or export certifications.',
  },
  {
    q: 'What quality certifications does ITRC hold?',
    a: '[CONTENT SLOT] List all relevant certifications — ISO, local regulatory, international standard bodies.',
  },
  {
    q: 'How long does the redrying process take?',
    a: '[CONTENT SLOT] Describe typical processing turnaround times depending on volume and product type.',
  },
  {
    q: 'Can ITRC handle custom redrying specifications?',
    a: '[CONTENT SLOT] Answer about custom processing capability — temperature profiles, moisture targets, packaging formats.',
  },
]

function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.06, duration: 0.5 }}
      className="border border-white/[0.06] rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/[0.02] transition-colors duration-300"
      >
        <span className="font-medium text-white text-sm pr-4">{q}</span>
        <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${open ? 'bg-[#10ad3a]/20 text-[#10ad3a]' : 'bg-white/[0.05] text-[#a09e9e]'}`}>
          {open ? <MdRemove size={16} /> : <MdAdd size={16} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-[#a09e9e] text-sm leading-relaxed border-t border-white/[0.04] pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FaqSection() {
  return (
    <section className="section-padding bg-[#f0ebeb] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-[#10ad3a]/[0.05] rounded-full blur-[100px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
          <motion.div variants={fadeInUp}><SectionLabel label="FAQs" color="green" align="center" className="mb-5" /></motion.div>
          <motion.h2 variants={fadeInUp} className="font-display font-bold text-[#1c1b1b] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Frequently Asked <span className="text-[#10ad3a]">Questions</span>
          </motion.h2>
        </motion.div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FaqItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
