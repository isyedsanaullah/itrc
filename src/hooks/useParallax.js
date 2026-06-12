import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * useParallax
 * Applies a GSAP parallax effect (vertical scroll offset) to an element.
 *
 * @param {number} speed  - Parallax speed multiplier. Positive = slower, Negative = faster.
 *                          E.g. 0.3 moves at 30% scroll speed (feels floating)
 * @param {string} start  - ScrollTrigger start (default "top bottom")
 * @param {string} end    - ScrollTrigger end (default "bottom top")
 */
export function useParallax(speed = 0.3, start = 'top bottom', end = 'bottom top') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const tween = gsap.to(el, {
      yPercent: speed * 30,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: true,
      },
    })

    return () => {
      tween.kill()
    }
  }, [speed, start, end])

  return ref
}

export default useParallax
