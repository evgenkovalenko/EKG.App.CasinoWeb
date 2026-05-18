import { useState } from 'react'
import { Mail, Lock, User } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { useAuth } from '../../contexts/AuthContext'

interface Props {
  open: boolean
  onClose: () => void
  initialTab?: 'login' | 'register'
}

export function AuthModal({ open, onClose, initialTab = 'login' }: Props) {
  const { login, register } = useAuth()
  const [tab, setTab] = useState<'login' | 'register'>(initialTab)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [loginForm, setLoginForm] = useState({ email: '', password: '' })
  const [regForm, setRegForm] = useState({ username: '', email: '', password: '', confirm: '' })

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await login(loginForm.email, loginForm.password)
    setLoading(false)
    if (res.ok) onClose()
    else setError(res.error ?? 'Login failed')
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (regForm.password !== regForm.confirm) { setError('Passwords do not match'); return }
    if (regForm.password.length < 8) { setError('Password must be at least 8 characters'); return }
    setLoading(true)
    const res = await register(regForm.username, regForm.email, regForm.password)
    setLoading(false)
    if (res.ok) onClose()
    else setError(res.error ?? 'Registration failed')
  }

  return (
    <Modal open={open} onClose={onClose} title={tab === 'login' ? 'Sign In' : 'Create Account'}>
      <div className="flex rounded-lg overflow-hidden border border-skin-border mb-6">
        {(['login', 'register'] as const).map(t => (
          <button
            key={t}
            onClick={() => { setTab(t); setError('') }}
            className={`flex-1 py-2 text-sm font-semibold transition-colors ${
              tab === t ? 'bg-skin-primary text-skin-bg' : 'text-skin-muted hover:text-skin-text'
            }`}
          >
            {t === 'login' ? 'Sign In' : 'Register'}
          </button>
        ))}
      </div>

      {tab === 'login' ? (
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="player@casino.com"
            icon={<Mail size={16} />}
            value={loginForm.email}
            onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={16} />}
            value={loginForm.password}
            onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
            required
          />
          {error && <p className="text-sm text-skin-danger text-center">{error}</p>}
          <Button type="submit" size="lg" loading={loading} className="w-full mt-2">
            Sign In
          </Button>
          <p className="text-xs text-skin-muted text-center">
            Demo: <span className="text-skin-primary">player@casino.com</span> / <span className="text-skin-primary">Player1234!</span>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <Input
            label="Username"
            placeholder="CoolPlayer99"
            icon={<User size={16} />}
            value={regForm.username}
            onChange={e => setRegForm(p => ({ ...p, username: e.target.value }))}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon={<Mail size={16} />}
            value={regForm.email}
            onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min. 8 characters"
            icon={<Lock size={16} />}
            value={regForm.password}
            onChange={e => setRegForm(p => ({ ...p, password: e.target.value }))}
            required
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={16} />}
            value={regForm.confirm}
            onChange={e => setRegForm(p => ({ ...p, confirm: e.target.value }))}
            required
          />
          {error && <p className="text-sm text-skin-danger text-center">{error}</p>}
          <Button type="submit" size="lg" loading={loading} className="w-full mt-2">
            Create Account
          </Button>
          <p className="text-xs text-skin-muted text-center">
            By registering you confirm you are 18+ and accept our Terms.
          </p>
        </form>
      )}
    </Modal>
  )
}
