import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  const [category,setCategory] = useState('All')
  const [query,setQuery] = useState('')
  const categories = ['All',...Array.from(new Set(projects.map(p=>p.category)))]
  const filtered = useMemo(()=>projects.filter(p=>(category==='All'||p.category===category)&&`${p.title} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase())),[category,query])
  return <><SEO title="Projects" description="Browse project explorations and development work from Knovia Tech." path="/projects"/><section className="page-hero compact"><div className="container"><span className="eyebrow">SELECTED WORK & EXPLORATIONS</span><h1>Ideas in<br/><em>progress.</em></h1><p>Projects that reflect our curiosity across software, data and emerging technology.</p></div></section><section className="section-pad"><div className="container"><SectionHeading eyebrow="PROJECT ARCHIVE" title="Explore the work." text="Browse project entries by category or search for a technology. Status labels distinguish active development from early concepts."/><div className="filter-toolbar"><div className="filter-tabs" aria-label="Filter projects">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects"/></label></div>{filtered.length ? <div className="project-grid">{filtered.map(p=><ProjectCard key={p.slug} project={p}/>)}</div> : <div className="empty-state"><SlidersHorizontal/><h3>No matching projects</h3><p>Try another search term or category.</p><button className="text-link" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}</div></section></>
}
