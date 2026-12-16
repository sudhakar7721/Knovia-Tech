import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SEO from '../components/SEO'
export default function NotFound() {
  return <><SEO title="Page not found" description="The page you requested could not be found."/><section className="not-found container"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Looks like this<br/><em>page wandered off.</em></h1><p>The link may be outdated or the page may have moved.</p><Link className="button button-primary" to="/"><ArrowLeft size={17}/> Back to home</Link></section></>
}
