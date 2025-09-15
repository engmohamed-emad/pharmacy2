"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import type { Customer } from "./types"

interface AuthContextType {
  user: Customer | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<Customer>) => Promise<boolean>
  isLoading: boolean
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  dateOfBirth?: Date
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("pharmacy_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    try {
      // Mock authentication - in real app, this would call an API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock user data
      const mockUser: Customer = {
        id: "1",
        email,
        firstName: "John",
        lastName: "Doe",
        phone: "+1-555-0123",
        dateOfBirth: new Date("1985-06-15"),
        gender: "male",
        customerGroup: "regular",
        addresses: [
          {
            id: "1",
            customerId: "1",
            type: "billing",
            firstName: "John",
            lastName: "Doe",
            address1: "123 Main St",
            city: "New York",
            state: "NY",
            postalCode: "10001",
            country: "US",
            phone: "+1-555-0123",
            isDefault: true,
          },
        ],
        prescriptions: [],
        isActive: true,
        emailVerified: true,
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date(),
      }

      setUser(mockUser)
      localStorage.setItem("pharmacy_user", JSON.stringify(mockUser))
      return true
    } catch (error) {
      console.error("Login failed:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true)
    try {
      // Mock registration - in real app, this would call an API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newUser: Customer = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        dateOfBirth: userData.dateOfBirth,
        customerGroup: "regular",
        addresses: [],
        prescriptions: [],
        isActive: true,
        emailVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      setUser(newUser)
      localStorage.setItem("pharmacy_user", JSON.stringify(newUser))
      return true
    } catch (error) {
      console.error("Registration failed:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("pharmacy_user")
  }

  const updateProfile = async (data: Partial<Customer>): Promise<boolean> => {
    if (!user) return false

    setIsLoading(true)
    try {
      // Mock profile update - in real app, this would call an API
      await new Promise((resolve) => setTimeout(resolve, 500))

      const updatedUser = { ...user, ...data, updatedAt: new Date() }
      setUser(updatedUser)
      localStorage.setItem("pharmacy_user", JSON.stringify(updatedUser))
      return true
    } catch (error) {
      console.error("Profile update failed:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
