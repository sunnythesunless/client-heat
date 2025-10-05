import { useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Navbar from './Navbar'
import Footer from './Footer'
import PrecautionsStrip from './PrecautionsStrip'
import AccessibilityToolbar from './AccessibilityToolbar'

export default function AppLayout({ children }) {
  const location = useLocation()
  const { user } = useAuth()
  
  // Hide navbar and footer on login/signup pages
  const isAuthPage = ['/login', '/signup'].includes(location.pathname)
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 via-red-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-black transition-colors duration-300">
      {/* Skip Link for Screen Readers */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      {/* Show Navbar on all non-auth pages */}
      {!isAuthPage && <Navbar />}
      
      <main id="main-content" className="flex-1">
        {children}
        {/* Show PrecautionsStrip only for authenticated users */}
        {!isAuthPage && user && <PrecautionsStrip />}
      </main>
      
      {/* Show Footer only for authenticated users or on protected pages */}
      {!isAuthPage && user && <Footer />}
      
      {/* Accessibility Toolbar - Always show */}
      <AccessibilityToolbar />
    </div>
  )
}