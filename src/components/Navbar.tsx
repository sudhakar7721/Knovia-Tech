import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['About', '/about'], ['Products', '/products'], ['Projects', '/projects'],
  ['Services', '/services'], ['Technologies', '/technologies'], ['Careers', '/careers']
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="nav-wrap container">
      <Brand />
      <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <Link className="mobile-contact" to="/contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={16}/></Link>
      </nav>
      <Link className="nav-cta" to="/contact">Let's talk <ArrowUpRight size={16}/></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
