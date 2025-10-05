import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Results from './pages/Results'
import Problem from './pages/Problem'
import Flow from './pages/Flow'
import TechStack from './pages/TechStack'
import Approach from './pages/Approach'
import Challenges from './pages/Challenges'
import References from './pages/References'
import FutureScope from './pages/FutureScope'
import { AuthProvider } from './context/AuthContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { AccessibilityProvider } from './context/AccessibilityContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import AppLayout from './components/AppLayout'
import './i18n'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import Alerts from './pages/Alerts'
import Shelters from './pages/Shelters'
import Tips from './pages/Tips'
import Contacts from './pages/Contacts'
import Heatmap from './pages/Heatmap'
import PrecautionAwareness from './pages/PrecautionAwareness'
import CommunityReporting from './pages/CommunityReporting'
import ProtectedRoute from './routes/ProtectedRoute'
import PublicRoute from './routes/PublicRoute'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <AccessibilityProvider>
              <AppLayout>
                <Routes>
                  {/* Root route - Home page (main landing page) */}
                  <Route path="/" element={<Home />} />
                  
                  {/* Public routes (login/signup) */}
                  <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                  <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
                  
                  {/* Main dashboard - landing page for authenticated users */}
                  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                  
                  {/* Core application pages */}
                  <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                  <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
                  <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
                  <Route path="/shelters" element={<ProtectedRoute><Shelters /></ProtectedRoute>} />
                  <Route path="/tips" element={<ProtectedRoute><Tips /></ProtectedRoute>} />
                  <Route path="/contacts" element={<ProtectedRoute><Contacts /></ProtectedRoute>} />
                  <Route path="/heatmap" element={<ProtectedRoute><Heatmap /></ProtectedRoute>} />
                  <Route path="/precaution" element={<ProtectedRoute><PrecautionAwareness /></ProtectedRoute>} />
                  <Route path="/reporting" element={<ProtectedRoute><CommunityReporting /></ProtectedRoute>} />
                  
                  {/* User management */}
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
                  
                  {/* Information pages */}
                  <Route path="/problem" element={<ProtectedRoute><Problem /></ProtectedRoute>} />
                  <Route path="/flow" element={<ProtectedRoute><Flow /></ProtectedRoute>} />
                  <Route path="/tech" element={<ProtectedRoute><TechStack /></ProtectedRoute>} />
                  <Route path="/approach" element={<ProtectedRoute><Approach /></ProtectedRoute>} />
                  <Route path="/challenges" element={<ProtectedRoute><Challenges /></ProtectedRoute>} />
                  <Route path="/references" element={<ProtectedRoute><References /></ProtectedRoute>} />
                  <Route path="/future-scope" element={<ProtectedRoute><FutureScope /></ProtectedRoute>} />
                  
                  {/* Fallback route */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </AppLayout>
            </AccessibilityProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
