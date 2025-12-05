import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  email: string
  name: string
  role: 'tenant' | 'landlord' | 'agent' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

interface RegisterData {
  fullName: string
  email: string
  phone: string
  password: string
  role: 'tenant' | 'landlord' | 'agent'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    // TODO: Replace with actual API call
    try {
      // Simulate API call
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) {
        throw new Error('Login failed')
      }

      const userData = await response.json()
      
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', userData.token)
    } catch (error) {
      // For now, simulate successful login
      console.log('Login attempt:', { email, password })
      const mockUser = {
        email,
        name: 'User',
        role: 'tenant' as const
      }
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      throw error
    }
  }

  const register = async (userData: RegisterData) => {
    // TODO: Replace with actual API call
    try {
      // Simulate API call
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      })

      if (!response.ok) {
        throw new Error('Registration failed')
      }

      const newUser = await response.json()
      
      setUser(newUser)
      localStorage.setItem('user', JSON.stringify(newUser))
      localStorage.setItem('token', newUser.token)
    } catch (error) {
      // For now, simulate successful registration
      console.log('Registration attempt:', userData)
      const mockUser = {
        email: userData.email,
        name: userData.fullName,
        role: userData.role
      }
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
