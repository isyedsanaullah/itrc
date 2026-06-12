import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MdKeyboardArrowRight, MdStar, MdTrendingUp, MdVerified } from 'react-icons/md'
import { SectionLabel } from '../../ui/Badge'
import { staggerContainer, fadeInUp, scaleIn } from '../../../animations/variants'
import { productsData } from '../../../data/productsData'

export default function ProductsPreview() {
  const [activeTab, setActiveTab] = useState('Premium')
  const [hoveredCard, setHoveredCard] = useState(null)

  const premiumProducts = productsData.filter(p => p.type === 'Premium')
  const processedProducts = productsData.filter(p => p.type === 'Processed').slice(0, 6)
  const displayedProducts = activeTab === 'Premium' ? premiumProducts : processedProducts

  // Tab icons and stats
  const tabInfo = {
    Premium: {
      icon: '🌿',
      count: premiumProducts.length,
      badge: 'Premium Quality',
      gradient: 'from-[#10ad3a]/20 to-transparent'
    },
    Processed: {
      icon: '🏭',
      count: processedProducts.length,
      badge: 'Industrial Grade',
      gradient: 'from-[#c9a940]/20 to-transparent'
    }
  }

  return (
    <section className="section-padding bg-gradient-to-br from-[#0f0f0f] via-[#141313] to-[#0a0a0a] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#10ad3a]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#c9a940]/5 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #10ad3a 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Diagonal lines */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #10ad3a 0px, #10ad3a 1px, transparent 1px, transparent 20px)',
          }}
        />
      </div>

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-8 md:mb-12 lg:mb-16"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel label="Our Products" color="green" align="center" className="mb-4 md:mb-5" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-display font-bold text-white leading-tight mb-3"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 2.8rem)' }}
          >
            Premium Tobacco <span className="gradient-text-green">Varieties</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-[#a09e9e] max-w-2xl mx-auto text-sm md:text-base leading-relaxed px-4"
          >
            Discover our extensive range of high-quality tobacco varieties and processed products, crafted through decades of expertise.
          </motion.p>
        </motion.div>

        {/* Enhanced Toggle Tabs */}
        <div className="flex justify-center gap-3 md:gap-4 mb-10 md:mb-12 px-4">
          {['Premium', 'Processed'].map((tab) => {
            const info = tabInfo[tab]
            const isActive = activeTab === tab

            return (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative px-5 md:px-8 py-3 md:py-3.5 rounded-xl text-sm md:text-base font-semibold font-mono tracking-wider 
                  transition-all duration-300 cursor-pointer overflow-hidden group
                  ${isActive
                    ? 'text-white shadow-2xl'
                    : 'border border-white/10 text-[#a09e9e] hover:border-[#10ad3a]/40 hover:text-white bg-white/[0.02]'
                  }
                `}
              >
                {/* Active tab background */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e]"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}

                {/* Content */}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-lg">{info.icon}</span>
                  <span className="hidden sm:inline">{tab}</span>
                  <span className="sm:hidden">{tab === 'Premium' ? 'Premium' : 'Processed'}</span>

                  {/* Badge count */}
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-1 px-1.5 py-0.5 rounded-md bg-white/20 text-[10px] font-bold"
                    >
                      {info.count}
                    </motion.span>
                  )}
                </span>

                {/* Shine effect on hover */}
                {!isActive && (
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Product Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-7 px-4"
          >
            {displayedProducts.map(({ id, name, category, description, image }, idx) => (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onHoverStart={() => setHoveredCard(id)}
                onHoverEnd={() => setHoveredCard(null)}
                className="group relative rounded-2xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] 
                  backdrop-blur-sm border border-white/10 hover:border-[#10ad3a]/40 
                  transition-all duration-500 overflow-hidden cursor-pointer"
              >
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#10ad3a]/20 via-transparent to-[#10ad3a]/20" />
                </div>

                {/* Card Image Section */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f]">
                  <motion.img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />

                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                  {/* Category badge */}
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="absolute top-3 left-3 z-10"
                  >
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#10ad3a] to-[#0d8a2e] text-white text-[10px] font-mono tracking-wider uppercase font-semibold shadow-lg">
                      <MdVerified size={10} />
                      {category}
                    </span>
                  </motion.div>

                  {/* Premium/Processed indicator */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-white/80 text-[9px] font-mono">
                      {activeTab === 'Premium' ? '🌟 Premium' : '⚙️ Processed'}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 md:p-6 relative">
                  {/* Decorative icon background */}
                  <div className="absolute right-4 top-4 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                    {activeTab === 'Premium' ? '🌿' : '🏭'}
                    <span className="text-6xl font-bold">•</span>
                  </div>

                  <h3 className="font-display font-bold text-white text-base md:text-lg mb-2 leading-snug group-hover:text-[#10ad3a] transition-colors duration-300">
                    {name}
                  </h3>

                  <p className="text-[#a09e9e] text-xs md:text-sm leading-relaxed mb-4 line-clamp-2">
                    {description}
                  </p>

                  {/* Stats or tags (enhanced visual) */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[9px] font-mono">
                      <MdStar size={8} />
                      Premium Grade
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-white/40 text-[9px] font-mono">
                      <MdTrendingUp size={8} />
                      High Demand
                    </span>
                  </div>

                  {/* View link with animation */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="border-t border-white/10 pt-3 mt-auto"
                  >
                    <Link
                      to={activeTab === 'Premium' ? `/products?filter=premium#${id}` : `/products?filter=processed#${id}`}
                      className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-[#10ad3a] hover:text-white transition-all duration-300 group/link"
                    >
                      <span>View Specifications</span>
                      <MdKeyboardArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </motion.div>
                </div>

                {/* Hover shine effect */}
                {hoveredCard === id && (
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent"
                  />
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Enhanced CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center mt-12 md:mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to={activeTab === 'Premium' ? "/products?filter=premium" : "/products?filter=processed"}
              className="group relative inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 rounded-xl bg-gradient-to-r from-[#10ad3a]/10 to-transparent border border-[#10ad3a]/40 hover:border-[#10ad3a] text-[#10ad3a] text-sm md:text-base font-semibold transition-all duration-300 overflow-hidden"
            >
              {/* Shine background */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#10ad3a]/20 to-transparent" />

              <span className="relative z-10">
                {activeTab === 'Premium' ? 'View All Premium Products' : 'View All Processed Products'}
              </span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <MdKeyboardArrowRight size={16} />
              </motion.div>
            </Link>
          </motion.div>

          {/* Additional info text */}
          <p className="text-white/30 text-xs mt-4">
            {tabInfo[activeTab].count} {activeTab.toLowerCase()} products available
          </p>
        </motion.div>
      </div>

      {/* Bottom decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10ad3a]/20 to-transparent" />
    </section>
  )
}