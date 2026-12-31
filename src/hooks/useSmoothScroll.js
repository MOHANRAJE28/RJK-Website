import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false })
    const update = () => ScrollTrigger.update()
    const tick = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__rjkLenis = lenis
    return () => {
      lenis.off('scroll', update)
      gsap.ticker.remove(tick)
      try {
        if (typeof lenis.destroy === 'function') lenis.destroy()
      } catch (error) {
        console.warn('Lenis cleanup skipped:', error)
      }
      if (window.__rjkLenis === lenis) delete window.__rjkLenis
      ScrollTrigger.refresh()
    }
  }, [])
}
