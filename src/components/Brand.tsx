import { Link } from 'react-router-dom'

export default function Brand() {
  return <Link to="/" className="brand" aria-label="Knovia Tech home">
    <span className="brand-mark">K<span>.</span></span>
    <span className="brand-copy"><strong>KNOVIA TECH</strong><small>INNOVATE. DEVELOP. TRANSFORM.</small></span>
  </Link>
}
