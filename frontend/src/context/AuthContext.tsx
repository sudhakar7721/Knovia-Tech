import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api } from '../lib/api'
import type { User } from '../types'

type Auth = {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<User>
  register: (v: { username: string; email: string; password: string; confirm: string }) => Promise<User>
  logout: () => Promise<void>
}

const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Ask the server who we are (reads the HttpOnly cookie). A failure just means "signed out".
  useEffect(() => {
    api<{ user: User | null }>('/auth/me').then(r => setUser(r.user)).catch(() => setUser(null)).finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const r = await api<{ user: User }>('/auth/login', { body: { username, password } })
    setUser(r.user); return r.user
  }, [])
  const register = useCallback(async (v: { username: string; email: string; password: string; confirm: string }) => {
    const r = await api<{ user: User }>('/auth/register', { body: v })
    setUser(r.user); return r.user
  }, [])
  const logout = useCallback(async () => {
    try { await api('/auth/logout', { method: 'POST', body: {} }) } finally { setUser(null) }
  }, [])

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): Auth {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
