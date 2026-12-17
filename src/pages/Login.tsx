import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowUpRight } from 'lucide-react'
import SEO from '../components/SEO'

export default function Login() {
  const [show, setShow] = useState(false)
  const [notice, setNotice] = useState('')
  // Front-end only: nothing is sent or stored. Connect your auth provider here.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setNotice('Your details look valid, but sign-in is not connected yet. Nothing was sent or saved.')
  }
  return <section className="login-page">
    <SEO title="Sign in" description="Sign in to your Knovia Tech account." />
    <div className="login-stage" aria-hidden="true"><i/><i/><i/><b>K.</b></div>
    <form className="login-card" onSubmit={submit} onChange={() => setNotice('')}>
      <h1>Welcome back</h1>
      <p>Sign in to your Knovia Tech account.</p>
      <label>Email<input type="email" name="email" autoComplete="email" required /></label>
      <label>Password
        <span className="password-field">
          <input type={show ? 'text' : 'password'} name="password" autoComplete="current-password" minLength={8} required />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17}/> : <Eye size={17}/>}</button>
        </span>
      </label>
      <button className="button button-primary" type="submit">Sign in <ArrowUpRight size={17}/></button>
      <p className="login-notice" role="status">{notice}</p>
      <Link className="text-link" to="/contact">Need an account? Contact us</Link>
    </form>
  </section>
}
