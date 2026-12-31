import { lazy, Suspense } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../data/company.js'
import { projects } from '../data/projects.js'
import { faqs } from '../data/faqs.js'
import Reveal from '../components/animations/Reveal.jsx'
import ImageReveal from '../components/animations/ImageReveal.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import ProjectCard from '../components/common/ProjectCard.jsx'
import ServicesExplorer from '../components/sections/ServicesExplorer.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'
import TestimonialSection from '../components/sections/TestimonialSection.jsx'
const HeroConstructionScene = lazy(() => import('../components/three/HeroConstructionScene.jsx'))

export default function Home() {
  const featured = [projects[5], projects[6], projects[7], projects[2]]
  const accentAt = company.heroTitle.indexOf('Construction & Interiors')
  return <main>
    <section className="hero-section" id="home"><div className="hero-grid-lines"/><div className="hero-visual"><div className="hero-3d-stage"><Suspense fallback={<div className="hero-3d-loading" aria-label="Loading 3D house"/>}><HeroConstructionScene/></Suspense></div><div className="hero-visual-tag"><span>01</span><span>CONSTRUCTION · INTERIORS<br/>RJK · GINGEE, TN</span></div><div className="hero-visual-note">BUILDING · INTERIORS · RENOVATION</div></div><div className="hero-content section-wrap"><span className="eyebrow hero-eyebrow">RJK CONSTRUCTION &amp; INTERIORS · GINGEE</span><h1>{company.heroTitle.slice(0, accentAt)}<i>{company.heroTitle.slice(accentAt)}</i></h1><p>{company.heroDescription}</p><div className="hero-actions"><Link className="button button-copper" to="/projects">Our projects <ArrowUpRight size={17}/></Link><a className="button button-light" href="#contact">Start a conversation <ArrowUpRight size={17}/></a></div></div><a className="hero-scroll" href="#story"><ArrowDown size={16}/> Scroll to explore</a></section>
    <section className="story-section section-wrap" id="story"><div className="story-image"><ImageReveal src={projects[7].image} alt={projects[7].alt}/><span className="image-caption">Interior project · RMK Chola Apartment</span><span className="story-stamp">RJK<br/>CRAFT</span></div><div className="story-copy"><SectionHeading eyebrow="A little about RJK" title={<>Built around<br/><i>your vision.</i></>}>{company.about[0]}</SectionHeading><div className="story-description">{company.about.slice(1).map((text) => <p key={text}>{text}</p>)}</div><div className="value-list">{company.values.map((item,i)=><Reveal key={item.title} delay={i*.08}><div className="value-item"><span>0{i+1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></div></Reveal>)}</div><Link className="inline-link" to="/projects">See completed projects <ArrowUpRight size={17}/></Link></div></section>
    <ServicesExplorer/>
    <section className="projects-section section-wrap" id="projects"><div className="projects-heading"><SectionHeading eyebrow="Selected work" title={<>Made to last.<br/><i>Made for living.</i></>}>A selection of completed residential, commercial and interior projects by RJK.</SectionHeading><Link className="button button-dark" to="/projects">View all projects <ArrowUpRight size={17}/></Link></div><div className="featured-projects">{featured.map((project,index)=><ProjectCard key={project.slug} project={project} index={index} featured={index===0||index===2}/>)}</div></section>
    <section className="service-area-section section-wrap"><div className="area-visual"><div className="area-grid"/><div className="area-pin"><span>RJK</span><small>GINGEE<br/>TAMIL NADU</small></div><span className="area-label">GINGEE · TAMIL NADU</span></div><div className="area-copy"><SectionHeading eyebrow="Where we work" title={<>Rooted in Gingee.<br/><i>Here for nearby districts.</i></>}>RJK Construction &amp; Interiors is based in Gingee and serves projects across Villupuram and Thiruvannamalai districts. Contact us to discuss your location, project scope, and service requirements.</SectionHeading><div className="area-tags">{company.areas.map(area=><span key={area}>{area}</span>)}</div><a className="inline-link" href="#contact">Request a quotation <ArrowUpRight size={17}/></a></div></section>
    <TestimonialSection/>
    <section className="faq-section section-wrap"><div><SectionHeading eyebrow="A few answers" title={<>Before we<br/><i>get started.</i></>}>A few practical details about working with RJK Construction &amp; Interiors.</SectionHeading></div><div className="faq-list">{faqs.map((item,i)=><details key={item.question} open={i===0}><summary><span>{String(i+1).padStart(2,'0')}</span>{item.question}<b>+</b></summary><p>{item.answer}</p></details>)}</div></section><ContactSection/>
  </main>
}
