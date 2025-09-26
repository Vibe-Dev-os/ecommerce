import type { User } from "./types"
import { getUsers, getCurrentUser, setCurrentUser } from "./storage"

export const login = (email: string, password: string): User | null => {
  const users = getUsers()
  const user = users.find((u) => u.email === email)

  // Simple password check (in real app, this would be properly hashed)
  if (user && (password === "admin123" || password === "user123")) {
    setCurrentUser(user)
    return user
  }

  return null
}

export const logout = () => {
  setCurrentUser(null)
}

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null
}

export const isAdmin = (): boolean => {
  const user = getCurrentUser()
  return user?.role === "admin"
}

export const getAuthUser = (): User | null => {
  return getCurrentUser()
}
