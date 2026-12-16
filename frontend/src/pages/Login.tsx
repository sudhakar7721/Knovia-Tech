import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowUpRight, User, Lock, Mail, UserPlus } from 'lucide-react'
import SEO from '../components/SEO'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/api'

type Mode = 'login' | 'register'

export default function Login({ mode = 'login' }: { mode?: Mode }) {
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const isRegister = mode === 'register'
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const username = String(data.get('username') ?? '').trim()
    const password = String(data.get('password') ?? '')
    const confirm = String(data.get('confirm') ?? '')
    setError(''); setFieldErrors({})
    if (isRegister && password !== confirm) { setFieldErrors({ confirm: 'Passwords do not match.' }); return }
    setBusy(true)
    try {
      const user = isRegister
        ? await register({ username, email: String(data.get('email') ?? '').trim(), password, confirm })
        : await login(username, password)
      navigate(user.role === 'admin' ? '/admin' : '/', { replace: true })
    } catch (err) {
      if (err instanceof ApiError) { setError(err.message); setFieldErrors(err.fields) }
      else setError('Something went wrong. Please try again.')
    } finally { setBusy(false) }
  }

  return <section className="login-page">
    <SEO title={isRegister ? 'Register' : 'Login'} description={isRegister ? 'Create your Knovia Tech account.' : 'Log in to your Knovia Tech account.'} path={isRegister ? '/register' : '/login'} />
    <div className="login-stage" aria-hidden="true"><i/><i/><i/><b>K.</b></div>
    <form key={mode} className="login-card" onSubmit={submit} onChange={() => { setError(''); setFieldErrors({}) }}>
      <img className="login-logo" src="/logo-192.png" alt="Knovia Tech" width={72} height={72} />
      <h1>{isRegister ? 'Create account' : 'Login'}</h1>

      <label>Username
        <span className="field"><User size={17}/><input type="text" name="username" autoComplete="username" minLength={3} maxLength={isRegister ? 40 : 254} pattern={isRegister ? '[A-Za-z0-9_.\\-]{3,40}' : undefined} title={isRegister ? 'Letters, numbers, dot, dash or underscore (3-40 characters)' : undefined} required /></span>
        {fieldErrors.username && <span className="field-error" role="alert">{fieldErrors.username}</span>}
      </label>
      {isRegister && <label>Email
        <span className="field"><Mail size={17}/><input type="email" name="email" autoComplete="email" maxLength={254} required /></span>
        {fieldErrors.email && <span className="field-error" role="alert">{fieldErrors.email}</span>}
      </label>}
      <label>Password
        <span className="field">
          <Lock size={17}/>
          <input type={show ? 'text' : 'password'} name="password" autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={8} maxLength={128} required />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17}/> : <Eye size={17}/>}</button>
        </span>
      </label>
      {fieldErrors.password && <span className="field-error" role="alert">{fieldErrors.password}</span>}
      {isRegister && <label>Confirm password
        <span className="field"><Lock size={17}/><input type={show ? 'text' : 'password'} name="confirm" autoComplete="new-password" minLength={8} maxLength={128} required /></span>
        {fieldErrors.confirm && <span className="field-error" role="alert">{fieldErrors.confirm}</span>}
      </label>}

      <button className="button button-primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : isRegister ? <>Register <UserPlus size={17}/></> : <>Login <ArrowUpRight size={17}/></>}</button>
      {error && <p className="login-error" role="alert">{error}</p>}

      <p className="login-switch">
        {isRegister
          ? <>Already have an account? <Link to="/login">Login</Link></>
          : <>Don’t have an account? <Link to="/register">Register</Link></>}
      </p>
    </form>
  </section>
}
