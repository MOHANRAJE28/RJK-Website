import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import SectionHeading from '../common/SectionHeading.jsx'
import { services } from '../../data/services.js'

export default function ServicesExplorer() {
  const [activeIndex, setActiveIndex] = useState(0)
  const imageRef = useRef(null)
  const active = services[activeIndex]
  useEffect(() => {
    if (!imageRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => gsap.fromTo(imageRef.current, { autoAlpha: 0.48, scale: 1.035 }, { autoAlpha: 1, scale: 1, duration: 0.65, ease: 'power2.out' }), imageRef.current)
    return () => context.revert()
  }, [activeIndex])
  return <section className="services-section section-wrap" id="services">
    <div className="services-top"><SectionHeading eyebrow="What we do" title={<>Spaces shaped<br/><i>with purpose.</i></>}>Construction and interior services for residential and commercial projects.</SectionHeading><span className="section-coordinate">01 / 11<br/>RJK SERVICES</span></div>
    <div className="service-explorer">
      <div className="service-list" aria-label="RJK services">
        {services.map((service, index) => <button type="button" id={`services-${service.id}`} className={`service-select${index === activeIndex ? ' is-active' : ''}`} key={service.id} aria-expanded={index === activeIndex} aria-controls="service-preview" onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)}>
          <span className="service-number">{service.number}</span><span className="service-name">{service.name}</span><ArrowUpRight size={17}/>
          {index === activeIndex && <span className="service-short-description">{service.description}</span>}
        </button>)}
      </div>
      <div className="service-preview" id="service-preview" aria-live="polite">
        <div className="service-preview-image"><img ref={imageRef} key={active.id} src={active.image} alt={active.alt} loading="lazy"/><span className="service-preview-index">{active.number} / 11</span></div>
        <div className="service-preview-copy"><span className="eyebrow">RJK SERVICE</span><h3>{active.name}</h3><p>{active.description}</p><a href="#contact" className="inline-link">Discuss this service <ArrowUpRight size={16}/></a></div>
      </div>
    </div>
  </section>
}
