"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User, AuthState } from "@/lib/types"
import { getCurrentUser, initializeStorage } from "@/lib/storage"

const AuthContext = createContext<
  AuthState & {
    login: (user: User) => void
    logout: () => void
  }
>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeStorage()
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser(currentUser)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = (user: User) => {
    setUser(user)
    setIsAuthenticated(true)
  }

  const logout = () => {
    // Clear user from storage
    if (typeof window !== "undefined") {
      localStorage.removeItem("gaming-store-current-user")
      localStorage.removeItem("gaming-store-cart")
      localStorage.removeItem("gaming-store-wishlist")
    }
    
    setUser(null)
    setIsAuthenticated(false)
    
    // Trigger storage event to update other components
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("storage"))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
