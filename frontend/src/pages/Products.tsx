import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import SectionWatermark from '../components/SectionWatermark'
import { Boxes, PackageOpen } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'

export default function Products() {
  const { products } = useProducts()
  return <>
    <SEO title="Products" description="Explore digital product concepts and applications from Knovia Tech." path="/products"/>
    <section className="page-hero compact"><div className="container">
      <SectionWatermark icon={Boxes} label="DIGITAL PRODUCTS / IDEAS"/>
      <span className="eyebrow">THE KNOVIA ECOSYSTEM</span><h1>Products with<br/><em>purpose.</em></h1><p>A central showcase for the digital products and applications taking shape under Knovia Tech.</p>
    </div></section>
    <section className="section-pad watermark-section"><SectionWatermark icon={PackageOpen} label="BUILT FOR USEFULNESS"/><div className="container">
      <SectionHeading eyebrow="PRODUCT DIRECTORY" title="Explore what we're building." text="Product statuses are shown transparently. Concept entries describe intended directions, not released functionality."/>
      <div className="product-grid">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
    </div></section>
  </>
}
