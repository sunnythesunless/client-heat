import { useEffect, useMemo, useState } from 'react'
import { getItem, removeItem, setItem } from '../services/storage'
import { AuthContext } from './AuthContext.js'

const AUTH_KEY = 'sentinels_auth_v1'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getItem(AUTH_KEY) || null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user) setItem(AUTH_KEY, user)
    else removeItem(AUTH_KEY)
  }, [user])

  const login = async (payload) => {
    setIsLoading(true)
    try {
      // payload: { fullName, phone, city, role }
      const normalized = {
        id: payload.id || crypto.randomUUID(),
        fullName: payload.fullName,
        phone: payload.phone,
        city: payload.city || '',
        role: payload.role || 'user',
        subscribedToSms: true,
        createdAt: payload.createdAt || new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      }
      setUser(normalized)
      return normalized
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (payload) => {
    setIsLoading(true)
    try {
      const normalized = {
        id: crypto.randomUUID(),
        fullName: payload.fullName,
        phone: payload.phone,
        city: payload.city,
        role: payload.role,
        subscribedToSms: true,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      }
      setUser(normalized)
      return normalized
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  const updateProfile = (updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates, updatedAt: new Date().toISOString() } : prev))
  }

  const isAuthenticated = !!user
  const isAdmin = user?.role === 'admin'
  const isUser = user?.role === 'user'

  const value = useMemo(() => ({ 
    user, 
    login, 
    signup, 
    logout, 
    updateProfile, 
    isLoading,
    isAuthenticated,
    isAdmin,
    isUser
  }), [user, isLoading, isAuthenticated, isAdmin, isUser])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// useAuth hook moved to separate file for better fast refresh support


