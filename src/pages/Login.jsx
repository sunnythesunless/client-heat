import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { authAPI } from '../services/api'
import { motion } from 'framer-motion'
import { Shield, Thermometer, MapPin, Eye, EyeOff, Mail, Phone } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [loginType, setLoginType] = useState('phone') // 'phone' or 'email'
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    
    const identifier = loginType === 'phone' ? phone : email
    
    if (!identifier || (loginType === 'phone' && phone.length < 8) || (loginType === 'email' && !email.includes('@'))) {
      setError(`Enter a valid ${loginType === 'phone' ? 'phone number' : 'email address'}`)
      setIsLoading(false)
      return
    }

    try {
      const response = await authAPI.login(identifier)
      if (response.success) {
        await login(response.user)
        navigate('/')
      } else {
        setError('Login failed. Please try again.')
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    const identifier = loginType === 'phone' ? phone : email
    if (!identifier) {
      setError(`Please enter your ${loginType === 'phone' ? 'phone number' : 'email address'} first`)
      return
    }
    
    try {
      setIsLoading(true)
      const response = await authAPI.forgotPassword(identifier)
      if (response.success) {
        alert(response.message)
      }
    } catch (err) {
      setError(err.message || 'Password reset failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {/* Logo and Title */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-2xl shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            The Sentinels
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Heatwave Prediction & Shelter Protection
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-white/20"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Sign In</h2>
          
          {/* Login Type Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => setLoginType('phone')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'phone' 
                  ? 'bg-white text-orange-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Phone className="w-4 h-4" />
              Phone
            </button>
            <button
              type="button"
              onClick={() => setLoginType('email')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'email' 
                  ? 'bg-white text-orange-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Mail className="w-4 h-4" />
              Email
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Input Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginType === 'phone' ? 'Phone Number' : 'Gmail Address'}
              </label>
              <div className="relative">
                <input
                  type={loginType === 'phone' ? 'tel' : 'email'}
                  className="w-full px-4 py-3 pl-12 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  value={loginType === 'phone' ? phone : email}
                  onChange={(e) => loginType === 'phone' ? setPhone(e.target.value) : setEmail(e.target.value)}
                  placeholder={loginType === 'phone' ? 'Enter phone number' : 'Enter your Gmail'}
                  required
                  inputMode={loginType === 'phone' ? 'tel' : 'email'}
                  pattern={loginType === 'email' ? '^[A-Za-z0-9._%+-]+@gmail\\.com$' : undefined}
                  title={loginType === 'email' ? 'Please enter a valid Gmail address (e.g., name@gmail.com)' : undefined}
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  {loginType === 'phone' ? (
                    <Phone className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Mail className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full px-4 py-3 pl-12 pr-12 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  minLength={6}
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <Shield className="w-5 h-5 text-gray-400" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input 
                  type="checkbox" 
                  checked={remember} 
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                Remember me
              </label>
              <button 
                type="button" 
                className="text-sm text-orange-600 hover:text-orange-700 font-medium transition-colors"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Login Button */}
            <motion.button 
              type="submit" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logging in...
                </div>
              ) : (
                'Login'
              )}
            </motion.button>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-orange-600 hover:text-orange-700 font-medium transition-colors">
                Sign up
              </Link>
            </p>
          </form>
        </motion.div>

        {/* Features Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 grid grid-cols-3 gap-4 text-center"
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <Thermometer className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Heatwave Prediction</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <MapPin className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Shelter Locator</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <Shield className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Real-time Alerts</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}


