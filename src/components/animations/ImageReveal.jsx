import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ImageReveal({ src, alt, className = '', priority = false }) {
  const wrap = useRef(null)
  const image = useRef(null)
  useLayoutEffect(() => {
    if (!wrap.current || !image.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(image.current, { clipPath: 'inset(0 100% 0 0)', scale: 1.06 }, {
        clipPath: 'inset(0 0% 0 0)', scale: 1, duration: 1.15, ease: 'power4.inOut',
        scrollTrigger: { trigger: wrap.current, start: 'top 82%', once: true },
      })
    }, wrap.current)
    return () => context.revert()
  }, [])
  return <div ref={wrap} className={`image-reveal ${className}`}><img ref={image} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} /></div>
}
