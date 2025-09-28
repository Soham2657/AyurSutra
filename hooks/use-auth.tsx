"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { type User, type AuthState, authService } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<User>
  register: (name: string, email: string, password: string, role: "patient" | "practitioner") => Promise<User>
  updateProfile: (updates: Partial<User>) => Promise<User>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load auth state from localStorage on mount
    const savedAuthState = authService.getAuthState()
    setAuthState(savedAuthState)
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<User> => {
    setLoading(true)
    try {
      const user = await authService.login(email, password)
      setAuthState({ user, isAuthenticated: true })
      return user
    } finally {
      setLoading(false)
    }
  }

  const register = async (
    name: string,
    email: string,
    password: string,
    role: "patient" | "practitioner",
  ): Promise<User> => {
    setLoading(true)
    try {
      const user = await authService.register(name, email, password, role)
      setAuthState({ user, isAuthenticated: true })
      return user
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<User>): Promise<User> => {
    setLoading(true)
    try {
      const updatedUser = await authService.updateUserProfile(updates)
      setAuthState({ user: updatedUser, isAuthenticated: true })
      return updatedUser
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    authService.logout()
    setAuthState({ user: null, isAuthenticated: false })
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        updateProfile,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
