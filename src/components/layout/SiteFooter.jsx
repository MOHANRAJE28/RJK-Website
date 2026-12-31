import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import logo from '../../assets/images/brand/logo.png'
import { company } from '../../data/company.js'
import { services } from '../../data/services.js'

export default function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand">
        <Link className="site-brand" to="/" aria-label="RJK Construction & Interiors home"><img src={logo} alt="RJK Construction & Interiors"/></Link>
        <p>Residential and commercial construction with modern designs and reliable execution.</p>
      </div>
      <div className="footer-column"><h3>Explore</h3><Link to="/#story">About RJK</Link><Link to="/#services">Services</Link><Link to="/projects">Completed projects</Link><Link to="/#contact">Contact</Link></div>
      <div className="footer-column"><h3>Services</h3>{services.slice(0, 5).map((service) => <Link key={service.id} to={`/#services-${service.id}`}>{service.name}</Link>)}</div>
      <div className="footer-column"><h3>Gingee, Tamil Nadu</h3><a href={company.mapUrl} target="_blank" rel="noreferrer">{company.address}</a><a href={`tel:${company.phoneLink}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span><span>Gingee · Villupuram · Thiruvannamalai</span><button onClick={() => window.__rjkLenis ? window.__rjkLenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></div>
  </footer>
}
