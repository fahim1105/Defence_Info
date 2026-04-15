import { createContext, useContext, useState } from 'react'
import { loginAdmin } from '../api/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => !!localStorage.getItem('admin_token')
  )

  const login = async (username, password) => {
    const res = await loginAdmin(username, password)
    if (res.token) {
      localStorage.setItem('admin_token', res.token)
      setIsAuthenticated(true)
      return { ok: true }
    }
    return { ok: false, message: res.message || 'Login failed' }
  }

  const logout = () => {
    localStorage.removeItem('admin_token')
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
