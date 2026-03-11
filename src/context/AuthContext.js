'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { USERS, hasPermission } from '@/data/store'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('avorria-user')
    if (saved) {
      try { setUser(JSON.parse(saved)) } catch {}
    }
  }, [])

  const login = (email, password) => {
    const found = USERS.find(u => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...safe } = found
      setUser(safe)
      localStorage.setItem('avorria-user', JSON.stringify(safe))
      setError('')
      return true
    }
    setError('Invalid email or password')
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('avorria-user')
  }

  const can = (perm) => hasPermission(user, perm)

  if (!mounted) return null

  return (
    <AuthContext.Provider value={{ user, login, logout, error, can }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
