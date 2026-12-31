import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../../assets/images/brand/logo.png'
import { company } from '../../data/company.js'
import { navigation } from '../../data/navigation.js'

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 26)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={`site-nav${scrolled ? ' site-nav--solid' : ''}${open ? ' site-nav--open' : ''}`}>
      <Link className="site-brand" to="/" aria-label="RJK Construction & Interiors home">
        <img src={logo} alt="RJK Construction & Interiors" />
      </Link>
      <button className="nav-toggle" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className="site-links" aria-label="Main navigation">
        {navigation.map((item) => <Link key={item.label} to={item.to} className={item.to === '/project.html' && location.pathname === '/project.html' ? 'is-active' : ''}>{item.label}</Link>)}
        <a className="mobile-call" href={`tel:${company.phoneLink}`}>Call RJK <ArrowUpRight size={16}/></a>
      </nav>
      <a className="nav-cta" href={`tel:${company.phoneLink}`}>Start a conversation <ArrowUpRight size={16}/></a>
    </header>
    {open && <button type="button" className="nav-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
  </>
}
