import { Navigate } from 'react-router-dom'
import { currentRole } from '../auth/auth'

const HomeRedirect = () => {
  const role = currentRole()
  if (role === 'customer') return <Navigate to="/my-tickets" replace />
  if (role === 'agent') return <Navigate to="/queue" replace />
  if (role === 'admin') return <Navigate to="/dashboard" replace />
  return <Navigate to="/login" replace />
}

export default HomeRedirect
