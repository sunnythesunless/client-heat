import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function ProtectedRoute({ children, role }) {
  const { user, isLoading } = useAuth()
  
  // Show loading if auth is still being determined
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-red-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-black">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading...</p>
        </div>
      </div>
    )
  }
  
  // Redirect to login if not authenticated
  if (!user) return <Navigate to="/login" replace />
  
  // Redirect to dashboard if role doesn't match (admin trying to access user content)
  if (role && user.role !== role) return <Navigate to="/dashboard" replace />
  
  return children
}


