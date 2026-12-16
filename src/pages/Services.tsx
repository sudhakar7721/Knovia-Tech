import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Services() {
  return <><SEO title="Services" description="Explore software, web, mobile, UI/UX, AI and analytics services from Knovia Tech." path="/services"/><section className="page-hero compact"><div className="container"><span className="eyebrow">CAPABILITIES</span><h1>From first thought<br/>to <em>finished experience.</em></h1><p>Digital services that connect clear thinking, considered design and practical engineering.</p></div></section><section className="section-pad"><div className="container"><SectionHeading eyebrow="WHAT WE CAN EXPLORE" title="A connected set of capabilities." text="Service availability and project scope are discussed individually. Get in touch to talk through your requirements."/><div className="service-grid full">{services.map((s,i)=><article className="service-tile" key={s.title}><span className="service-index">0{i+1}</span><s.icon size={27}/><h3>{s.title}</h3><p>{s.description}</p><span className="tile-line"/></article>)}</div></div></section><section className="cta-inline"><div className="container"><div><span className="eyebrow">HAVE A CHALLENGE?</span><h2>Let's find the right approach.</h2></div><Link className="button button-primary" to="/contact">Discuss a project <ArrowUpRight size={17}/></Link></div></section></>
}
