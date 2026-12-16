import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import ProjectVisual from '../components/ProjectVisual'

export default function Services() {
  return <><SEO title="Services" description="Explore software, web, mobile, UI/UX, AI and analytics services from Knovia Tech." path="/services"/>
    <section className="page-hero compact page-hero-with-visual"><div className="container page-hero-grid"><div className="page-hero-copy"><span className="eyebrow">CAPABILITIES</span><h1>Built with the<br/><em>right tools.</em></h1><p>Digital services that connect clear thinking, considered design and practical engineering.</p></div><ProjectVisual variant="services"/></div></section>
    <section className="section-pad"><div className="container"><SectionHeading eyebrow="WHAT WE CAN EXPLORE" title="A connected set of capabilities." text="Select a capability to see how it can support a digital project. Service availability and project scope are discussed individually."/><div className="feature-grid service-feature-grid">{services.slice(0,6).map((s,i)=><FeatureCard key={s.title} index={i+1} icon={s.icon} title={s.title} description={s.description} details={s.details}/>)}</div></div></section>
    <section className="cta-inline"><div className="container"><div><span className="eyebrow">HAVE A CHALLENGE?</span><h2>Let's find the right approach.</h2></div><Link className="button button-primary" to="/contact">Discuss a project <ArrowUpRight size={17}/></Link></div></section>
  </>
}
