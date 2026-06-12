import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useScrollReveal
 * Attaches a GSAP ScrollTrigger reveal animation to a ref'd element.
 *
 * @param {object} options
 * @param {string}  options.from        - 'bottom' | 'left' | 'right' | 'top' | 'fade'
 * @param {number}  options.distance    - px offset to animate from (default 50)
 * @param {number}  options.duration    - seconds (default 0.9)
 * @param {number}  options.delay       - seconds (default 0)
 * @param {string}  options.start       - ScrollTrigger start value (default "top 88%")
 * @param {boolean} options.stagger     - apply stagger to children (default false)
 * @param {number}  options.staggerAmt  - stagger amount (default 0.12)
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const {
    from       = 'bottom',
    distance   = 50,
    duration   = 0.9,
    delay      = 0,
    start      = 'top 88%',
    stagger    = false,
    staggerAmt = 0.12,
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const fromVars = {
      bottom: { opacity: 0, y:  distance },
      top:    { opacity: 0, y: -distance },
      left:   { opacity: 0, x: -distance },
      right:  { opacity: 0, x:  distance },
      fade:   { opacity: 0 },
    }[from] || { opacity: 0, y: distance }

    const targets = stagger ? el.children : el

    const tween = gsap.from(targets, {
      ...fromVars,
      duration,
      delay,
      ease: 'power3.out',
      stagger: stagger ? staggerAmt : 0,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach(t => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [from, distance, duration, delay, start, stagger, staggerAmt])

  return ref
}

export default useScrollReveal
