import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AuthPage({ mode }) {
  const registerMode = mode === 'register'
  const { user, login, register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/app" replace />

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (registerMode) await register(form.name, form.email, form.password)
      else await login(form.email, form.password)
      navigate('/app')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to continue.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-glow" />
      <Link className="brand auth-brand" to="/"><span className="brand-mark">A</span><span>ALL IN</span></Link>
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-icon">{registerMode ? <UserRound /> : <LockKeyhole />}</div>
        <h1>{registerMode ? 'Enter the ecosystem' : 'Welcome back'}</h1>
        <p>{registerMode ? 'Create your unified ALL IN account.' : 'Sign in to your workspace.'}</p>
        {registerMode && (
          <label>Full name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" autoComplete="name" required /></label>
        )}
        <label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" autoComplete="email" required /></label>
        <label>Password
          <div className="password-field">
            <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Minimum 10 characters" autoComplete={registerMode ? 'new-password' : 'current-password'} required />
            <button type="button" onClick={() => setShowPassword(v => !v)} aria-label="Toggle password visibility">{showPassword ? <EyeOff /> : <Eye />}</button>
          </div>
        </label>
        {error && <div className="form-error">{error}</div>}
        <button className="button auth-submit" disabled={busy}>{busy ? 'Please wait...' : registerMode ? 'Create account' : 'Sign in'}</button>
        <p className="auth-switch">{registerMode ? 'Already have an account?' : 'New to ALL IN?'} <Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create account'}</Link></p>
      </form>
    </main>
  )
}
