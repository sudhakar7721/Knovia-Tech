import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import { Code2, Database, Braces, BrainCircuit, Wrench, Cloud } from 'lucide-react'

const groups = [
  {title:'Frontend',icon:Code2,items:['React.js','TypeScript','Vite','Tailwind CSS']},
  {title:'Backend',icon:Braces,items:['Python','FastAPI']},
  {title:'Database',icon:Database,items:['MySQL']},
  {title:'Programming & data',icon:BrainCircuit,items:['Python','TypeScript','Data analytics']},
  {title:'Development tools',icon:Wrench,items:['Visual Studio Code','Git','GitHub','Lucide React']},
  {title:'Cloud & deployment',icon:Cloud,items:['Vercel']}
]
export default function Technologies() {
  return <><SEO title="Technologies" description="Technologies selected for Knovia Tech website and future software projects." path="/technologies"/><section className="page-hero compact"><div className="container"><span className="eyebrow">OUR TOOLKIT</span><h1>Built with the<br/><em>right tools.</em></h1><p>A practical technology foundation chosen for maintainability, flexibility and a strong developer experience.</p></div></section><section className="section-pad"><div className="container"><SectionHeading eyebrow="TECHNOLOGY LANDSCAPE" title="The tools behind the work." text="This list reflects the current website stack and planned options for future applications. Not every technology is used in every project."/><div className="tech-grid">{groups.map(({title,icon:Icon,items},i)=><article className="tech-card" key={title}><div className="tech-card-head"><Icon size={24}/><span>0{i+1}</span></div><h3>{title}</h3><div className="tag-row">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></div></section></>
}
