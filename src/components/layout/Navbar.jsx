import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { MdKeyboardArrowRight } from 'react-icons/md'

const navLinks = [
  { label: 'Home',       path: '/' },
  { label: 'About',      path: '/about' },
  { label: 'Products',   path: '/products' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Contact',    path: '/contact' },
]

const drawerVariants = {
  closed: { x: '100%', opacity: 0 },
  open:   { x: 0,     opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 32 } },
}

const linkVariants = {
  closed: { x: 40, opacity: 0 },
  open:   i => ({ x: 0, opacity: 1, transition: { delay: 0.08 + i * 0.07, duration: 0.45, ease: [0.25,0.46,0.45,0.94] } }),
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      const firstSection = document.querySelector('section')
      let heroHeight = firstSection ? firstSection.offsetHeight : 500
      if (heroHeight < 150) {
        heroHeight = 500
      }
      setScrolled(window.scrollY > (heroHeight - 80))
    }

    // Small delay to ensure the DOM has loaded/updated after location changes
    const timer = setTimeout(handleScroll, 100)

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [location.pathname])

  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      {/* ── Desktop / Mobile Bar ──────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1  }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-in-out
          ${scrolled
            ? 'bg-[#1c1b1b]/70 backdrop-blur-md border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
            : 'bg-transparent border-b border-transparent shadow-none'
          }
        `}
      >
        <div className="container-custom flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white border border-white/[0.1] shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300">
              <img src="/images/logo.png" alt="ITRC Logo" className="w-8 h-8 object-contain" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-white text-base tracking-wide flex items-center gap-1">
                ITRC
                <span className="text-[8px] text-[#c9a940] border border-[#917317]/30 px-1 rounded font-mono">1952</span>
              </span>
              <span className="text-[9px] text-[#a09e9e] tracking-[0.15em] uppercase font-mono">itrcpak.com</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, path }) => {
              if (label === 'Products') {
                return (
                  <div
                    key={path}
                    className="relative"
                    onMouseEnter={() => setProductsDropdownOpen(true)}
                    onMouseLeave={() => setProductsDropdownOpen(false)}
                  >
                    <NavLink
                      to={path}
                      className={({ isActive }) => `
                        relative px-4 py-2 text-sm font-medium tracking-wide
                        transition-colors duration-300 flex items-center gap-1 rounded-lg
                        ${isActive || location.pathname.startsWith('/products') ? 'text-[#10ad3a]' : 'text-[#a09e9e] hover:text-white'}
                      `}
                    >
                      {label}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-[#10ad3a]' : 'text-[#a09e9e]'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                      <span className={`
                        absolute bottom-1 left-4 right-4 h-px bg-[#10ad3a]
                        transition-transform duration-300 origin-left
                        ${location.pathname === '/products' ? 'scale-x-100' : 'scale-x-0'}
                      `} />
                    </NavLink>
                    
                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {productsDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 mt-1 w-48 rounded-xl bg-[#1c1b1b]/95 border border-white/[0.08] shadow-xl z-50 p-2 space-y-1 backdrop-blur-xl"
                        >
                          <Link
                            to="/products?filter=premium"
                            className="block px-4 py-2.5 text-xs font-semibold font-mono tracking-wide text-[#a09e9e] hover:text-[#10ad3a] hover:bg-white/[0.03] rounded-lg transition-colors"
                          >
                            Premium Tobacco
                          </Link>
                          <Link
                            to="/products?filter=processed"
                            className="block px-4 py-2.5 text-xs font-semibold font-mono tracking-wide text-[#a09e9e] hover:text-[#10ad3a] hover:bg-white/[0.03] rounded-lg transition-colors"
                          >
                            Processed Tobacco
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              }

              return (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) => `
                    relative px-4 py-2 text-sm font-medium tracking-wide
                    transition-colors duration-300 group rounded-lg
                    ${isActive ? 'text-[#10ad3a]' : 'text-[#a09e9e] hover:text-white'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      <span className={`
                        absolute bottom-1 left-4 right-4 h-px bg-[#10ad3a]
                        transition-transform duration-300 origin-left
                        ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}
                      `} />
                    </>
                  )}
                </NavLink>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/contact"
              className="
                flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-semibold
                bg-[#10ad3a] text-white
                hover:bg-[#0a7a28] active:scale-95
                transition-all duration-300
                shadow-[0_0_20px_rgba(16,173,58,0.3)]
                hover:shadow-[0_0_30px_rgba(16,173,58,0.5)]
              "
            >
              Order Now
              <MdKeyboardArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg glass text-white hover:text-[#10ad3a] transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile Drawer ─────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer Panel */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="closed"
              animate="open"
              exit={{ x: '100%', opacity: 0, transition: { duration: 0.3 } }}
              className="fixed top-0 right-0 bottom-0 w-80 z-50 glass-dark border-l border-white/[0.06] flex flex-col lg:hidden"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-white/[0.06]">
                <Link to="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-white border border-white/[0.1]">
                    <img src="/images/logo.png" alt="ITRC Logo" className="w-6 h-6 object-contain" />
                  </div>
                  <span className="font-display font-bold text-white">ITRC</span>
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg glass text-[#a09e9e] hover:text-white"
                >
                  <HiX size={18} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col gap-1 px-4 py-6 flex-1 overflow-y-auto">
                {navLinks.map(({ label, path }, i) => {
                  if (label === 'Products') {
                    return (
                      <motion.div key={path} custom={i} variants={linkVariants} initial="closed" animate="open" className="flex flex-col">
                        <button
                          onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                          className={`
                            flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium
                            transition-all duration-300 w-full text-left
                            ${location.pathname.startsWith('/products')
                              ? 'bg-[#10ad3a]/15 text-[#10ad3a] border border-[#10ad3a]/20'
                              : 'text-[#a09e9e] hover:bg-white/[0.05] hover:text-white'
                            }
                          `}
                        >
                          <span>{label}</span>
                          <svg
                            className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180 text-[#10ad3a]' : 'text-[#a09e9e]'}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        
                        {/* Sublinks */}
                        <AnimatePresence initial={false}>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden flex flex-col pl-6 pr-2 py-1 space-y-1"
                            >
                              <Link
                                to="/products?filter=premium"
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-wide text-[#a09e9e] hover:text-white hover:bg-[#10ad3a]/5"
                              >
                                Premium Tobacco
                                <MdKeyboardArrowRight size={14} />
                              </Link>
                              <Link
                                to="/products?filter=processed"
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold font-mono tracking-wide text-[#a09e9e] hover:text-white hover:bg-[#10ad3a]/5"
                              >
                                Processed Tobacco
                                <MdKeyboardArrowRight size={14} />
                              </Link>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  }

                  return (
                    <motion.div key={path} custom={i} variants={linkVariants} initial="closed" animate="open">
                      <NavLink
                        to={path}
                        className={({ isActive }) => `
                          flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium
                          transition-all duration-300 group
                          ${isActive
                            ? 'bg-[#10ad3a]/15 text-[#10ad3a] border border-[#10ad3a]/20'
                            : 'text-[#a09e9e] hover:bg-white/[0.05] hover:text-white'
                          }
                        `}
                      >
                        {label}
                        <MdKeyboardArrowRight size={16} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                      </NavLink>
                    </motion.div>
                  )
                })}
              </nav>

              {/* Drawer Footer */}
              <div className="px-4 pb-8 border-t border-white/[0.06] pt-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#10ad3a] text-white hover:bg-[#0a7a28] transition-all duration-300 shadow-[0_0_20px_rgba(16,173,58,0.3)]"
                >
                  Order Now
                  <MdKeyboardArrowRight size={16} />
                </Link>
                <p className="text-center text-[11px] text-[#6b6969] mt-4 font-mono">itrcpak.com</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
