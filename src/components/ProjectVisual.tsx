import { Activity, ArrowUpRight, Code2, Database, Layers3 } from 'lucide-react'

type Props = { variant?: 'about' | 'services' | 'careers' }
const content = {
  about: { label: 'IDEAS INTO IMPACT', title: 'Technology, made useful.', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=88', alt: 'Circuit board and modern technology components' },
  services: { label: 'ENGINEERED WITH PURPOSE', title: 'The right tools. Clear outcomes.', image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=88', alt: 'Developer workstation displaying code' },
  careers: { label: 'BUILD WHAT IS NEXT', title: 'Curiosity in motion.', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=88', alt: 'Creative team collaborating around a workspace' }
}
export default function ProjectVisual({ variant = 'about' }: Props) {
  const item = content[variant]
  return <div className={`project-visual project-visual-${variant}`}>
    <img src={item.image} alt={item.alt} loading="lazy" />
    <div className="visual-shade" />
    <div className="visual-label"><span className="visual-pulse" />{item.label}</div>
    <div className="visual-caption"><span>{item.title}</span><ArrowUpRight size={19}/></div>
    <div className="visual-stat visual-stat-one"><Code2 size={17}/><span>BUILD</span></div>
    <div className="visual-stat visual-stat-two"><Database size={17}/><span>DATA</span></div>
    <div className="visual-orbit"><Layers3 size={25}/></div>
    <div className="visual-activity"><Activity size={18}/><span>Ideas · Design · Engineering</span></div>
  </div>
}
