import { motion } from 'framer-motion';

/**
 * SectionLabel
 * Eyebrow label with decorative line — appears above section headings.
 *
 * @param {string}  label    - Uppercase short label text
 * @param {string}  color    - 'green' | 'gold' | 'white'
 * @param {string}  align    - 'left' | 'center'
 */
export function SectionLabel({ label, color = 'green', align = 'left', className = '' }) {
  const colors = {
    green: {
      text: 'text-[#10ad3a]',
      border: 'border-[#10ad3a]/40',
      bg: 'bg-[#0a1a0f]',
      hoverBg: 'hover:bg-[#0d2412]',
      glow: 'shadow-[0_0_12px_rgba(16,173,58,0.15)]',
      dot: 'bg-[#10ad3a]',
      line: 'bg-gradient-to-r from-[#10ad3a]/60 to-transparent'
    },
    gold: {
      text: 'text-[#c9a940]',
      border: 'border-[#c9a940]/40',
      bg: 'bg-[#1a1708]',
      hoverBg: 'hover:bg-[#24200b]',
      glow: 'shadow-[0_0_12px_rgba(201,169,64,0.15)]',
      dot: 'bg-[#c9a940]',
      line: 'bg-gradient-to-r from-[#c9a940]/60 to-transparent'
    },
    white: {
      text: 'text-white/90',
      border: 'border-white/30',
      bg: 'bg-[#1a1a1a]',
      hoverBg: 'hover:bg-[#252525]',
      glow: 'shadow-[0_0_12px_rgba(255,255,255,0.08)]',
      dot: 'bg-white/90',
      line: 'bg-gradient-to-r from-white/50 to-transparent'
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${className}`}
    >
      {/* Animated decorative line (left side) */}
      {align === 'left' && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 40, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className={`h-px ${colors[color].line}`}
        />
      )}

      <motion.span
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`
          inline-flex items-center gap-2 px-4 py-1.5 rounded-full border 
          backdrop-blur-sm transition-all duration-300
          ${colors[color].border} 
          ${colors[color].bg}
          ${colors[color].hoverBg}
          ${colors[color].glow}
        `}
      >
        {/* Animated dot */}
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 500 }}
          className={`w-1.5 h-1.5 rounded-full ${colors[color].dot}`}
        >
          <motion.span
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-full bg-current opacity-60"
          />
        </motion.span>

        <span className={`text-[11px] font-mono font-semibold tracking-[0.2em] uppercase ${colors[color].text}`}>
          {label}
        </span>
      </motion.span>

      {/* Animated decorative line (right side) */}
      {align === 'center' && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 40, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className={`h-px bg-gradient-to-l ${colors[color].line.replace('to-transparent', 'from-transparent')}`}
        />
      )}
    </motion.div>
  );
}

/**
 * Badge
 * Small status or category chip with interactive animations.
 */
export function Badge({ children, variant = 'green', className = '', onClick, icon: IconComponent }) {
  const variants = {
    green: {
      bg: 'bg-[#0a1a0f]',
      hoverBg: 'hover:bg-[#0d2412]',
      text: 'text-[#10ad3a]',
      border: 'border-[#10ad3a]/40',
      glow: 'hover:shadow-[0_0_12px_rgba(16,173,58,0.15)]',
      dot: '#10ad3a'
    },
    gold: {
      bg: 'bg-[#1a1708]',
      hoverBg: 'hover:bg-[#24200b]',
      text: 'text-[#c9a940]',
      border: 'border-[#c9a940]/40',
      glow: 'hover:shadow-[0_0_12px_rgba(201,169,64,0.15)]',
      dot: '#c9a940'
    },
    white: {
      bg: 'bg-[#1a1a1a]',
      hoverBg: 'hover:bg-[#252525]',
      text: 'text-white/90',
      border: 'border-white/30',
      glow: 'hover:shadow-[0_0_12px_rgba(255,255,255,0.08)]',
      dot: '#ffffff'
    },
    red: {
      bg: 'bg-[#1f0a0a]',
      hoverBg: 'hover:bg-[#2a0f0f]',
      text: 'text-red-400',
      border: 'border-red-500/40',
      glow: 'hover:shadow-[0_0_12px_rgba(239,68,68,0.15)]',
      dot: '#f87171'
    },
  };

  const badgeContent = (
    <>
      {IconComponent && (
        <motion.span
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mr-1"
        >
          <IconComponent className="w-3 h-3" />
        </motion.span>
      )}
      <span className="relative z-10">{children}</span>

      {/* Subtle shine effect */}
      <motion.span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
        animate={{
          background: [
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)"
          ]
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </>
  );

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.05,
        transition: { type: "spring", stiffness: 400, damping: 15 }
      }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
        text-[11px] font-semibold tracking-wide backdrop-blur-sm
        border cursor-pointer overflow-hidden
        transition-all duration-300 ease-out
        ${variants[variant].bg}
        ${variants[variant].hoverBg}
        ${variants[variant].text}
        ${variants[variant].border}
        ${variants[variant].glow}
        ${onClick ? 'cursor-pointer' : 'cursor-default'}
        ${className}
      `}
      onClick={onClick}
      role={onClick ? 'button' : 'status'}
      tabIndex={onClick ? 0 : undefined}
    >
      {badgeContent}
    </motion.span>
  );
}

// Optional: Additional animated variants
export const AnimatedBadge = Object.assign(Badge, {
  // Pulsing badge for notifications/alerts
  Pulse: ({ children, ...props }) => (
    <motion.div
      animate={{
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <Badge {...props}>
        <motion.span
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {children}
        </motion.span>
      </Badge>
    </motion.div>
  ),

  // Rotating badge for loading states
  Loading: ({ children, ...props }) => (
    <Badge {...props}>
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="inline-block mr-1 text-current"
      >
        ⟳
      </motion.span>
      {children}
    </Badge>
  ),

  // Bouncing badge for attention
  Bounce: ({ children, ...props }) => (
    <motion.div
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
    >
      <Badge {...props}>{children}</Badge>
    </motion.div>
  ),

  // Glowing badge for important items
  Glow: ({ children, ...props }) => (
    <motion.div
      animate={{
        boxShadow: [
          '0 0 0 0 rgba(16,173,58,0.2)',
          '0 0 0 3px rgba(16,173,58,0.1)',
          '0 0 0 0 rgba(16,173,58,0.2)'
        ]
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <Badge {...props}>{children}</Badge>
    </motion.div>
  )
});

export default SectionLabel;