import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react'
import Brand from './Brand'

const links = [
  ['About', '/about'],
  ['Services', '/services'],
  ['Technologies', '/technologies'],
  ['Careers', '/careers']
]
export default function Navbar() {
  const { pathname } = useLocation()\n  const [open, setOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)
  const closeMenu = () => { setOpen(false); setWorkOpen(false) }
  return <header className="site-header">
    <div className="nav-wrap container">
      <Brand />
      <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.slice(0, 1).map(([label, path]) => <NavLink key={path} to={path} onClick={closeMenu} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <div className={`nav-dropdown ${workOpen ? 'dropdown-open' : ''}`}>
          <button className={`nav-dropdown-trigger ${['/products','/projects'].includes(pathname) ? 'active' : ''}`} type="button" aria-expanded={workOpen} onClick={() => setWorkOpen(value => !value)}>Our Work <ChevronDown size={14}/></button>
          <div className="nav-dropdown-panel">
            <Link to="/products" onClick={closeMenu}><span>01</span><strong>Products</strong><small>Digital products & applications</small><ArrowUpRight size={16}/></Link>
            <Link to="/projects" onClick={closeMenu}><span>02</span><strong>Projects</strong><small>Selected work & explorations</small><ArrowUpRight size={16}/></Link>
          </div>
        </div>
        {links.slice(1).map(([label, path]) => <NavLink key={path} to={path} onClick={closeMenu} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <Link className="mobile-contact" to="/contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></Link>
      </nav>
      <Link className="nav-cta" to="/contact">Let's talk <ArrowUpRight size={16}/></Link>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
