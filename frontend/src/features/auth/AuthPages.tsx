import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ContextFeedback } from '../../components/ui/AsyncFeedback'
import { safeDestination, useSession } from './SessionContext'

interface AuthFields { name: string; email: string; password: string }
const initialFields: AuthFields = { name: '', email: '', password: '' }

export const SignInPage = () => <AuthPage mode="sign-in" />
export const RegistrationPage = () => <AuthPage mode="register" />

const AuthPage = ({ mode }: { mode: 'sign-in' | 'register' }) => {
  const { signIn, register } = useSession(); const navigate = useNavigate(); const location = useLocation()
  const [fields, setFields] = useState(initialFields); const [error, setError] = useState(''); const [loading, setLoading] = useState(false)
  const isRegistration = mode === 'register'
  const submit = async () => { setError(''); if (!fields.email.includes('@') || fields.password.length < 8 || (isRegistration && !fields.name.trim())) { setError(isRegistration ? 'Enter your name, a valid email address, and a password of at least eight characters.' : 'Enter a valid email address and a password of at least eight characters.'); return }; setLoading(true); try { if (isRegistration) await register(fields.name, fields.email, fields.password); else await signIn(fields.email, fields.password); navigate(safeDestination((location.state as { intended?: unknown } | null)?.intended)) } catch { setError('We could not sign you in. Check your details and try again.') } finally { setLoading(false) } }
  const id = isRegistration ? 'registration' : 'sign-in'
  return <section className="page" aria-labelledby={`${id}-heading`}><p className="eyebrow">Guest access</p><h1 id={`${id}-heading`}>{isRegistration ? 'Create your account' : 'Sign in to manage your stay'}</h1><form className="card" onSubmit={(event) => { event.preventDefault(); void submit() }} noValidate data-testid={`${id}-form`}>{isRegistration ? <div className="field"><label htmlFor="registration-name">Name</label><input id="registration-name" value={fields.name} onChange={(event) => setFields({ ...fields, name: event.target.value })} autoComplete="name" data-testid="registration-name-input" /></div> : null}<div className="field"><label htmlFor={`${id}-email`}>Email address</label><input id={`${id}-email`} type="email" value={fields.email} onChange={(event) => setFields({ ...fields, email: event.target.value })} autoComplete="email" data-testid={`${id}-email-input`} /></div><div className="field"><label htmlFor={`${id}-password`}>Password</label><input id={`${id}-password`} type="password" value={fields.password} onChange={(event) => setFields({ ...fields, password: event.target.value })} autoComplete={isRegistration ? 'new-password' : 'current-password'} data-testid={`${id}-password-input`} /></div>{error ? <ContextFeedback tone="error" title="Check your details">{error}</ContextFeedback> : null}<button type="submit" disabled={loading} data-testid={`${id}-submit-button`}>{loading ? 'Please wait…' : isRegistration ? 'Create account' : 'Sign in'}</button></form><p>{isRegistration ? <>Already have an account? <Link to="/sign-in" data-testid="registration-sign-in-link">Sign in</Link>.</> : <>New to Harbor House? <Link to="/register" data-testid="sign-in-register-link">Create an account</Link>.</>}</p></section>
}
