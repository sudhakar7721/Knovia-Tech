import { Compass, Lightbulb, ShieldCheck, RefreshCw } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'

const values = [
  {icon: Lightbulb, title:'Curiosity first', text:'We keep learning, asking better questions and exploring new possibilities.'},
  {icon: ShieldCheck, title:'Trust through clarity', text:'We value honest communication, transparent decisions and maintainable work.'},
  {icon: Compass, title:'Purposeful design', text:'We focus on solving the right problem before adding complexity.'},
  {icon: RefreshCw, title:'Continuous growth', text:'We improve through iteration, feedback and thoughtful experimentation.'}
]
export default function About() {
  return <><SEO title="About Us" description="Learn about Knovia Tech, its vision, mission and development philosophy." path="/about"/><section className="page-hero"><div className="container"><span className="eyebrow">THE THINKING BEHIND THE WORK</span><h1>Technology with<br/><em>intention.</em></h1><p>We are building a technology brand around useful ideas, thoughtful execution and a belief in continuous progress.</p></div></section>
    <section className="section-pad"><div className="container split-story"><div><span className="eyebrow">OUR STORY / THE PRESENT</span><h2>A platform for ideas, products and <em>possibility.</em></h2></div><div><p>Knovia Tech is the central home for software products, applications, projects and digital solutions developed under the brand.</p><p>We bring together software development, data analytics and emerging technologies with a focus on practical outcomes. As the work grows, this platform will grow with it.</p><p className="muted-note">Company history, client work and milestones will be added here when verified and ready to share.</p></div></div></section>
    <section className="vision-panel"><div className="container vision-grid"><div><span className="eyebrow">OUR VISION</span><h2>Make tomorrow's technology feel <em>within reach.</em></h2></div><div><span className="eyebrow">OUR MISSION</span><p>To transform promising ideas into clear, accessible and useful digital experiences through learning, design and responsible engineering.</p></div></div></section>
    <section className="section-pad"><div className="container"><SectionHeading eyebrow="OUR VALUES" title="The principles behind every build."/><div className="values-grid">{values.map(({icon:Icon,title,text},i)=><article className="value-card" key={title}><span className="value-number">0{i+1}</span><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  </>
}
