import { ArrowUpRight, Mail, Instagram, Linkedin, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-top">
      <div><Brand/><p className="footer-intro">Building Digital Solutions for Tomorrow.<br/>Innovate. Develop. Transform.</p></div>
      <div className="footer-col"><span className="eyebrow">EXPLORE</span><Link to="/about">About us</Link><Link to="/products">Products</Link><Link to="/projects">Projects</Link><Link to="/services">Services</Link></div>
      <div className="footer-col"><span className="eyebrow">CONNECT</span><Link to="/careers">Careers</Link><Link to="/contact">Contact</Link><a href="mailto:knoviatech@gmail.com">Email us <ArrowUpRight size={14}/></a></div>
      <div className="footer-contact"><span className="eyebrow">START A CONVERSATION</span><a className="footer-email" href="mailto:knoviatech@gmail.com"><Mail size={17}/> knoviatech@gmail.com</a><div className="socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a></div><small>Social profiles are placeholders. Update these links before launch.</small></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Knovia Tech. All rights reserved.</span><span>INNOVATION&nbsp; · &nbsp;TECHNOLOGY&nbsp; · &nbsp;GROWTH</span></div>
  </footer>
}
