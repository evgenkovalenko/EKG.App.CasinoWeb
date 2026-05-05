import { createContext, useContext, useState } from 'react'
import type { User } from '../types'
import { MOCK_USER } from '../data/mockData'
import { PAM_URL, DOMAIN_ID } from '../config'

interface AuthCtx {
  user: User | null
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (username: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
  updateBalance: (amount: number) => void
}

const AuthContext = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem('ekg_casino_user')
      return raw ? (JSON.parse(raw) as User) : null
    } catch {
      return null
    }
  })

  function persist(u: User | null) {
    if (u) localStorage.setItem('ekg_casino_user', JSON.stringify(u))
    else localStorage.removeItem('ekg_casino_user')
    setUser(u)
  }

  async function pamLogin(userName: string, password: string): Promise<{ ok: boolean; sessionToken?: string; error?: string }> {
    const res = await fetch(`${PAM_URL}/session/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domainId: DOMAIN_ID, userName, password }),
    })
    const data = await res.json()
    if (!data.success) return { ok: false, error: data.errorMessage ?? 'Login failed' }
    return { ok: true, sessionToken: data.sessionToken }
  }

  async function login(email: string, password: string) {
    const result = await pamLogin(email, password)
    if (!result.ok) return { ok: false, error: result.error }
    persist({ ...MOCK_USER, email, username: email, sessionToken: result.sessionToken! })
    return { ok: true }
  }

  async function register(username: string, email: string, password: string) {
    const regRes = await fetch(`${PAM_URL}/player/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domainId: DOMAIN_ID, userName: email, password, country: 'US', currency: 'USD' }),
    })
    const regData = await regRes.json()
    if (!regData.success) return { ok: false, error: regData.errorMessage ?? 'Registration failed' }

    const loginResult = await pamLogin(email, password)
    if (!loginResult.ok) return { ok: false, error: loginResult.error }

    persist({ ...MOCK_USER, username, email, balance: 0, bonusBalance: 0, sessionToken: loginResult.sessionToken! })
    return { ok: true }
  }

  function logout() { persist(null) }

  function updateBalance(amount: number) {
    if (!user) return
    const updated = { ...user, balance: Math.max(0, user.balance + amount) }
    persist(updated)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateBalance }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth outside AuthProvider')
  return ctx
}
