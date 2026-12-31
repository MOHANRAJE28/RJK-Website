import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

export default function PageTransition({ children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    // Keep routed content visible during startup; animate only its small position shift.
    const context = gsap.context(() => gsap.fromTo(ref.current, { y: 8 }, { y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform' }), ref.current)
    return () => context.revert()
  }, [])
  return <div ref={ref}>{children}</div>
}
