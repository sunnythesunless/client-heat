import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { authAPI } from '../services/api'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [role, setRole] = useState('user')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    if (!fullName.trim()) return setError('Full name is required'), false
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError('Please enter a valid email address'), false
    if (!phone.trim() || phone.length < 10)
      return setError('Please enter a valid 10-digit phone number'), false
    if (!city.trim())
      return setError('City/Location is required for location-based alerts'), false
    if (!password || password.length < 6)
      return setError('Password must be at least 6 characters'), false
    return true
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!validateForm()) return
    setIsLoading(true)

    try {
      const userData = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        role,
        password
      }

      const response = await authAPI.signup(userData)
      if (response.success) {
        signup(response.user)
        navigate('/')
      } else {
        setError('Signup failed. Please try again.')
      }
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Create Account</h1>
      <p className="mb-3"></p>

      <form onSubmit={onSubmit} className="card-soft p-6 space-y-4" noValidate>
        <div>
          <label className="block text-sm mb-1 font-medium">Full Name *</label>
          <input
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">Email *</label>
          <input
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            type="email"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">Phone Number *</label>
          <input
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit phone number for SMS alerts"
            type="tel"
            maxLength="10"
            required
          />
          <p className="text-xs text-slate-500 mt-1">Required for emergency SMS alerts</p>
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">City / Location *</label>
          <input
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city"
            required
          />
          <p className="text-xs text-slate-500 mt-1">For location-based shelter recommendations</p>
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">Password *</label>
          <input
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            type="password"
            minLength={6}
            required
          />
          <p className="text-xs text-slate-500 mt-1">Use at least 6 characters</p>
        </div>

        <div>
          <label className="block text-sm mb-1 font-medium">Role *</label>
          <select
            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="user">User (General Public / Workers)</option>
            <option value="admin">Admin (Authorities / NGOs)</option>
          </select>
          <p className="text-xs text-slate-500 mt-1">Admins can manage shelters and send alerts</p>
        </div>

        {error && (
          <div className="text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-2 rounded">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isLoading}
        >
          {isLoading ? 'Signing Up...' : 'Sign Up'}
        </button>

        <p className="text-sm text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-700 hover:text-brand-800">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
