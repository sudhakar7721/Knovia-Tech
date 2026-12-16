export type Status = 'In development' | 'Concept' | 'Available'
export type Product = {
  slug: string; name: string; category: string; description: string; purpose: string;
  features: string[]; stack: string[]; status: Status; image: string;
  demoUrl?: string; docsUrl?: string; githubUrl?: string; hostedSeparately: boolean
}
export type Project = {
  slug: string; title: string; category: string; description: string;
  status: Status; stack: string[]; image: string
}
