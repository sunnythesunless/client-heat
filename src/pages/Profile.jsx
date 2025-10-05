import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getUserSMSStatus, subscribeUserToSMS, unsubscribeUserFromSMS } from '../services/sms'
import { Bell, Phone, CheckCircle, XCircle, Settings, User, MapPin, MessageSquare } from 'lucide-react'

export default function Profile() {
  const { user, updateProfile, logout } = useAuth()
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [city, setCity] = useState(user?.city || '')
  const [subscribedToSms, setSubscribedToSms] = useState(user?.subscribedToSms ?? true)
  const [smsStatus, setSmsStatus] = useState({ subscribed: false, phone: null })
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  // Load SMS status on component mount
  useEffect(() => {
    const userId = user?.id || 'demo-user'
    const status = getUserSMSStatus(userId)
    setSmsStatus(status)
    setSubscribedToSms(status.subscribed)
    if (status.phone) {
      setPhone(status.phone)
    }
  }, [user?.id])

  const onSave = async (e) => {
    e.preventDefault()
    setIsSaving(true)
    setSaveMessage('')

    try {
      // Update profile
      updateProfile({ fullName, phone, city, subscribedToSms })
      
      // Update SMS subscription
      const userId = user?.id || 'demo-user'
      if (subscribedToSms && phone) {
        const result = subscribeUserToSMS(userId, phone)
        if (result.success) {
          setSmsStatus({ subscribed: true, phone })
        }
      } else if (!subscribedToSms) {
        const result = unsubscribeUserFromSMS(userId)
        if (result.success) {
          setSmsStatus({ subscribed: false, phone: null })
        }
      }

      setSaveMessage('Profile updated successfully!')
      setTimeout(() => setSaveMessage(''), 3000)
    } catch (error) {
      setSaveMessage('Error updating profile. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  if (!user) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile Settings</h1>
        <p className="text-gray-600">Manage your account and notification preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Basic Profile Information */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Basic Information</h2>
          </div>

          <form onSubmit={onSave} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91-9876543210"
                type="tel"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                This number will be used for emergency SMS alerts
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                value={city} 
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city"
                required
              />
            </div>

            <div className="flex gap-3">
              <button 
                className={`flex-1 py-3 px-6 rounded-lg font-semibold text-white transition-all ${
                  isSaving 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
                }`}
                type="submit"
                disabled={isSaving}
              >
                {isSaving ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Save Changes
                  </div>
                )}
              </button>
              <button 
                className="px-6 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" 
                type="button" 
                onClick={logout}
              >
                Logout
              </button>
            </div>

            {saveMessage && (
              <div className={`p-4 rounded-lg ${
                saveMessage.includes('successfully') 
                  ? 'bg-green-50 border border-green-200 text-green-700' 
                  : 'bg-red-50 border border-red-200 text-red-700'
              }`}>
                <div className="flex items-center gap-2">
                  {saveMessage.includes('successfully') ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  {saveMessage}
                </div>
              </div>
            )}
          </form>
        </div>

        {/* SMS Notification Settings */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-green-500" />
              <h2 className="text-xl font-semibold text-gray-800">SMS Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    smsStatus.subscribed ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    <MessageSquare className={`w-5 h-5 ${smsStatus.subscribed ? 'text-green-600' : 'text-gray-400'}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Emergency Alerts</h3>
                    <p className="text-sm text-gray-600">
                      {smsStatus.subscribed 
                        ? `Active on ${smsStatus.phone}` 
                        : 'Not subscribed to SMS alerts'
                      }
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={subscribedToSms}
                    onChange={(e) => setSubscribedToSms(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">What you'll receive:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Heatwave warnings and temperature alerts</li>
                  <li>• Nearest shelter availability updates</li>
                  <li>• Emergency safety tips and guidelines</li>
                  <li>• Real-time weather condition updates</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Important:</h4>
                <p className="text-sm text-yellow-700">
                  SMS alerts are sent only for your registered city and nearby areas. 
                  Make sure your phone number and city are up to date.
                </p>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-gray-500" />
              <h2 className="text-xl font-semibold text-gray-800">Account Info</h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">User ID</span>
                <span className="text-sm font-mono text-gray-800">{user.id.slice(0, 8)}...</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Account Type</span>
                <span className="text-sm font-semibold text-gray-800 capitalize">{user.role}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Member Since</span>
                <span className="text-sm text-gray-800">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Last Login</span>
                <span className="text-sm text-gray-800">
                  {new Date(user.lastLoginAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


