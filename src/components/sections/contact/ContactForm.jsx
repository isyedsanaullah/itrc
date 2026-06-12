import { useState } from 'react'
import { motion } from 'framer-motion'
import { MdSend, MdCheckCircle } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp } from '../../../animations/variants'

const inquiryTypes = [
  'Product Enquiry',
  'Processing Services',
  'Partnership / Distribution',
  'Export & Import',
  'General Information',
  'Other',
]

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', type: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // [INTEGRATION SLOT] Connect to backend API, EmailJS, Formspree, or similar service
    setSubmitted(true)
  }

  return (
    <section className="section-padding bg-[#141313] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#10ad3a]/[0.04] rounded-full blur-[100px] pointer-events-none" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Left: Header */}
          <motion.div
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <motion.div variants={fadeInUp}><SectionLabel label="Send a Message" color="green" className="mb-5" /></motion.div>
            <motion.h2 variants={fadeInUp} className="font-display font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
              We'd Love to <span className="gradient-text-green">Hear From You</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-[#a09e9e] text-sm leading-relaxed mb-8">
              {/* [CONTENT SLOT] Contact form intro — response time, preferred contact channel */}
              Fill in the form and our team will get back to you within [X] business days. For urgent enquiries, please call us directly.
            </motion.p>

            {/* Response Promise */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3 p-4 rounded-xl border border-[#10ad3a]/20 bg-[#10ad3a]/[0.04]">
              <MdCheckCircle size={20} className="text-[#10ad3a] shrink-0" />
              <p className="text-[#a09e9e] text-xs leading-relaxed">
                {/* [CONTENT SLOT] Response time guarantee */}
                We aim to respond to all inquiries within <strong className="text-white">[X] business hours</strong>.
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center p-12 rounded-2xl border border-[#10ad3a]/25 bg-[#10ad3a]/[0.05]">
                <div className="w-16 h-16 rounded-full bg-[#10ad3a]/20 flex items-center justify-center mb-4">
                  <MdCheckCircle size={32} className="text-[#10ad3a]" />
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2">Message Sent!</h3>
                <p className="text-[#a09e9e] text-sm">Thank you for reaching out. We'll be in touch shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-6 text-[#10ad3a] text-sm font-medium hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#a09e9e] text-xs font-mono">Full Name *</label>
                    <input
                      required type="text" placeholder="[Your Name]"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#a09e9e] text-xs font-mono">Company</label>
                    <input
                      type="text" placeholder="[Company Name]"
                      value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#a09e9e] text-xs font-mono">Email Address *</label>
                    <input
                      required type="email" placeholder="you@company.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#a09e9e] text-xs font-mono">Phone Number</label>
                    <input
                      type="tel" placeholder="+00 000 0000000"
                      value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#a09e9e] text-xs font-mono">Inquiry Type</label>
                  <select
                    value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-[#1c1b1b] border border-white/[0.08] text-sm focus:border-[#10ad3a]/50 transition-all duration-300 text-white"
                  >
                    <option value="" className="text-[#6b6969]">Select inquiry type...</option>
                    {inquiryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[#a09e9e] text-xs font-mono">Message *</label>
                  <textarea
                    required rows={5} placeholder="Describe your inquiry, requirements, or questions..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#10ad3a] text-white font-semibold text-sm hover:bg-[#0a7a28] transition-all duration-300 shadow-[0_0_20px_rgba(16,173,58,0.3)] hover:shadow-[0_0_40px_rgba(16,173,58,0.5)] mt-2"
                >
                  <MdSend size={16} /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
