import { Link } from 'react-router-dom'
import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react'
import SEO from '../components/SEO'
import ProjectVisual from '../components/ProjectVisual'
export default function Careers() {
  return <><SEO title="Careers" description="Connect with Knovia Tech about future opportunities and internships." path="/careers"/>
    <section className="page-hero page-hero-with-visual"><div className="container page-hero-grid"><div className="page-hero-copy"><span className="eyebrow">GROW WITH CURIOSITY</span><h1>Make room for<br/><em>what's next.</em></h1><p>We're interested in people who enjoy learning, solving problems and creating thoughtful digital experiences.</p></div><ProjectVisual variant="careers"/></div></section>
    <section className="section-pad"><div className="container career-grid"><article className="career-card"><GraduationCap size={30}/><span className="eyebrow">INTERNSHIPS</span><h2>Learn by building.</h2><p>Interested in an internship or learning opportunity? Send a short introduction and tell us what you'd like to explore.</p><a className="text-link" href="mailto:knoviatech@gmail.com?subject=Internship%20Enquiry">Enquire about internships <ArrowUpRight size={16}/></a></article><article className="career-card muted"><BriefcaseBusiness size={30}/><span className="eyebrow">OPEN ROLES</span><h2>No listed vacancies.</h2><p>There are no confirmed job openings published at this time. This page will be updated when a role is officially available.</p><Link className="text-link" to="/contact">Stay in touch <ArrowUpRight size={16}/></Link></article></div></section>
  </>
}
