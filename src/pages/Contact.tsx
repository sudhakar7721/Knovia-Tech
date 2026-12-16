import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react'
import SEO from '../components/SEO'

export default function Contact() {
  const [params] = useSearchParams()
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [subject,setSubject] = useState(params.get('subject') || '')
  const [message,setMessage] = useState('')
  const [error,setError] = useState('')
  const [sent,setSent] = useState(false)
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !message.trim()) { setError('Please complete your name, email and message.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    const body = `Name: ${name.trim()}%0D%0AReply email: ${email.trim()}%0D%0A%0D%0A${encodeURIComponent(message.trim())}`
    window.location.href = `mailto:knoviatech@gmail.com?subject=${encodeURIComponent(subject.trim() || 'Website enquiry')}&body=${body}`
    setSent(true)
  }
  return <><SEO title="Contact" description="Contact Knovia Tech to discuss a project, product or collaboration." path="/contact"/><section className="page-hero compact"><div className="container"><span className="eyebrow">LET'S CONNECT</span><h1>Good ideas start<br/>with a <em>hello.</em></h1><p>Tell us what you're thinking. We'd be glad to hear about your project, question or collaboration idea.</p></div></section><section className="section-pad"><div className="container contact-grid"><div className="contact-info"><span className="eyebrow">CONTACT DETAILS</span><h2>Let's open<br/>a <em>conversation.</em></h2><p>For product enquiries, project discussions and general questions, reach us by email.</p><a className="contact-email" href="mailto:knoviatech@gmail.com"><Mail size={20}/> knoviatech@gmail.com <ArrowUpRight size={17}/></a><div className="contact-note"><span className="note-dot"/><span>We aim to make every conversation clear, thoughtful and useful.</span></div></div><form className="contact-form" onSubmit={submit} noValidate><div className="form-heading"><span className="eyebrow">SEND AN ENQUIRY</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div><label>Your name *<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" autoComplete="name" required maxLength={100}/></label><label>Email address *<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required maxLength={254}/></label><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="What is this about?" maxLength={150}/></label><label>Your message *<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us a little about your idea..." rows={5} required maxLength={3000}/></label>{error && <p className="form-error" role="alert">{error}</p>}{sent && <p className="form-success" role="status"><CheckCircle2 size={17}/> Your email app should open with the enquiry drafted. Send it there to complete delivery.</p>}<button className="button button-primary submit-button" type="submit">Prepare email <Send size={16}/></button><small>This form opens your default email application. It does not upload or store your information on this website.</small></form></div></section></>
}
