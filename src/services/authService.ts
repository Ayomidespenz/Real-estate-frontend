// Authentication API service
// TODO: Replace with your actual backend API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

interface LoginCredentials {
  email: string
  password: string
}

interface RegisterData {
  fullName: string
  email: string
  phone: string
  password: string
  role: 'tenant' | 'landlord' | 'agent'
}

interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    role: 'tenant' | 'landlord' | 'agent' | 'admin'
  }
  token: string
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Login failed')
    }

    return response.json()
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Registration failed')
    }

    return response.json()
  },

  async logout(): Promise<void> {
    const token = localStorage.getItem('token')
    
    if (token) {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
    }

    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  async getCurrentUser(): Promise<AuthResponse['user'] | null> {
    const token = localStorage.getItem('token')
    
    if (!token) {
      return null
    }

    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to get user')
      }

      return response.json()
    } catch (error) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      return null
    }
  },
}
