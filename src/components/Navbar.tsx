import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, LogIn, LogOut, Inbox } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Brand from './Brand'
import { explore, connect } from '../data/navigation'

const links = [...explore, connect[0]]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const closeMenu = () => setOpen(false)

  // Header condenses and gains depth after the page starts scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 12)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // A glowing pill glides to the hovered / focused link, then returns to the active one.
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const place = (el: HTMLElement | null) => {
      if (!el || getComputedStyle(nav).position === 'absolute') { nav.style.setProperty('--ind-o', '0'); return }
      nav.style.setProperty('--ind-x', `${el.offsetLeft}px`)
      nav.style.setProperty('--ind-w', `${el.offsetWidth}px`)
      nav.style.setProperty('--ind-o', '1')
    }
    const target = (e: Event) => (e.target as Element).closest<HTMLElement>('a:not(.mobile-contact)')
    const active = () => nav.querySelector<HTMLElement>('a.active')
    const over = (e: Event) => place(target(e))
    const out = () => place(active())
    nav.addEventListener('pointerover', over)
    nav.addEventListener('focusin', over)
    nav.addEventListener('pointerleave', out)
    nav.addEventListener('focusout', out)
    const t = setTimeout(out, 60)
    addEventListener('resize', out)
    return () => { clearTimeout(t); removeEventListener('resize', out); nav.removeEventListener('pointerover', over); nav.removeEventListener('focusin', over); nav.removeEventListener('pointerleave', out); nav.removeEventListener('focusout', out) }
  }, [pathname])

  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
    <div className="nav-wrap container">
      <Brand />
      <nav ref={navRef} id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <span className="nav-indicator" aria-hidden="true" />
        {links.map(([label, path], i) => <NavLink key={path} to={path} onClick={closeMenu} style={{ '--i': i } as React.CSSProperties} className={({ isActive }) => isActive ? 'active' : ''}><span>{label}</span></NavLink>)}
        <Link className="mobile-contact" to="/contact" onClick={closeMenu} style={{ '--i': links.length } as React.CSSProperties}>Let's talk <ArrowUpRight size={16}/></Link>
      </nav>
      <Link className="nav-cta" to="/contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={16}/></Link>
      {user
        ? <>
            {user.role === 'admin' && <NavLink className="nav-login" to="/admin" onClick={closeMenu}><Inbox size={15}/> Enquiries</NavLink>}
            <button type="button" className="nav-login" title={`Signed in as ${user.username}`} onClick={() => { closeMenu(); void logout() }}><LogOut size={15}/> Sign out</button>
          </>
        : <NavLink className="nav-login" to="/login" onClick={closeMenu}><LogIn size={15}/> Sign in</NavLink>}
      <button className={`menu-toggle ${open ? 'is-open' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}
