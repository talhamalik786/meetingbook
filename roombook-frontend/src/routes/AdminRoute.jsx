import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Only admin role can pass — everyone else goes to /rooms
const AdminRoute = ({ children }) => {
  const { user } = useAuth()
  return user?.role === 'admin' ? children : <Navigate to="/rooms" />
}

export default AdminRoute