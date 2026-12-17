import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { demoUsers } from '../data/users'

const STORAGE_KEY = 'rk_demo_auth'

const AuthContext = createContext(null)

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStored)

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* storage unavailable — demo continues in memory */
    }
  }, [user])

  // Demo login: any credentials work; known demo emails load a matching profile.
  function login({ email, role }) {
    const known = demoUsers.find((u) => u.email.toLowerCase() === String(email || '').trim().toLowerCase())
    const profile = known
      ? { id: known.id, name: known.name, email: known.email, plan: known.plan, planId: known.planId, phone: known.phone }
      : {
          id: 'u-demo',
          name: email ? email.split('@')[0] : 'Demo User',
          email: email || 'demo@rkhelpingindia.com',
          plan: role === 'admin' ? 'Admin' : 'Free',
          planId: role === 'admin' ? 'admin' : 'free',
          phone: '+91 90000 00000',
        }
    const session = { ...profile, role: role || 'user', loggedInAt: new Date().toISOString() }
    setUser(session)
    return session
  }

  function register({ name, email, phone, plan }) {
    const session = {
      id: 'u-new',
      name,
      email,
      phone: phone || '',
      plan: plan || 'Free',
      planId: plan && plan !== 'Free' ? 'gold' : 'free',
      role: 'user',
      loggedInAt: new Date().toISOString(),
    }
    setUser(session)
    return session
  }

  function logout() {
    setUser(null)
  }

  function updateProfile(patch) {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev))
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      isPremiumMember: ['Gold Member', 'Gold Yearly', 'Silver Member'].includes(user?.plan),
      login,
      register,
      logout,
      updateProfile,
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

export default AuthContext
