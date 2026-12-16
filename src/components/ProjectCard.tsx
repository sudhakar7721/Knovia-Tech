import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../types'

export default function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <div className="project-image"><img src={project.image} alt={`${project.title} project preview`} loading="lazy"/><span className="status-float">{project.status}</span></div>
    <div className="project-body"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(item => <span key={item}>{item}</span>)}</div><span className="project-note">Project overview <ArrowUpRight size={15}/></span></div>
  </article>
}
