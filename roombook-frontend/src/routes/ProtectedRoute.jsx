import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// If user is NOT logged in → redirect to /login
// If user IS logged in → show the page normally
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth()
  return token ? children : <Navigate to="/login" />
}

export default ProtectedRoute
