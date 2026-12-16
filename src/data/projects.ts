import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'student-lifecycle-platform', title: 'Student Lifecycle Platform',
    category: 'Web application',
    description: 'A student lifecycle platform concept covering student, alumni and team workflows from one place.',
    status: 'In development', stack: ['React', 'Python', 'FastAPI', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85'
  },
  {
    slug: 'sales-analysis', title: 'Sales Analysis',
    category: 'Data analytics',
    description: 'A data analysis project concept for exploring sales patterns and communicating findings visually.',
    status: 'Concept', stack: ['Python', 'Pandas', 'Visualization'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85'
  },
  {
    slug: 'ai-workbench', title: 'AI Workbench',
    category: 'Artificial intelligence',
    description: 'An experimental space for exploring AI-assisted workflows and small productivity utilities.',
    status: 'Concept', stack: ['Python', 'AI tools'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85'
  }
]
