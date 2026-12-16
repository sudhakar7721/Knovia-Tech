import type { Product } from '../types'

export const products: Product[] = [] = [
  {
    slug: 'knovia-edu', name: 'Knovia Edu', category: 'Education technology',
    description: 'A proposed digital space for bringing education workflows and academic information together.',
    purpose: 'Explore a more connected way to manage education-related information and everyday academic workflows.',
    features: ['Academic information workspace', 'Student and course data views', 'Progress and reporting concepts'],
    stack: ['React', 'TypeScript', 'FastAPI (planned)', 'MySQL (planned)'],
    status: 'Concept', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85',
    hostedSeparately: false
  }
]
