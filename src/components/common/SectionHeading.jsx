import Reveal from '../animations/Reveal.jsx'

export default function SectionHeading({ eyebrow, title, children, dark = false }) {
  return <Reveal className={`section-heading${dark ? ' section-heading--light' : ''}`}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </Reveal>
}
