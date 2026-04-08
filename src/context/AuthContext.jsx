import { createContext, useContext, useState, useEffect } from 'react'
import { fetchApi } from '../api/apiClient'

const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Khôi phục session từ localStorage khi load trang
  useEffect(() => {
    const savedUser = localStorage.getItem('authUser')
    const savedToken = localStorage.getItem('token')
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const data = await fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
    // data = { token, userId, username, email, role }
    localStorage.setItem('token', data.token)
    localStorage.setItem('authUser', JSON.stringify(data))
    setUser(data)
    return data
  }

  const register = async (username, email, password, phone) => {
    const data = await fetchApi('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password, phone }),
    })
    return data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('authUser')
    localStorage.removeItem('currentUser') // backward compat
    setUser(null)
  }

  const isAdmin = () => user?.role === 'ADMIN'
  const isLoggedIn = () => !!user

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin, isLoggedIn, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
