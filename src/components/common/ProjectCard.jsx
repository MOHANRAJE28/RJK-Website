import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'

export default function ProjectCard({ project, index = 0, featured = false }) {
  return <article className={`work-card${featured ? ' work-card--featured' : ''}`} style={{ '--card-index': index }}>
    <Link to={`/projects/${project.slug}`} className="work-card-image" aria-label={`View ${project.title}`}>
      <img src={project.image} alt={project.alt} loading="lazy" />
      <span className="work-card-number">{String(index + 1).padStart(2, '0')}</span>
      <span className="work-card-open"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="work-card-body">
      <p className="work-card-place"><MapPin size={14}/>{project.location}</p>
      <div className="work-card-title-row"><h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3><span>{project.category}</span></div>
      <div className="work-card-specs">{project.plot && <span><small>Plot</small>{project.plot}</span>}{project.built && <span><small>Built-up</small>{project.built}</span>}{project.portions && <span><small>Portions</small>{project.portions}</span>}{project.projectType && <span><small>Type</small>{project.projectType}</span>}</div>
    </div>
  </article>
}
