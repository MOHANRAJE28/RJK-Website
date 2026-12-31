import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { brand } from '../data.js'
const canonical = 'https://www.rjkconstruction.in'
const waLink = (message) => `https://wa.me/919629634417?text=${encodeURIComponent(message)}`

function Meta({ title, description, path, image='/image/Logo.png', schema }) {
  useEffect(() => {
    document.title = title
    const set = (selector, attr, value, createName) => {
      let el = document.head.querySelector(selector)
      if (!el) { el=document.createElement('meta'); el.setAttribute(createName[0],createName[1]); document.head.appendChild(el) }
      el.setAttribute(attr,value)
    }
    set('meta[name="description"]','content',description,['name','description'])
    set('meta[property="og:title"]','content',title,['property','og:title'])
    set('meta[property="og:description"]','content',description,['property','og:description'])
    set('meta[property="og:url"]','content',canonical+path,['property','og:url'])
    set('meta[property="og:image"]','content',canonical+image,['property','og:image'])
    let link=document.head.querySelector('link[rel="canonical"]'); if(!link){link=document.createElement('link');link.rel='canonical';document.head.appendChild(link)} link.href=canonical+path
    let ld=document.head.querySelector('#rjk-route-schema'); if(!ld){ld=document.createElement('script');ld.id='rjk-route-schema';ld.type='application/ld+json';document.head.appendChild(ld)} ld.textContent=JSON.stringify(schema||{ '@context':'https://schema.org','@type':'HomeAndConstructionBusiness',name:brand.name,url:canonical+'/',telephone:brand.phoneLink,email:brand.email,image:canonical+'/image/Logo.png',address:{'@type':'PostalAddress',streetAddress:'SS COMPLEX, 1ST FLOOR, TIRUVANNAMALAI MAIN ROAD, INDIAN BANK UPSTAIRS',addressLocality:'Gingee',addressRegion:'Tamil Nadu',postalCode:'604202',addressCountry:'IN'},areaServed:[{'@type':'AdministrativeArea',name:'Villupuram district'},{'@type':'AdministrativeArea',name:'Thiruvannamalai district'}]})
  },[title,description,path,image,schema])
  return null
}

function Loader() {
  const [show,setShow]=useState(!sessionStorage.getItem('rjk-loader-seen'))
  useEffect(()=>{if(!show)return;const t=setTimeout(()=>{setShow(false);sessionStorage.setItem('rjk-loader-seen','1')},2800);return()=>clearTimeout(t)},[show])
  return <AnimatePresence>{show&&<motion.div className="loader" initial={{opacity:1}} exit={{opacity:0,transition:{duration:.55}}} aria-label="Loading RJK Construction and Interiors"><img src="/image/Logo.png" alt=""/><div className="loader-blueprint"><span/><span/><span/><span/></div><p>Building your vision</p><div className="loader-line"><i/></div></motion.div>}</AnimatePresence>
}

function Header() {
  const [open,setOpen]=useState(false); const location=useLocation()
  useEffect(()=>setOpen(false),[location])
  const detail=location.pathname.startsWith('/projects/')
  return <><a className="skip-link" href="#main-content">Skip to main content</a><header className="site-header"><Link to="/" className="brand" aria-label="RJK home"><img src="/image/Logo.png" alt="RJK Construction & Interiors"/><span><b>RJK</b><small>CONSTRUCTION &amp; INTERIORS</small></span></Link><button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'} aria-label="Primary navigation"><Link to="/#home">Home</Link><Link to="/#about">About</Link><Link to="/project.html" className={location.pathname==='/project.html'||detail?'active':''}>Projects</Link><Link to="/#services">Services</Link><Link to="/#contact">Contact us</Link><a className="nav-mobile-call" href={`tel:${brand.phoneLink}`}>Call for a consultation</a></nav><a className="header-cta" href={`tel:${brand.phoneLink}`}>Call for a consultation <ArrowUpRight size={16}/></a>{open&&<button className="nav-scrim" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}</header></>
}

function Footer() { return <footer className="footer"><div className="footer-top"><Link to="/" className="brand footer-brand"><img src="/image/Logo.png" alt=""/><span><b>RJK</b><small>CONSTRUCTION &amp; INTERIORS</small></span></Link><p>Construction and interior services in Gingee, Villupuram, and Thiruvannamalai districts.</p><a className="footer-call" href={waLink('Hello, I would like to discuss a construction or interior project.')}>Start a conversation <ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RJK Construction &amp; Interiors</span><div><Link to="/">Home</Link><Link to="/project.html">Projects</Link><Link to="/#services">Services</Link><Link to="/#contact">Contact</Link><a href={`tel:${brand.phoneLink}`}>{brand.phone}</a><a href={`mailto:${brand.email}`}>{brand.email}</a></div><span>Gingee, Tamil Nadu</span></div></footer> }
function FloatingActions(){return <div className="floating-actions"><a href={`tel:${brand.phoneLink}`} aria-label={`Call RJK ${brand.phone}`}><Phone/></a><a href={waLink('Hello, I would like to discuss a construction or interior project.')} aria-label="Contact RJK on WhatsApp"><span>WA</span></a><button aria-label="Scroll to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button></div>}
export { Meta, Loader, Header, Footer, FloatingActions }
 