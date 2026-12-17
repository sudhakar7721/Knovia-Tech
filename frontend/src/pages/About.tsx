import { Compass, Lightbulb, ShieldCheck, RefreshCw, Cpu } from 'lucide-react'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import SectionWatermark from '../components/SectionWatermark'

const values = [
  {icon: Lightbulb, title:'Curiosity first', text:'We keep learning, asking better questions and exploring new possibilities.', details:'Curiosity helps us look beyond the obvious, understand new challenges and discover better ways to solve them.'},
  {icon: ShieldCheck, title:'Trust through clarity', text:'We value honest communication, transparent decisions and maintainable work.', details:'We aim to make decisions understandable, communicate openly and build solutions that are easier to maintain.'},
  {icon: Compass, title:'Purposeful design', text:'We focus on solving the right problem before adding complexity.', details:'Every feature should have a reason to exist. We put user needs, accessibility and clarity at the centre of design.'},
  {icon: RefreshCw, title:'Continuous growth', text:'We improve through iteration, feedback and thoughtful experimentation.', details:'We treat every release as an opportunity to learn, refine the experience and make steady progress.'}
]
export default function About() {
  return <><SEO title="About Us" description="Learn about Knovia Tech, its vision, mission and development philosophy." path="/about"/><section className="page-hero"><div className="container">
      <SectionWatermark icon={Cpu} label="IDEAS / ENGINEERING / IMPACT"/><span className="eyebrow">THE THINKING BEHIND THE WORK</span><h1>Technology with<br/><em>intention.</em></h1><p>We are building a technology brand around useful ideas, thoughtful execution and a belief in continuous progress.</p></div></section>
    <section className="section-pad watermark-section"><SectionWatermark icon={Compass} label="OUR FOUNDATION"/><div className="container split-story"><div><span className="eyebrow">THE PRESENT</span><h2>A platform for ideas, products and <em>possibility.</em></h2></div><div className="about-story-box"><span className="about-box-kicker">OUR FOUNDATION</span><p>Knovia Tech is the central home for software products, applications, projects and digital solutions developed under the brand.</p><p>We bring together software development, data analytics and emerging technologies with a focus on practical outcomes. As the work grows, this platform will grow with it.</p><p className="muted-note">Company history, client work and milestones will be added here when verified and ready to share.</p><span className="about-box-mark">K.</span></div></div></section>
    <section className="vision-panel watermark-section"><SectionWatermark icon={Cpu} label="VISION / MISSION"/><div className="container vision-grid"><div><span className="eyebrow">OUR VISION</span><h2>Make tomorrow's technology feel <em>within reach.</em></h2></div><div><span className="eyebrow">OUR MISSION</span><p>To transform promising ideas into clear, accessible and useful digital experiences through learning, design and responsible engineering.</p></div></div></section>
    <section className="section-pad watermark-section"><SectionWatermark icon={Compass} label="VALUES / PRINCIPLES"/><div className="container"><SectionHeading eyebrow="OUR VALUES" title="The principles behind every build." text="Select a principle to explore how it guides the way we work."/><div className="feature-grid values-feature-grid">{values.map(({icon,title,text,details},i)=><FeatureCard key={title} index={i+1} icon={icon} title={title} description={text} details={details}/>)}</div></div></section>
  </>
}
