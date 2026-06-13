'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { User, Order } from '@/types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  getOrders: () => Order[]
  addOrder: (order: Order) => void
}

const AUTH_KEY = 'mingwang_user'
const USERS_KEY = 'mingwang_users'
const ORDERS_KEY = 'mingwang_orders'

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY)
      if (saved) setUser(JSON.parse(saved))
    } catch {}
    setIsLoading(false)
  }, [])

  const persistUser = (u: User | null) => {
    setUser(u)
    if (u) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(u))
      // Update users registry
      const users = getUsers()
      const idx = users.findIndex((x) => x.id === u.id)
      if (idx >= 0) users[idx] = { ...users[idx], ...u }
      else users.push({ ...u, password: '' })
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    } else {
      localStorage.removeItem(AUTH_KEY)
    }
  }

  const getUsers = (): (User & { password: string })[] => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    } catch {
      return []
    }
  }

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 400))
    const users = getUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) return { success: false, error: '電子郵件或密碼錯誤' }
    const { password: _p, ...u } = found
    persistUser(u)
    return { success: true }
  }, [])

  const register = useCallback(async (name: string, email: string, password: string, phone?: string) => {
    await new Promise((r) => setTimeout(r, 400))
    const users = getUsers()
    if (users.find((u) => u.email === email)) return { success: false, error: '此電子郵件已被使用' }
    const newUser: User & { password: string } = {
      id: `u_${Date.now()}`,
      name,
      email,
      phone,
      address: '',
      wishlist: [],
      createdAt: new Date().toISOString(),
      password,
    }
    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    const { password: _p, ...u } = newUser
    persistUser(u)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    persistUser(null)
  }, [])

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, ...data }
      persistUser(updated)
      return updated
    })
  }, [])

  const addToWishlist = useCallback((productId: string) => {
    setUser((prev) => {
      if (!prev) return prev
      if (prev.wishlist.includes(productId)) return prev
      const updated = { ...prev, wishlist: [...prev.wishlist, productId] }
      persistUser(updated)
      return updated
    })
  }, [])

  const removeFromWishlist = useCallback((productId: string) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, wishlist: prev.wishlist.filter((id) => id !== productId) }
      persistUser(updated)
      return updated
    })
  }, [])

  const isInWishlist = useCallback(
    (productId: string) => user?.wishlist.includes(productId) ?? false,
    [user]
  )

  const getOrders = useCallback((): Order[] => {
    if (!user) return []
    try {
      const all: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]')
      return all.filter((o) => o.userId === user.id).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    } catch {
      return []
    }
  }, [user])

  const addOrder = useCallback((order: Order) => {
    try {
      const all: Order[] = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]')
      all.push(order)
      localStorage.setItem(ORDERS_KEY, JSON.stringify(all))
    } catch {}
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        getOrders,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
