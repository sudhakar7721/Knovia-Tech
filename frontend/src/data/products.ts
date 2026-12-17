import type { Product } from '../types'

export const products: Product[] = [
  {
    slug: 'knovia-edu', name: 'Knovia Edu', category: 'Education technology',
    description: 'A proposed digital space for bringing education workflows and academic information together.',
    purpose: 'Explore a more connected way to manage education-related information and everyday academic workflows.',
    features: ['Academic information workspace', 'Student and course data views', 'Progress and reporting concepts'],
    stack: ['React', 'TypeScript', 'FastAPI (planned)', 'MySQL (planned)'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  },
  {
    slug: 'knovia-analytics', name: 'Knovia Sales Analysis', category: 'Data analytics',
    description: 'A sales analytics showcase concept focused on turning business data into clearer decisions.',
    purpose: 'Present sales information through structured reporting, visual summaries and actionable insights.',
    features: ['Sales performance overview', 'Trend and category analysis', 'Interactive reporting concepts'],
    stack: ['Python', 'Pandas', 'Data visualization'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  },
  {
    slug: 'knovia-ai', name: 'Knovia AI', category: 'Artificial intelligence',
    description: 'A home for future AI-powered applications, experiments and productivity tools.',
    purpose: 'Showcase practical experiments that apply emerging AI capabilities to useful digital experiences.',
    features: ['AI application showcase', 'Automation concepts', 'Research and experiment notes'],
    stack: ['Python', 'FastAPI (planned)', 'AI APIs (to be selected)'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  },
  {
    slug: 'knovia-flow', name: 'Knovia Flow', category: 'Workflow automation',
    description: 'A proposed workspace for organising repeatable business processes and connected team workflows.',
    purpose: 'Explore how clear digital workflows can reduce manual steps and make everyday processes easier to follow.',
    features: ['Workflow planning and tracking', 'Task and process automation concepts', 'Team activity overview'],
    stack: ['React', 'TypeScript', 'FastAPI (planned)', 'MySQL (planned)'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  },
  {
    slug: 'knovia-insight', name: 'Knovia Insight', category: 'Business intelligence',
    description: 'A proposed analytics workspace for turning operational data into understandable reports and dashboards.',
    purpose: 'Make key measures, trends and business information easier to explore and communicate.',
    features: ['Interactive dashboard concepts', 'KPI and trend exploration', 'Report-ready data visualisation'],
    stack: ['Python', 'Pandas', 'React', 'Data visualization'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  }
]
