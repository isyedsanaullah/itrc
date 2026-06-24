import { useState, useEffect, useRef } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion'
import { MdSearch, MdKeyboardArrowRight, MdInfo, MdVerified, MdLocalShipping, MdInventory } from 'react-icons/md'
import { SectionLabel } from '../components/ui/Badge'
import GlassCard from '../components/ui/GlassCard'
import CtaSection from '../components/sections/home/CtaSection'
import { productsData } from '../data/productsData'
import { staggerContainer, fadeInUp } from '../animations/variants'

export default function Products() {
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const qualitySectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: qualitySectionRef,
    offset: ["start end", "end start"]
  })

  const sectionOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const sectionScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8])
  const sectionY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [50, 0, 0, -50])

  // Categories list based on specs
  const categories = ['All', 'Flue Cured', 'Air Cured', 'Sun Cured', 'Processed']

  // Parse query parameters to set filter state on load/update
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search)
    const filterVal = queryParams.get('filter')
    if (filterVal === 'processed') {
      setSelectedCategory('Processed')
    } else if (filterVal === 'premium') {
      setSelectedCategory('All')
    }
  }, [location.search])

  // Handle category selection
  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
  }

  // Filter products based on category, query parameters, and search query
  const filteredProducts = productsData.filter(product => {
    const queryParams = new URLSearchParams(location.search)
    const filterVal = queryParams.get('filter')

    let matchesCategory = false
    if (selectedCategory === 'All') {
      // If URL filter is premium, hide processed products on the 'All' view
      if (filterVal === 'premium') {
        matchesCategory = product.type === 'Premium'
      } else {
        matchesCategory = true
      }
    } else {
      matchesCategory = product.category === selectedCategory
    }

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Handle scrolling to hash anchor on page load
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1)
      const element = document.getElementById(targetId)
      if (element) {
        // Find product category and switch to it first if filtered out
        const product = productsData.find(p => p.id === targetId)
        if (product) {
          setSelectedCategory('All') // Switch to All to make sure it is visible
        }

        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' })
          element.classList.add('ring-2', 'ring-[#10ad3a]', 'ring-offset-4', 'ring-offset-[#1c1b1b]')
          setTimeout(() => {
            element.classList.remove('ring-2', 'ring-[#10ad3a]', 'ring-offset-4', 'ring-offset-[#1c1b1b]')
          }, 3000)
        }, 100)
      }
    }
  }, [location])

  const qualityCards = [
    {
      icon: MdVerified,
      title: 'Chemical Analysis',
      desc: 'Comprehensive chemical profiling for consistent nicotine and reducing sugar ratios.',
      stats: ['99.9% Accuracy', 'ISO 17025', 'Daily Testing']
    },
    {
      icon: MdInventory,
      title: 'Physical Testing',
      desc: 'Rigorous physical parameter validation, including leaf size, scrap checks, and stem moisture.',
      stats: ['±0.1% Precision', '24/7 Monitoring', 'Automated Systems']
    },
    {
      icon: MdLocalShipping,
      title: 'International Standards',
      desc: 'Strict compliance with global phytosanitary regulations, packaging standards, and export safety.',
      stats: ['Global Certified', 'Phytosanitary', 'Export Ready']
    }
  ]

  return (
    <div className="bg-[#1c1b1b] min-h-screen text-white">
      {/* ── Hero Section ──────────────────────── */}
      <section
        className="relative min-h-[65vh] lg:min-h-screen flex items-center overflow-hidden border-b border-white/[0.06] bg-fixed bg-cover bg-center pt-24 py-20 lg:py-32"
        style={{ backgroundImage: "url('/images/product-hero.png')" }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 hero-gradient-overlay z-0 pointer-events-none" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#064d18]/15 via-transparent to-[#1c1b1b]/35 z-[1] pointer-events-none" />

        <div className="absolute inset-0 z-[1]"
          style={{ backgroundImage: 'linear-gradient(rgba(16,173,58,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(16,173,58,0.02) 1px, transparent 1px)', backgroundSize: '80px 80px' }}
        />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6 text-xs font-mono text-[#a09e9e]"
          >
            <Link to="/" className="hover:text-[#10ad3a] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#a09e9e]">Products</span>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="lg:col-span-2"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel label="Our Portfolio" color="green" className="mb-5" />
              </motion.div>
              <motion.h1 variants={fadeInUp} className="font-display font-bold text-white leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
                Premium Tobacco <span className="gradient-text-green">Products</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-[#a09e9e] leading-relaxed text-sm sm:text-base max-w-xl">
                Discover our extensive range of high-quality tobacco varieties and processed products, crafted through decades of expertise and innovation.
              </motion.p>
            </motion.div>

            {/* Stats list */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 lg:col-span-1 lg:hidden"
            >
              {[
                { value: '10+', label: 'Product Varieties' },
                { value: '70+', label: 'Years Experience' },
                { value: '15+', label: 'Export Countries' }
              ].map(({ value, label }) => (
                <div key={label} className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] text-center hover:border-[#10ad3a]/25 hover:bg-[#10ad3a]/[0.02] transition-all duration-300">
                  <p className="font-display font-bold text-white text-2xl">{value}</p>
                  <p className="text-[#a09e9e] text-[10px] tracking-wide font-mono uppercase mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Main Catalog Workspace ──────────────── */}
      <section className="py-16 container-custom relative">
        <div className="section-transition-overlay" />
        {/* Filter Bar & Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 pb-6 border-b border-white/[0.06]"
        >
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono tracking-wide transition-all duration-300
                  ${selectedCategory === category
                    ? 'bg-[#10ad3a] text-white shadow-[0_0_20px_rgba(16,173,58,0.3)]'
                    : 'border border-white/[0.08] text-[#a09e9e] hover:border-[#10ad3a]/30 hover:text-white bg-white/[0.01]'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative max-w-md w-full">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#6b6969]">
              <MdSearch size={20} />
            </span>
            <input
              type="text"
              placeholder="Search products by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white text-sm placeholder-[#6b6969] focus:border-[#10ad3a]/50 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* Info Strip */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs font-mono text-[#6b6969]">
            Showing {filteredProducts.length} of {productsData.length} products
          </p>
          {selectedCategory !== 'All' && (
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-xs text-[#10ad3a] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                id={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#10ad3a]/30 hover:bg-[#10ad3a]/[0.02] transition-all duration-500"
              >
                <div className="grid md:grid-cols-5 gap-6">
                  {/* Left Column: Product Image */}
                  <div className="md:col-span-2 relative rounded-xl overflow-hidden aspect-[4/3] md:aspect-square bg-gradient-to-br from-[#242323] to-[#1a1919] border border-white/[0.08]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#10ad3a] text-white text-[9px] font-mono tracking-wider uppercase font-semibold">
                      {product.type}
                    </span>
                    <span className="absolute bottom-3 left-3 text-white text-[10px] font-mono uppercase bg-black/60 px-2 py-0.5 rounded border border-white/[0.1]">
                      {product.category}
                    </span>
                  </div>

                  {/* Right Column: Details & Specs */}
                  <div className="md:col-span-3 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-[#10ad3a] transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-[#a09e9e] text-xs leading-relaxed mb-4">
                        {product.description}
                      </p>

                      {/* Display Specifications conditional based on product type */}
                      {product.type === 'Premium' ? (
                        <div className="grid grid-cols-2 gap-3 mb-4 text-[11px] font-mono border-t border-white/[0.06] pt-3">
                          {product.specs.season && (
                            <div>
                              <span className="text-[#6b6969] block">Season:</span>
                              <span className="text-white">{product.specs.season}</span>
                            </div>
                          )}
                          {product.specs.color && (
                            <div>
                              <span className="text-[#6b6969] block">Color:</span>
                              <span className="text-white">{product.specs.color}</span>
                            </div>
                          )}
                          {product.specs.nicotine && (
                            <div>
                              <span className="text-[#6b6969] block">Nicotine:</span>
                              <span className="text-white">{product.specs.nicotine}</span>
                            </div>
                          )}
                          {product.specs.sugar && (
                            <div>
                              <span className="text-[#6b6969] block">Sugar:</span>
                              <span className="text-white">{product.specs.sugar}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-3 mb-4 text-[11px] font-mono border-t border-white/[0.06] pt-3">
                          {product.specs.grade && (
                            <div>
                              <span className="text-[#6b6969] block">Grade:</span>
                              <span className="text-white">{product.specs.grade}</span>
                            </div>
                          )}
                          {product.specs.stage && (
                            <div>
                              <span className="text-[#6b6969] block">Stage:</span>
                              <span className="text-white">{product.specs.stage}</span>
                            </div>
                          )}
                          {product.specs.packaging && (
                            <div>
                              <span className="text-[#6b6969] block">Packaging:</span>
                              <span className="text-white">{product.specs.packaging}</span>
                            </div>
                          )}
                          {product.specs.status && (
                            <div>
                              <span className="text-[#6b6969] block">Status:</span>
                              <span className="text-white">{product.specs.status}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 mt-2">
                      <Link
                        to="/contact"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10ad3a] text-white text-[11px] font-semibold hover:bg-[#0a7a28] transition-colors duration-300"
                      >
                        Enquire Now <MdKeyboardArrowRight size={14} />
                      </Link>

                      {/* Detailed technical popup triggers if premium */}
                      {product.type === 'Premium' && (
                        <div className="group/pop relative">
                          <button className="flex items-center gap-1 text-[11px] font-mono text-[#a09e9e] hover:text-white">
                            <MdInfo size={14} className="text-[#10ad3a]" /> Crop Cycle
                          </button>

                          <div className="absolute bottom-full right-0 mb-2 w-64 p-3 rounded-lg bg-black border border-white/[0.08] shadow-2xl opacity-0 invisible group-hover/pop:opacity-100 group-hover/pop:visible transition-all duration-300 z-20 text-[10px] font-mono space-y-2">
                            <p className="text-white border-b border-white/[0.08] pb-1 font-bold">Agronomic Stages</p>
                            <div>
                              <span className="text-[#6b6969] block">Crop Stages:</span>
                              <span className="text-[#a09e9e]">{product.specs.cropStages.sowing || product.specs.cropStages}</span>
                            </div>
                            {product.specs.leafColor && (
                              <div>
                                <span className="text-[#6b6969] block">Leaf Color:</span>
                                <span className="text-[#a09e9e]">{product.specs.leafColor.plains || product.specs.leafColor.all}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Quality Assurance Section with Scroll Animations ────────────────────── */}
      <motion.section
        ref={qualitySectionRef}
        style={{
          opacity: sectionOpacity,
          scale: sectionScale,
          y: sectionY,
          backgroundImage: "url('/images/product2.png')"
        }}
        className="py-20 border-t border-white/[0.06] relative overflow-hidden bg-fixed bg-cover bg-center"
      >
        {/* Enhanced Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/45 to-black/65 pointer-events-none z-0" />

        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L37 23 L40 33 L30 28 L20 33 L23 23 L15 15 L25 15 Z' fill='%2310ad3a' fill-opacity='0.05'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '40px'
          }} />
        </div>

        {/* Animated gradient line at top */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/50 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
        />

        <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-80px' }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel label="Quality Assurance" color="green" align="center" className="mb-4 md:mb-5" />
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-display font-bold text-white text-2xl md:text-3xl lg:text-4xl mb-4"
            >
              International QC Standards
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-white/70 text-sm md:text-base leading-relaxed max-w-2xl mx-auto"
            >
              All our products undergo rigorous quality control processes to ensure they meet international standards. From seed selection to final processing, we maintain the highest quality standards in the industry.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-60px' }}
            className="grid md:grid-cols-3 gap-6 md:gap-8"
          >
            {qualityCards.map(({ icon: Icon, title, desc, stats }, idx) => (
              <motion.div
                key={title}
                variants={fadeInUp}
                custom={idx}
                whileHover={{
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group relative p-6 md:p-8 rounded-2xl bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-sm border border-white/10 hover:border-[#10ad3a]/40 transition-all duration-500 shadow-xl hover:shadow-2xl"
              >
                {/* Animated background gradient on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#10ad3a]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon with animation */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative"
                >
                  <Icon size={32} className="text-[#10ad3a] mb-4 group-hover:scale-110 transition-transform duration-300" />
                </motion.div>

                <h4 className="font-display font-bold text-white text-base md:text-lg mb-3 group-hover:text-[#10ad3a] transition-colors duration-300">
                  {title}
                </h4>

                <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-4">
                  {desc}
                </p>

                {/* Stats badges */}
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/10">
                  {stats.map((stat, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 text-white/40 text-[9px] md:text-[10px] font-mono"
                    >
                      <MdVerified size={8} className="text-[#10ad3a]" />
                      {stat}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-[#10ad3a]/20 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-[#10ad3a]/20 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </motion.div>

          {/* Additional trust badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12 pt-8 border-t border-white/10"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
              <MdVerified className="text-[#10ad3a] text-lg" />
              <span className="text-white/70 text-xs md:text-sm font-mono tracking-wide">
                ISO 9001:2015 Certified • HACCP Compliant • GMP Standards
              </span>
            </div>
          </motion.div>
        </div>

        {/* Animated gradient line at bottom */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/30 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
        />
      </motion.section>

      <CtaSection bgImage="/images/about-cta.png" />
    </div>
  )
}