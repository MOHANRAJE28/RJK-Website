import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '../../data/testimonials.js'
import { projects } from '../../data/projects.js'
import SectionHeading from '../common/SectionHeading.jsx'

export default function TestimonialSection() {
  const [index, setIndex] = useState(0)
  const item = testimonials[index]
  const project = projects[5]
  return <section className="testimonial-section section-wrap" aria-labelledby="testimonial-title">
    <div className="testimonial-heading"><SectionHeading eyebrow="Customer words" title={<>Trust built<br/><i>together.</i></>}/><span className="temporary-note">TEMPORARY PREVIEW · REPLACE WITH APPROVED CUSTOMER FEEDBACK</span></div>
    <div className="testimonial-panel"><div className="testimonial-photo"><img src={project.image} alt={project.alt} loading="lazy"/><span>RJK · COMPLETED PROJECT</span></div><div className="testimonial-copy"><Quote size={28}/><span className="testimonial-label">{item.label}</span><blockquote>{item.quote}</blockquote><p className="testimonial-attribution">{item.attribution}</p><p className="testimonial-project">{item.project}</p><div className="testimonial-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}><ArrowLeft/></button><span>{String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}</span><button type="button" aria-label="Next testimonial" onClick={() => setIndex((index + 1) % testimonials.length)}><ArrowRight/></button></div></div></div>
  </section>
}
