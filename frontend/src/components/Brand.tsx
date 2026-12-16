import { Link } from 'react-router-dom'

/** Brand lock-up: emblem and wordmark share one centre line so they always align. */
export default function Brand() {
  return <Link to="/" className="brand" aria-label="Knovia Tech home">
    <span className="brand-logo"><img src="/logo-192.png" alt="" width={48} height={48} decoding="async"/></span>
    <span className="brand-copy"><strong>KNOVIA TECH</strong><small>INNOVATE. DEVELOP. TRANSFORM.</small></span>
  </Link>
}
