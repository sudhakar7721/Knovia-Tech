import { ArrowUpRight, Mail, Instagram, Linkedin, Github } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { explore, connect } from '../data/navigation'
import Brand from './Brand'

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-top">
      <div><Brand/><p className="footer-intro">Building Digital Solutions for Tomorrow.<br/>Innovate. Develop. Transform.</p></div>
      <nav className="footer-col" aria-label="Explore"><span className="eyebrow">EXPLORE</span>{explore.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}</nav>
      <nav className="footer-col" aria-label="Connect"><span className="eyebrow">CONNECT</span>{connect.map(([label, path]) => <NavLink key={path} to={path}>{label}</NavLink>)}<NavLink to="/login">Sign in</NavLink><a href="mailto:knoviatech@gmail.com">Email us <ArrowUpRight size={14}/></a></nav>
      <div className="footer-contact"><span className="eyebrow">START A CONVERSATION</span><a className="footer-email" href="mailto:knoviatech@gmail.com"><Mail size={17}/> knoviatech@gmail.com</a><div className="socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a></div><small>Social profiles are placeholders. Update these links before launch.</small></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Knovia Tech. All rights reserved.</span><span>INNOVATION&nbsp; · &nbsp;TECHNOLOGY&nbsp; · &nbsp;GROWTH</span></div>
  </footer>
}
