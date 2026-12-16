import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['About', '/about'],
  ['Products', '/products'],
  ['Services', '/services'],
  ['Technologies', '/technologies'],
  ['Careers', '/careers']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)
  return <header className="site-header">
    <div className="nav-wrap container">
      <Brand />
      <nav id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <Link className="mobile-contact" to="/contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></Link>
      </nav>
      <Link className="nav-cta" to="/contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
