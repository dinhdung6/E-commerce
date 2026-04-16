'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

/**
 * Authentication context interface
 * Defines the shape of authentication state and functions
 */
interface AuthContextType {
  isAuthenticated: boolean
  user: { email: string } | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

/**
 * Create the authentication context
 * Used to share authentication state across the application
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined)

/**
 * AuthProvider Component
 * Wraps the application and provides authentication context to all children
 * Persists authentication state using localStorage
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<{ email: string } | null>(null)

  // Load authentication state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Failed to parse stored user:', error)
      }
    }
  }, [])

  /**
   * Login function with basic validation
   * @param email - User email address
   * @param password - User password (minimum 6 characters)
   * @returns true if login successful, false otherwise
   */
  const login = (email: string, password: string): boolean => {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return false
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
      return false
    }

    // Set user and authentication state
    const newUser = { email }
    setUser(newUser)
    setIsAuthenticated(true)

    // Persist to localStorage
    localStorage.setItem('user', JSON.stringify(newUser))

    return true
  }

  /**
   * Logout function
   * Clears user state and removes from localStorage
   */
  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * Hook to use authentication context
 * @throws Error if used outside of AuthProvider
 * @returns Authentication context value
 */
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
