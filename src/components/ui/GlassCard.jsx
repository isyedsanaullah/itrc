import { motion } from 'framer-motion'

/**
 * GlassCard
 * Glassmorphism card with optional hover animation, glow, and border.
 *
 * @param {string}   variant   - 'default' | 'green' | 'gold' | 'dark'
 * @param {boolean}  hoverable - Enable hover lift + glow effect
 * @param {boolean}  animated  - Wrap with Framer Motion
 */
export default function GlassCard({
  children,
  variant = 'default',
  hoverable = false,
  animated = false,
  className = '',
  onClick,
  ...props
}) {
  const variantClasses = {
    default: 'bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.14]',
    green:   'bg-[#10ad3a]/[0.06] border border-[#10ad3a]/[0.15] hover:border-[#10ad3a]/30',
    gold:    'bg-[#917317]/[0.06] border border-[#917317]/[0.15] hover:border-[#917317]/30',
    dark:    'bg-[#141313]/80 border border-white/[0.06] hover:border-white/[0.12]',
    light:   'bg-white border border-[#e0d9d9] hover:border-[#c8c0c0]',
  }

  const hoverClasses = hoverable
    ? 'cursor-pointer group hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
    : ''

  const baseClasses = `
    rounded-2xl backdrop-blur-lg
    transition-all duration-400 ease-out
    ${variantClasses[variant] || variantClasses.default}
    ${hoverClasses}
    ${className}
  `

  if (animated) {
    return (
      <motion.div
        className={baseClasses}
        whileHover={hoverable ? { y: -6, transition: { duration: 0.3 } } : undefined}
        onClick={onClick}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={baseClasses} onClick={onClick} {...props}>
      {children}
    </div>
  )
}
