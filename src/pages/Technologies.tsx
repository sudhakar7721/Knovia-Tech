import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { Code2, Database, Braces, BrainCircuit, Wrench, Cloud, Cpu } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import SectionWatermark from '../components/SectionWatermark'

const groups = [
  {title:'Frontend',icon:Code2,description:'The presentation layer that shapes the interface and user experience.',details:'Frontend technology focuses on responsive layouts, accessible components, navigation and the interactions people use directly.'},
  {title:'Backend',icon:Braces,description:'Application logic and server-side capabilities.',details:'Backend systems handle business rules, application services, authentication and communication between the interface and stored data.'},
  {title:'Database',icon:Database,description:'Structured storage and information management.',details:'Database technology organises application information, supports reliable queries and helps maintain data consistency.'},
  {title:'Data & Analytics',icon:BrainCircuit,description:'Turning information into useful insights.',details:'Data and analytics workflows help prepare, explore, interpret and communicate information for better decisions.'},
  {title:'Development Tools',icon:Wrench,description:'Tools that support efficient development workflows.',details:'Development tools assist with writing, reviewing, versioning, debugging and maintaining software throughout its lifecycle.'},
  {title:'Cloud & Deployment',icon:Cloud,description:'Publishing and operating digital applications.',details:'Cloud and deployment services help make applications available, manage environments and support updates after release.'}
]
export default function Technologies() {
  return <><SEO title="Technologies" description="Explore the technology categories used across Knovia Tech projects." path="/technologies"/><section className="page-hero compact"><div className="container"><SectionWatermark icon={Cpu} label="TOOLS / SYSTEMS / IDEAS"/><span className="eyebrow">OUR TOOLKIT</span><h1>Built with the<br/><em>right tools.</em></h1><p>A practical technology foundation chosen for maintainability, flexibility and a strong developer experience.</p></div></section><section className="section-pad watermark-section"><SectionWatermark icon={Braces} label="ENGINEERED WITH INTENTION"/><div className="container"><SectionHeading eyebrow="TECHNOLOGY LANDSCAPE" title="The types behind the work." text="Explore the role each technology category plays in creating and delivering digital solutions."/><div className="feature-grid tech-feature-grid">{groups.map(({title,icon,description,details},i)=><FeatureCard key={title} index={i+1} icon={icon} title={title} description={description} details={details}/>)}</div></div></section></>
}
