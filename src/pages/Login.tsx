import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowUpRight, User, Lock, Mail, UserPlus } from 'lucide-react'
import SEO from '../components/SEO'

type Mode = 'login' | 'register'

export default function Login({ mode = 'login' }: { mode?: Mode }) {
  const [show, setShow] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const isRegister = mode === 'register'

  // Front-end only: nothing is sent or stored. Connect your auth provider here.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (isRegister && data.get('password') !== data.get('confirm')) {
      setNotice(''); setError('Passwords do not match.'); return
    }
    setError('')
    setNotice(isRegister
      ? 'Your details look valid, but registration is not connected yet. Nothing was sent or saved.'
      : 'Your details look valid, but sign-in is not connected yet. Nothing was sent or saved.')
  }

  return <section className="login-page">
    <SEO title={isRegister ? 'Register' : 'Login'} description={isRegister ? 'Create your Knovia Tech account.' : 'Log in to your Knovia Tech account.'} path={isRegister ? '/register' : '/login'} />
    <div className="login-stage" aria-hidden="true"><i/><i/><i/><b>K.</b></div>
    <form key={mode} className="login-card" onSubmit={submit} onChange={() => { setNotice(''); setError('') }}>
      <img className="login-logo" src="/logo-192.png" alt="Knovia Tech" width={72} height={72} />
      <h1>{isRegister ? 'Create account' : 'Login'}</h1>

      <label>Username
        <span className="field"><User size={17}/><input type="text" name="username" autoComplete="username" minLength={3} maxLength={40} required /></span>
      </label>
      {isRegister && <label>Email
        <span className="field"><Mail size={17}/><input type="email" name="email" autoComplete="email" maxLength={254} required /></span>
      </label>}
      <label>Password
        <span className="field">
          <Lock size={17}/>
          <input type={show ? 'text' : 'password'} name="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={8} required />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17}/> : <Eye size={17}/>}</button>
        </span>
      </label>
      {isRegister && <label>Confirm password
        <span className="field"><Lock size={17}/><input type={show ? 'text' : 'password'} name="confirm" autoComplete="new-password" minLength={8} required /></span>
      </label>}

      <button className="button button-primary" type="submit">{isRegister ? <>Register <UserPlus size={17}/></> : <>Login <ArrowUpRight size={17}/></>}</button>
      {error && <p className="login-error" role="alert">{error}</p>}
      <p className="login-notice" role="status">{notice}</p>

      <p className="login-switch">
        {isRegister
          ? <>Already have an account? <Link to="/login">Login</Link></>
          : <>Don’t have an account? <Link to="/register">Register</Link></>}
      </p>
    </form>
  </section>
}
