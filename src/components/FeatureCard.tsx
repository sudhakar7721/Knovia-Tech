import { useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, type LucideIcon } from 'lucide-react'

type FeatureCardProps = {
  index: number
  title: string
  description: string
  details: string
  icon: LucideIcon
  className?: string
  tags?: string[]
}

export default function FeatureCard({ index, title, description, details, icon: Icon, className = '', tags = [] }: FeatureCardProps) {
  const [expanded, setExpanded] = useState(false)
  return (
    <article className={`feature-card ${expanded ? 'is-expanded' : ''} ${className}`}>
      <button className="feature-card-trigger" type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
        <span className="feature-index">0{index}</span>
        <span className="feature-icon"><Icon size={25} strokeWidth={1.6}/></span>
        <span className="feature-card-copy"><strong>{title}</strong><span>{description}</span></span>
        <span className="feature-toggle">{expanded ? <ChevronDown size={18}/> : <ArrowUpRight size={18}/>}</span>
      </button>
      <div className="feature-card-details" aria-hidden={!expanded}>
        <p>{details}</p>
        {tags.length > 0 && <div className="feature-tags">{tags.map(tag => <span key={tag}><Check size={12}/>{tag}</span>)}</div>}
      </div>
    </article>
  )
}
