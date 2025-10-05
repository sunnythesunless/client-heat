import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Clock,
  Shield,
  Users,
  MessageSquare
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Emergency contacts
const getEmergencyContacts = (t) => [
  {
    id: 'emergency',
    name: t('emergencyServices'),
    number: '108',
    description: t('emergencyServicesDesc'),
    color: 'from-red-500 to-red-600',
    icon: AlertTriangle
  },
  {
    id: 'police',
    name: t('police'),
    number: '100',
    description: t('policeDesc'),
    color: 'from-blue-500 to-blue-600',
    icon: Shield
  },
  {
    id: 'medical',
    name: t('medicalEmergency'),
    number: '102',
    description: t('medicalEmergencyDesc'),
    color: 'from-green-500 to-green-600',
    icon: Users
  }
]

export default function EmergencyHelp() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [userLocation, setUserLocation] = useState(null)
  const [locationError, setLocationError] = useState('')
  const [selectedContact, setSelectedContact] = useState(null)

  const emergencyContacts = getEmergencyContacts(t)

  // Get user's current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(t('geolocationNotSupported'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy
        })
        setLocationError('')
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError(t('locationPermissionDenied'))
            break
          case error.POSITION_UNAVAILABLE:
            setLocationError(t('locationUnavailable'))
            break
          case error.TIMEOUT:
            setLocationError(t('locationTimeout'))
            break
          default:
            setLocationError(t('locationError'))
            break
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    )
  }

  // Send emergency SMS
  const sendEmergencySMS = async (contact) => {
    setIsSending(true)
    setSelectedContact(contact)

    try {
      // Get current location if not available
      if (!userLocation) {
        getCurrentLocation()
      }

      // Simulate SMS sending
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In a real implementation, this would send an actual SMS
      const message = `🚨 EMERGENCY ALERT 🚨
Location: ${userLocation ? `${userLocation.lat}, ${userLocation.lng}` : 'Location unavailable'}
Time: ${new Date().toLocaleString()}
User: Emergency Help Request
Please send immediate assistance.`

      console.log(`SMS to ${contact.number}: ${message}`)

      setIsSent(true)
      setTimeout(() => {
        setIsSent(false)
        setIsOpen(false)
        setSelectedContact(null)
      }, 3000)

    } catch (error) {
      console.error('Error sending SMS:', error)
    } finally {
      setIsSending(false)
    }
  }

  // Get location on component mount
  useEffect(() => {
    getCurrentLocation()
  }, [])

  if (isSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="bg-green-500 text-white p-6 rounded-2xl shadow-2xl max-w-sm">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="w-8 h-8" />
            <div>
              <h3 className="text-lg font-bold">{t('emergencySent')}</h3>
              <p className="text-green-100 text-sm">
                {t('emergencySentDesc')}
              </p>
            </div>
          </div>
          <div className="bg-green-600 rounded-lg p-3">
            <p className="text-sm font-medium">
              {t('contacted')}: {selectedContact?.name}
            </p>
            <p className="text-xs text-green-100">
              {t('responseTime')}: 2-5 {t('minutes')}
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <>
      {/* Floating Emergency Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all flex items-center justify-center"
        style={{
          boxShadow: '0 10px 30px rgba(239, 68, 68, 0.4)'
        }}
      >
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-red-400 rounded-full"
        />
        <Phone className="w-8 h-8 relative z-10" />
      </motion.button>

      {/* Emergency Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {t('emergencyHelp')}
                </h2>
                <p className="text-gray-600">
                  {t('emergencyHelpDesc')}
                </p>
              </div>

              {/* Location Status */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <MapPin className={`w-5 h-5 ${userLocation ? 'text-green-600' : 'text-gray-400'}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {userLocation ? t('locationDetected') : t('locationNotDetected')}
                    </p>
                    {userLocation && (
                      <p className="text-xs text-gray-600">
                        {t('accuracy')}: ±{Math.round(userLocation.accuracy)}m
                      </p>
                    )}
                    {locationError && (
                      <p className="text-xs text-red-600">
                        {locationError}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="space-y-3 mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {t('selectEmergencyContact')}
                </h3>
                
                {emergencyContacts.map((contact) => (
                  <motion.button
                    key={contact.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => sendEmergencySMS(contact)}
                    disabled={isSending}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      isSending
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:shadow-lg border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${contact.color} rounded-xl flex items-center justify-center`}>
                        <contact.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-bold text-gray-800">{contact.name}</h4>
                        <p className="text-sm text-gray-600">{contact.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-800">{contact.number}</p>
                        <p className="text-xs text-gray-500">{t('tapToCall')}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={getCurrentLocation}
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  {t('updateLocation')}
                </button>
              </div>

              {/* Emergency Instructions */}
              <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {t('emergencyInstructions')}
                </h4>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• {t('stayCalm')}</li>
                  <li>• {t('moveToShade')}</li>
                  <li>• {t('drinkWater')}</li>
                  <li>• {t('waitForHelp')}</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
