/**
 * Divider
 * Decorative horizontal gradient rule for section separation.
 */
export default function Divider({ color = 'green', className = '' }) {
  const gradients = {
    green: 'from-transparent via-[#10ad3a]/40 to-transparent',
    gold:  'from-transparent via-[#917317]/40 to-transparent',
    white: 'from-transparent via-white/10 to-transparent',
  }
  return (
    <div className={`w-full h-px bg-gradient-to-r ${gradients[color] || gradients.green} ${className}`} />
  )
}

/**
 * VerticalDivider
 * For use between horizontal elements.
 */
export function VerticalDivider({ color = 'white', className = '' }) {
  const gradients = {
    green: 'from-transparent via-[#10ad3a]/40 to-transparent',
    white: 'from-transparent via-white/15 to-transparent',
  }
  return (
    <div className={`w-px h-full bg-gradient-to-b ${gradients[color] || gradients.white} ${className}`} />
  )
}

/**
 * SectionDivider
 * Full-width SVG wave divider between page sections.
 */
export function SectionDivider({ flip = false, color = '#1c1b1b' }) {
  return (
    <div className={`w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: 60 }}>
      <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
        <path d="M0 0L1440 0L1440 40C1200 60 960 60 720 40C480 20 240 0 0 40L0 0Z" fill={color} />
      </svg>
    </div>
  )
}
