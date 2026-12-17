import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'

export default function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link to={`/products/${product.slug}`} className="product-image"><img src={product.image} alt={`${product.name} visual`} loading="lazy"/><span className="image-arrow"><ArrowUpRight/></span></Link>
    <div className="product-card-body"><div className="card-meta"><span>{product.category}</span><span className="status">{product.status}</span></div><h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3><p>{product.description}</p><Link className="text-link" to={`/products/${product.slug}`}>Explore product <ArrowUpRight size={16}/></Link></div>
  </article>
}
