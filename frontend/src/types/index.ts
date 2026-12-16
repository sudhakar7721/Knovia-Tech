export type Status = 'In development' | 'Concept' | 'Available'
export type Product = {
  slug: string; name: string; category: string; description: string; purpose: string;
  features: string[]; stack: string[]; status: Status; image: string;
  demoUrl?: string; docsUrl?: string; githubUrl?: string; hostedSeparately: boolean
}

export type User = { id: number; username: string; email: string; role: 'user' | 'admin' }
export type Enquiry = { id: number; name: string; email: string; subject: string; message: string; status: 'new' | 'read' | 'archived'; created_at: string }
