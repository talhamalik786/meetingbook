import { createContext, useContext, useState } from 'react'

// Step A: Create the context
const AuthContext = createContext()

// Step B: Create the Provider — wraps the whole app
export const AuthProvider = ({ children }) => {
  
  // On first load, check if token already exists in localStorage
  const [token, setToken]   = useState(localStorage.getItem('token') || null)
  const [user,  setUser]    = useState(
    JSON.parse(localStorage.getItem('user')) || null
  )

  // Called after successful login
  const login = (userData, jwtToken) => {
    setUser(userData)
    setToken(jwtToken)
    localStorage.setItem('token', jwtToken)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // Called when user clicks logout
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Step C: Custom hook — any component calls useAuth() to get user/token/login/logout
export const useAuth = () => useContext(AuthContext)