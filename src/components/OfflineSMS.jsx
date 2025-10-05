import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Phone, 
  MapPin, 
  Thermometer, 
  Shield, 
  Droplet, 
  Wind, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Wifi,
  WifiOff,
  Send,
  Copy,
  Share
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Mock weather data for different cities
const getCityWeatherData = (cityName) => {
  const weatherData = {
    'delhi': {
      name: 'New Delhi',
      temperature: 42,
      humidity: 35,
      windSpeed: 8,
      risk: 'High',
      forecast: 'Hot and dry conditions expected',
      shelters: 15,
      emergency: '108'
    },
    'mumbai': {
      name: 'Mumbai',
      temperature: 38,
      humidity: 65,
      windSpeed: 12,
      risk: 'Moderate',
      forecast: 'Humid conditions with sea breeze',
      shelters: 12,
      emergency: '108'
    },
    'bangalore': {
      name: 'Bangalore',
      temperature: 32,
      humidity: 70,
      windSpeed: 15,
      risk: 'Low',
      forecast: 'Pleasant weather conditions',
      shelters: 8,
      emergency: '108'
    },
    'chennai': {
      name: 'Chennai',
      temperature: 40,
      humidity: 80,
      windSpeed: 10,
      risk: 'High',
      forecast: 'Hot and humid conditions',
      shelters: 10,
      emergency: '108'
    },
    'kolkata': {
      name: 'Kolkata',
      temperature: 36,
      humidity: 75,
      windSpeed: 9,
      risk: 'Moderate',
      forecast: 'Warm and humid weather',
      shelters: 9,
      emergency: '108'
    },
    'hyderabad': {
      name: 'Hyderabad',
      temperature: 41,
      humidity: 45,
      windSpeed: 11,
      risk: 'High',
      forecast: 'Hot and dry conditions',
      shelters: 7,
      emergency: '108'
    },
    'pune': {
      name: 'Pune',
      temperature: 34,
      humidity: 60,
      windSpeed: 14,
      risk: 'Low',
      forecast: 'Moderate weather conditions',
      shelters: 5,
      emergency: '108'
    },
    'jaipur': {
      name: 'Jaipur',
      temperature: 45,
      humidity: 25,
      windSpeed: 6,
      risk: 'Extreme',
      forecast: 'Extremely hot and dry',
      shelters: 6,
      emergency: '108'
    }
  }

  return weatherData[cityName.toLowerCase()] || null
}

// SMS query parser
const parseSMSQuery = (query) => {
  const trimmedQuery = query.trim().toLowerCase()
  
  // Check if query starts with "heat"
  if (!trimmedQuery.startsWith('heat')) {
    return { valid: false, error: 'Query must start with "HEAT"' }
  }

  // Extract city name
  const parts = trimmedQuery.split(' ')
  if (parts.length < 2) {
    return { valid: false, error: 'Please specify city name after "HEAT"' }
  }

  const cityName = parts.slice(1).join(' ')
  return { valid: true, city: cityName }
}

export default function OfflineSMS() {
  const { t } = useTranslation()
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [smsQuery, setSmsQuery] = useState('')
  const [queryResult, setQueryResult] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false)

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Process SMS query
  const processSMSQuery = async (query) => {
    setIsProcessing(true)
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const parsed = parseSMSQuery(query)
    
    if (!parsed.valid) {
      setQueryResult({
        success: false,
        error: parsed.error,
        suggestions: [
          'HEAT DELHI',
          'HEAT MUMBAI',
          'HEAT BANGALORE',
          'HEAT CHENNAI'
        ]
      })
    } else {
      const weatherData = getCityWeatherData(parsed.city)
      
      if (weatherData) {
        setQueryResult({
          success: true,
          data: weatherData,
          query: query
        })
      } else {
        setQueryResult({
          success: false,
          error: `Weather data not available for ${parsed.city}`,
          suggestions: [
            'HEAT DELHI',
            'HEAT MUMBAI',
            'HEAT BANGALORE',
            'HEAT CHENNAI'
          ]
        })
      }
    }
    
    setIsProcessing(false)
  }

  // Generate SMS response
  const generateSMSResponse = (result) => {
    if (!result.success) {
      return `❌ ${result.error}\n\nTry: HEAT DELHI, HEAT MUMBAI, etc.`
    }

    const data = result.data
    return `🌡️ ${data.name} Weather Alert
Temp: ${data.temperature}°C
Humidity: ${data.humidity}%
Wind: ${data.windSpeed} km/h
Risk: ${data.risk}
Shelters: ${data.shelters}
Emergency: ${data.emergency}

${data.forecast}`
  }

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  // Share SMS
  const shareSMS = (text) => {
    if (navigator.share) {
      navigator.share({
        title: 'Heatwave Alert',
        text: text
      })
    } else {
      copyToClipboard(text)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            isOnline ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {isOnline ? <Wifi className="w-6 h-6 text-green-600" /> : <WifiOff className="w-6 h-6 text-red-600" />}
          </div>
          <h2 className="text-4xl font-bold text-gray-800">
            📱 {t('offlineSMS')}
          </h2>
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('offlineSMSDesc')}
        </p>
      </motion.div>

      {/* Connection Status */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mb-8 p-4 rounded-lg border-2 ${
          isOnline 
            ? 'bg-green-50 border-green-200' 
            : 'bg-red-50 border-red-200'
        }`}
      >
        <div className="flex items-center gap-3">
          {isOnline ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <XCircle className="w-5 h-5 text-red-600" />
          )}
          <div>
            <h3 className="font-semibold text-gray-800">
              {isOnline ? t('onlineMode') : t('offlineMode')}
            </h3>
            <p className="text-sm text-gray-600">
              {isOnline 
                ? t('onlineModeDesc')
                : t('offlineModeDesc')
              }
            </p>
          </div>
        </div>
      </motion.div>

      {/* SMS Query Interface */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 mb-8"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {t('smsQueryInterface')}
        </h3>
        
        <div className="space-y-6">
          {/* Query Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('enterSMSQuery')}
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={smsQuery}
                onChange={(e) => setSmsQuery(e.target.value)}
                placeholder="HEAT DELHI"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => processSMSQuery(smsQuery)}
                disabled={!smsQuery.trim() || isProcessing}
                className={`px-6 py-3 rounded-lg font-semibold text-white transition-all flex items-center gap-2 ${
                  !smsQuery.trim() || isProcessing
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 shadow-lg hover:shadow-xl'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    {t('processing')}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t('process')}
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              {t('howToUse')}
            </h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• {t('smsFormat')}</li>
              <li>• {t('supportedCities')}</li>
              <li>• {t('responseFormat')}</li>
              <li>• {t('emergencyInfo')}</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Query Result */}
      <AnimatePresence>
        {queryResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 mb-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                {t('queryResult')}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(generateSMSResponse(queryResult))}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  title={t('copyToClipboard')}
                >
                  <Copy className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => shareSMS(generateSMSResponse(queryResult))}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  title={t('shareSMS')}
                >
                  <Share className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {queryResult.success ? (
              <div className="space-y-6">
                {/* Weather Data */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="w-5 h-5 text-orange-600" />
                      <span className="text-sm font-medium text-gray-700">{t('temperature')}</span>
                    </div>
                    <p className="text-2xl font-bold text-orange-600">
                      {queryResult.data.temperature}°C
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplet className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700">{t('humidity')}</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                      {queryResult.data.humidity}%
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-medium text-gray-700">{t('windSpeed')}</span>
                    </div>
                    <p className="text-2xl font-bold text-green-600">
                      {queryResult.data.windSpeed} km/h
                    </p>
                  </div>
                  
                  <div className={`p-4 rounded-lg ${
                    queryResult.data.risk === 'Extreme' ? 'bg-red-50' :
                    queryResult.data.risk === 'High' ? 'bg-orange-50' :
                    queryResult.data.risk === 'Moderate' ? 'bg-yellow-50' :
                    'bg-green-50'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className={`w-5 h-5 ${
                        queryResult.data.risk === 'Extreme' ? 'text-red-600' :
                        queryResult.data.risk === 'High' ? 'text-orange-600' :
                        queryResult.data.risk === 'Moderate' ? 'text-yellow-600' :
                        'text-green-600'
                      }`} />
                      <span className="text-sm font-medium text-gray-700">{t('riskLevel')}</span>
                    </div>
                    <p className={`text-2xl font-bold ${
                      queryResult.data.risk === 'Extreme' ? 'text-red-600' :
                      queryResult.data.risk === 'High' ? 'text-orange-600' :
                      queryResult.data.risk === 'Moderate' ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {queryResult.data.risk}
                    </p>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">{t('forecast')}</h4>
                    <p className="text-gray-600">{queryResult.data.forecast}</p>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">{t('sheltersAvailable')}</h4>
                    <p className="text-gray-600">
                      {queryResult.data.shelters} {t('coolingShelters')} in {queryResult.data.name}
                    </p>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    {t('emergencyContact')}
                  </h4>
                  <p className="text-red-700">
                    {t('callEmergency')}: <span className="font-bold">{queryResult.data.emergency}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-gray-800 mb-2">{t('queryFailed')}</h4>
                <p className="text-gray-600 mb-4">{queryResult.error}</p>
                
                {queryResult.suggestions && (
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2">{t('tryThese')}</h5>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {queryResult.suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setSmsQuery(suggestion)
                            processSMSQuery(suggestion)
                          }}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SMS Response Preview */}
            <div className="mt-6 bg-gray-900 rounded-lg p-4">
              <h4 className="text-white font-semibold mb-2">{t('smsResponse')}</h4>
              <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
                {generateSMSResponse(queryResult)}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Examples */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {t('quickExamples')}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            'HEAT DELHI',
            'HEAT MUMBAI',
            'HEAT BANGALORE',
            'HEAT CHENNAI'
          ].map((example, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setSmsQuery(example)
                processSMSQuery(example)
              }}
              className="p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-gray-200 hover:shadow-lg transition-all text-center"
            >
              <MessageSquare className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="font-mono text-sm font-semibold text-gray-800">{example}</p>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
