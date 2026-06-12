import { motion } from 'framer-motion'

/**
 * Button
 * Variants: 'primary' | 'secondary' | 'ghost' | 'gold'
 * Sizes: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false,
  icon,
  iconPosition = 'right',
  ...props
}) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const variantClasses = {
    primary: `
      bg-[#10ad3a] text-white font-semibold
      hover:bg-[#0a7a28]
      shadow-[0_0_20px_rgba(16,173,58,0.30)]
      hover:shadow-[0_0_35px_rgba(16,173,58,0.50)]
      border border-[#10ad3a]/0
    `,
    secondary: `
      bg-transparent text-white font-semibold
      border border-white/20
      hover:border-white/40 hover:bg-white/[0.05]
    `,
    ghost: `
      bg-transparent text-[#10ad3a] font-semibold
      border border-[#10ad3a]/40
      hover:bg-[#10ad3a]/10 hover:border-[#10ad3a]/70
    `,
    gold: `
      bg-transparent text-[#c9a940] font-semibold
      border border-[#917317]/50
      hover:bg-[#917317]/10 hover:border-[#c9a940]/70
    `,
    solid_gold: `
      bg-[#917317] text-white font-semibold
      hover:bg-[#c9a940]
      shadow-[0_0_20px_rgba(145,115,23,0.30)]
      hover:shadow-[0_0_35px_rgba(145,115,23,0.50)]
    `,
  }

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    rounded-xl font-medium tracking-wide
    transition-all duration-300 ease-out
    active:scale-[0.97]
    disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
    ${sizeClasses[size] || sizeClasses.md}
    ${variantClasses[variant] || variantClasses.primary}
    ${className}
  `

  const content = (
    <>
      {icon && iconPosition === 'left' && <span>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span>{icon}</span>}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={baseClasses}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  )
}
