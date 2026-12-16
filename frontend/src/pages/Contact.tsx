import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react'
import SEO from '../components/SEO'
import { api, ApiError } from '../lib/api'

const EMAIL = 'knoviatech@gmail.com'

export default function Contact() {
  const [params] = useSearchParams()
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [subject,setSubject] = useState(params.get('subject') || '')
  const [message,setMessage] = useState('')
  const [website,setWebsite] = useState('') // honeypot: hidden from people, bots tend to fill it
  const [error,setError] = useState('')
  const [fieldErrors,setFieldErrors] = useState<Record<string,string>>({})
  const [offline,setOffline] = useState(false)
  const [busy,setBusy] = useState(false)
  const [sent,setSent] = useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(''); setFieldErrors({}); setOffline(false)
    if (!name.trim() || !email.trim() || !message.trim()) { setError('Please complete your name, email and message.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return }
    setBusy(true)
    try {
      await api('/contact', { body: { name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim(), website } })
      setSent(true); setName(''); setEmail(''); setSubject(''); setMessage('')
    } catch (err) {
      if (err instanceof ApiError) { setError(err.message); setFieldErrors(err.fields); setOffline(err.status === 0 || err.status >= 500) }
      else setError('Something went wrong. Please try again.')
    } finally { setBusy(false) }
  }

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject.trim() || 'Website enquiry')}&body=${encodeURIComponent(`Name: ${name.trim()}\r\nReply email: ${email.trim()}\r\n\r\n${message.trim()}`)}`

  return <><SEO title="Contact" description="Contact Knovia Tech to discuss a project, product or collaboration." path="/contact"/><section className="page-hero compact"><div className="container"><span className="eyebrow">LET'S CONNECT</span><h1>Good ideas start<br/>with a <em>hello.</em></h1><p>Tell us what you're thinking. We'd be glad to hear about your project, question or collaboration idea.</p></div></section><section className="section-pad"><div className="container contact-grid"><div className="contact-info"><span className="eyebrow">CONTACT DETAILS</span><h2>Let's open<br/>a <em>conversation.</em></h2><p>For product enquiries, project discussions and general questions, send us a message or reach us by email.</p><a className="contact-email" href={`mailto:${EMAIL}`}><Mail size={20}/> {EMAIL} <ArrowUpRight size={17}/></a><div className="contact-note"><span className="note-dot"/><span>We aim to make every conversation clear, thoughtful and useful.</span></div></div><form className="contact-form" onSubmit={submit} noValidate><div className="form-heading"><span className="eyebrow">SEND AN ENQUIRY</span><span>ALL FIELDS MARKED * ARE REQUIRED</span></div><label>Your name *<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" autoComplete="name" required maxLength={100}/>{fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}</label><label>Email address *<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required maxLength={254}/>{fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}</label><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="What is this about?" maxLength={150}/></label><label>Your message *<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us a little about your idea..." rows={5} required maxLength={3000}/>{fieldErrors.message && <span className="field-error">{fieldErrors.message}</span>}</label><label className="hp-field" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label>{error && <p className="form-error" role="alert">{error}{offline && <> You can also <a href={mailto}>email us directly</a>.</>}</p>}{sent && <p className="form-success" role="status"><CheckCircle2 size={17}/> Thank you — your enquiry has been received. We'll reply to the email address you gave.</p>}<button className="button button-primary submit-button" type="submit" disabled={busy}>{busy ? 'Sending…' : <>Send enquiry <Send size={16}/></>}</button><small>Your name, email and message are stored securely so we can reply. We don't share them.</small></form></div></section></>
}
