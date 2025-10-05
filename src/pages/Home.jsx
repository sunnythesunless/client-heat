import { useEffect, useState } from 'react'
import { useLoadScript } from '@react-google-maps/api'
import axios from 'axios'
import { getCityAlerts, seedIfEmpty } from '../services/alerts'
import { getUserSMSStatus, subscribeUserToSMS } from '../services/sms'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Thermometer, MapPin, Shield, AlertTriangle, Users, TrendingUp, Globe, Zap, Search, Wind, Droplets, Navigation, Clock, Users2, Droplet, Fan, Bed, Wifi, Car, Sun, Moon, Home as HomeIcon, Umbrella, Heart, Eye, Coffee, Shirt, Sun as Sunscreen, Bell, MessageSquare, Phone, CheckCircle, XCircle } from 'lucide-react'
import { fetchSheltersByCity as fetchSheltersByCityLocal } from '../services/api'
import { useTranslation } from 'react-i18next'
import LanguageSelector from '../components/LanguageSelector'
import EmergencyHelp from '../components/EmergencyHelp'


const DEFAULT_CENTER = { lat: 28.6139, lng: 77.2090 } // New Delhi

function computeRiskIndex(tempC, humidity) {
  if (tempC == null || humidity == null) return 'Unknown'
  if (tempC >= 42 || (tempC >= 40 && humidity >= 40)) return 'Extreme'
  if (tempC >= 38) return 'High'
  if (tempC >= 34) return 'Moderate'
  return 'Low'
}

function useWeather(lat, lon) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (lat == null || lon == null) return
    setLoading(true)
    setError(null)
    axios
      .get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lon,
          current: ['temperature_2m', 'relative_humidity_2m', 'wind_speed_10m'].join(','),
          daily: ['temperature_2m_max', 'temperature_2m_min', 'relative_humidity_2m_mean', 'wind_speed_10m_max'].join(','),
          timezone: 'auto',
          forecast_days: 7,
        },
      })
      .then((res) => {
        const current = res.data?.current
        const daily = res.data?.daily
        const tempC = current?.temperature_2m
        const humidity = current?.relative_humidity_2m
        const windSpeed = current?.wind_speed_10m
        
        // Generate 7-day forecast
        const forecast = []
        if (daily?.time) {
          for (let i = 0; i < Math.min(7, daily.time.length); i++) {
            forecast.push({
              date: daily.time[i],
              maxTemp: daily.temperature_2m_max[i],
              minTemp: daily.temperature_2m_min[i],
              humidity: daily.relative_humidity_2m_mean[i],
              windSpeed: daily.wind_speed_10m_max[i],
              risk: computeRiskIndex(daily.temperature_2m_max[i], daily.relative_humidity_2m_mean[i])
            })
          }
        }
        
        setData({ 
          tempC, 
          humidity, 
          windSpeed,
          risk: computeRiskIndex(tempC, humidity),
          forecast: forecast
        })
      })
      .catch((e) => setError(e?.message || 'Failed'))
      .finally(() => setLoading(false))
  }, [lat, lon])

  return { data, loading, error }
}

// Mock shelter data generator
function generateNearbyShelters(cityName, userLat, userLng) {
  const baseShelters = [
    {
      id: 1,
      name: "Community Cooling Center",
      address: "123 Main Street, " + cityName,
      distance: "0.5 km",
      facilities: ["Water", "Fan", "AC", "Beds", "WiFi", "Parking"],
      capacity: { current: 45, max: 100, status: "Available" },
      coordinates: { lat: userLat + 0.001, lng: userLng + 0.001 },
      phone: "+91 98765 43210",
      hours: "24/7"
    },
    {
      id: 2,
      name: "Emergency Relief Shelter",
      address: "456 Park Avenue, " + cityName,
      distance: "1.2 km",
      facilities: ["Water", "AC", "Beds", "Medical", "Food"],
      capacity: { current: 78, max: 80, status: "Almost Full" },
      coordinates: { lat: userLat - 0.002, lng: userLng + 0.003 },
      phone: "+91 98765 43211",
      hours: "6 AM - 10 PM"
    },
    {
      id: 3,
      name: "Municipal Cooling Station",
      address: "789 Central Plaza, " + cityName,
      distance: "2.1 km",
      facilities: ["Water", "Fan", "AC", "WiFi", "Parking", "Restrooms"],
      capacity: { current: 25, max: 150, status: "Available" },
      coordinates: { lat: userLat + 0.003, lng: userLng - 0.002 },
      phone: "+91 98765 43212",
      hours: "8 AM - 8 PM"
    },
    {
      id: 4,
      name: "Red Cross Emergency Center",
      address: "321 Relief Road, " + cityName,
      distance: "3.5 km",
      facilities: ["Water", "AC", "Beds", "Medical", "Food", "WiFi"],
      capacity: { current: 95, max: 120, status: "Available" },
      coordinates: { lat: userLat - 0.004, lng: userLng - 0.001 },
      phone: "+91 98765 43213",
      hours: "24/7"
    },
    {
      id: 5,
      name: "Public Library Cooling Center",
      address: "654 Knowledge Street, " + cityName,
      distance: "4.2 km",
      facilities: ["Water", "Fan", "AC", "WiFi", "Books", "Restrooms"],
      capacity: { current: 60, max: 80, status: "Available" },
      coordinates: { lat: userLat + 0.005, lng: userLng + 0.004 },
      phone: "+91 98765 43214",
      hours: "9 AM - 9 PM"
    }
  ]

  return baseShelters.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
}

// Safety tips data with translation keys
const getSafetyTips = (t) => [
  {
    id: 1,
    icon: Droplet,
    color: 'from-blue-500 to-blue-600',
    emoji: '💧',
    title: t('drinkWater'),
    description: t('drinkWaterDesc')
  },
  {
    id: 2,
    icon: Sun,
    color: 'from-orange-500 to-red-500',
    emoji: '☀️',
    title: t('avoidOutdoorWork'),
    description: t('avoidOutdoorWorkDesc')
  },
  {
    id: 3,
    icon: HomeIcon,
    color: 'from-green-500 to-green-600',
    emoji: '🏠',
    title: t('useShelters'),
    description: t('useSheltersDesc')
  },
  {
    id: 4,
    icon: Shirt,
    color: 'from-purple-500 to-purple-600',
    emoji: '👕',
    title: t('wearLooseClothing'),
    description: t('wearLooseClothingDesc')
  },
  {
    id: 5,
    icon: Umbrella,
    color: 'from-indigo-500 to-indigo-600',
    emoji: '☂️',
    title: t('useShade'),
    description: t('useShadeDesc')
  },
  {
    id: 6,
    icon: Sunscreen,
    color: 'from-yellow-500 to-orange-500',
    emoji: '🧴',
    title: t('applySunscreen'),
    description: t('applySunscreenDesc')
  },
  {
    id: 7,
    icon: Heart,
    color: 'from-red-500 to-pink-500',
    emoji: '❤️',
    title: t('checkElderly'),
    description: t('checkElderlyDesc')
  },
  {
    id: 8,
    icon: Fan,
    color: 'from-cyan-500 to-blue-500',
    emoji: '🌀',
    title: t('useFans'),
    description: t('useFansDesc')
  },
  {
    id: 9,
    icon: Coffee,
    color: 'from-amber-500 to-orange-500',
    emoji: '🥤',
    title: t('avoidAlcohol'),
    description: t('avoidAlcoholDesc')
  },
  {
    id: 10,
    icon: Eye,
    color: 'from-teal-500 to-green-500',
    emoji: '👁️',
    title: t('watchSymptoms'),
    description: t('watchSymptomsDesc')
  }
]


export default function Home() {
  const [center, setCenter] = useState(DEFAULT_CENTER)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const [cityName, setCityName] = useState('New Delhi')
  const [alerts, setAlerts] = useState([])
  const [geoError, setGeoError] = useState('')
  const [nearbyShelters, setNearbyShelters] = useState([])
  const [smsStatus, setSmsStatus] = useState({ subscribed: false, phone: null })
  const [showSmsModal, setShowSmsModal] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [smsSubscribed, setSmsSubscribed] = useState(false)
  const [mlLoading, setMlLoading] = useState(false)
  const [mlError, setMlError] = useState('')
  const [mlData, setMlData] = useState(null)
  const [citySheltersLoading, setCitySheltersLoading] = useState(false)
  const [citySheltersError, setCitySheltersError] = useState('')
  const [cityShelters, setCityShelters] = useState([])
  const { t } = useTranslation()

  // Removed typewriter effect for now

  const { isLoaded } = useLoadScript({ googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '' })
  const { data: weather } = useWeather(center.lat, center.lng)

  const handleGetWeatherData = async () => {
    if (!query?.trim()) return
    setMlLoading(true)
    setMlError('')
    setMlData(null)
    setCitySheltersLoading(true)
    setCitySheltersError('')
    setCityShelters([])
    try {
      const res = await axios.post('/api/ml/predict_heatwave', {
        city: query.trim()
      })
      setMlData(res?.data || null)
      setCityName(query.trim())
      // Try to geocode searched city to update map and current conditions
      try {
        const geo = await axios.get('https://geocoding-api.open-meteo.com/v1/search', { params: { name: query.trim(), count: 1, language: 'en', format: 'json' } })
        const g = geo.data?.results?.[0]
        if (g?.latitude != null && g?.longitude != null) {
          setCenter({ lat: g.latitude, lng: g.longitude })
        }
      } catch {}
      // Fetch shelters by city from backend (robust path handling)
      try {
        const city = query.trim()
        let response
        try {
          response = await axios.get(`/api/shelters/city/${encodeURIComponent(city)}`)
        } catch {
          response = await axios.get(`/api/shelters/city:${encodeURIComponent(city)}`)
        }
        const data = response?.data
        let list = Array.isArray(data) ? data : (Array.isArray(data?.shelters) ? data.shelters : [])
        // Fallback to local dataset if remote returns empty
        if (!list || list.length === 0) {
          try {
            list = await fetchSheltersByCityLocal(city)
          } catch {}
        }
        setCityShelters(list)
      } catch (e) {
        // Try local as a final fallback on error
        try {
          const list = await fetchSheltersByCityLocal(query.trim())
          setCityShelters(list)
        } catch {
          setCitySheltersError(e?.response?.data?.message || e?.message || 'Failed to fetch shelters')
        }
      } finally {
        setCitySheltersLoading(false)
      }
    } catch (e) {
      setMlError(e?.response?.data?.message || e?.message || 'Failed to fetch data')
    } finally {
      setMlLoading(false)
    }
  }

  const handleGeolocate = () => {
    setGeoError('')
    const isSecure = window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    if (!isSecure) {
      setGeoError('Location requires HTTPS or localhost. Please open the site over https or search by city/pincode.')
      return
    }
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported on this device. Please search by city/pincode.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude
        const lon = pos.coords.longitude
        setCenter({ lat, lng: lon })
        navigate(`/results?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`)
      },
      (err) => {
        if (err?.code === 1) setGeoError('Permission denied. Please allow location or search by city/pincode.')
        else if (err?.code === 2) setGeoError('Position unavailable. Check GPS and try again, or search by city/pincode.')
        else if (err?.code === 3) setGeoError('Location request timed out. Try again, or search by city/pincode.')
        else setGeoError('Could not get location. Please search by city/pincode.')
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    )
  }

  useEffect(() => {
    seedIfEmpty()
  }, [])

  useEffect(() => {
    // reverse geocode to city name
    axios
      .get('https://geocoding-api.open-meteo.com/v1/reverse', { params: { latitude: center.lat, longitude: center.lng, language: 'en' } })
      .then((r) => {
        const n = r.data?.results?.[0]?.name
        if (n) setCityName(n)
      })
      .catch(() => {})
  }, [center])

  useEffect(() => {
    if (!cityName) return
    setAlerts(getCityAlerts(cityName))
  }, [cityName])

  useEffect(() => {
    // Update nearby shelters when location changes
    const shelters = generateNearbyShelters(cityName, center.lat, center.lng)
    setNearbyShelters(shelters)
  }, [cityName, center.lat, center.lng])

  // Check SMS subscription status
  useEffect(() => {
    const userId = localStorage.getItem('user_id') || 'demo-user'
    const status = getUserSMSStatus(userId)
    setSmsStatus(status)
    setSmsSubscribed(status.subscribed)
  }, [])

  const handleSmsSubscribe = async () => {
    if (!phoneNumber) return
    
    const userId = localStorage.getItem('user_id') || 'demo-user'
    const result = subscribeUserToSMS(userId, phoneNumber)
    
    if (result.success) {
      setSmsSubscribed(true)
      setSmsStatus({ subscribed: true, phone: phoneNumber })
      setShowSmsModal(false)
      setPhoneNumber('')
    }
  }

  const handleSmsUnsubscribe = () => {
    setSmsSubscribed(false)
    setSmsStatus({ subscribed: false, phone: null })
    setPhoneNumber('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502303756789-c02e6bf1f4d7?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-orange-900/40 to-red-900/30" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid grid-cols-1 place-items-center text-center gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl w-full text-white"
            >
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-orange-100 to-red-100 bg-clip-text text-transparent"
              >
                AI that saves lives,
                <br />
                <span className="text-orange-300">not just predicts numbers</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto"
              >
                The Sentinels: Heatwave Prediction & Shelter Protection for India's Most Vulnerable
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">🔍 {t('search')} Weather & Heatwave Data</h2>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleGetWeatherData() }}
                  placeholder={t('searchCity')}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-lg"
                />
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGetWeatherData}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              {t('getWeatherData')}
            </motion.button>
          </div>

          {geoError && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm mb-4"
            >
              {geoError}
            </motion.div>
          )}

          {/* ML API results */}
          {mlLoading && (
            <div className="mt-4 text-center text-gray-600">Loading...</div>
          )}
          {/* Suppressed visible error UI per request */}
          {mlData && (
            <div className="mt-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
              {/* City header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">{mlData.city || cityName}</h3>
                {Array.isArray(mlData.predictions) && mlData.predictions.length > 0 ? (
                  <div className="text-sm text-gray-500">{mlData.predictions.length} day forecast</div>
                ) : null}
              </div>

              {/* Predictions cards */}
              {Array.isArray(mlData.predictions) && mlData.predictions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {mlData.predictions.map((p, idx) => {
                    const color = p.color || '#f97316'
                    const percent = Math.max(0, Math.min(100, Number(p.heatwave_percentage ?? 0)))
                    return (
                      <div key={idx} className="rounded-2xl p-4 border shadow-sm bg-gradient-to-br from-white to-gray-50" style={{ borderColor: color }}>
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-xs font-medium text-gray-500">{p.day_name || ''}</div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ backgroundColor: `${color}22`, color }}>
                            {p.risk_level || '—'}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">{p.date}</div>

                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="bg-orange-50 rounded-lg p-2">
                            <div className="text-[11px] text-gray-500">Max Temp</div>
                            <div className="text-lg font-bold text-orange-600">{p.max_temperature != null ? `${p.max_temperature}°C` : '—'}</div>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-2">
                            <div className="text-[11px] text-gray-500">Humidity</div>
                            <div className="text-lg font-bold text-blue-600">{p.humidity != null ? `${p.humidity}%` : '—'}</div>
                          </div>
                        </div>

                        <div className="rounded-lg p-2 border" style={{ borderColor: `${color}44` }}>
                          <div className="flex items-center justify-between text-[11px] text-gray-600 mb-1">
                            <span>Heatwave Probability</span>
                            <span className="font-semibold" style={{ color }}>{percent}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-2 rounded-full" style={{ width: `${percent}%`, backgroundColor: color }}></div>
                          </div>
                        </div>

                        <div className="mt-3 text-sm text-gray-700 flex items-center gap-2">
                          <span className="text-base">{p.weather === 'Rain' ? '🌧️' : p.weather === 'Clouds' ? '☁️' : p.weather === 'Clear' ? '☀️' : '🌡️'}</span>
                          <span>{p.weather || '—'}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                // Fallback generic renderer when schema differs
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(mlData).map(([key, value]) => (
                    <div key={key} className="rounded-xl border border-gray-200 p-4 bg-gray-50">
                      <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">{String(key)}</div>
                      <div className="text-gray-900 font-semibold break-words">
                        {typeof value === 'object' ? (
                          <pre className="text-sm text-gray-800 whitespace-pre-wrap">{JSON.stringify(value, null, 2)}</pre>
                        ) : (
                          String(value)
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Shelters by City */}
          <div className="mt-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Shelters</h3>
              {citySheltersLoading && <span className="text-sm text-gray-500">Loading…</span>}
            </div>
            {!!citySheltersError && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {citySheltersError}
              </div>
            )}
            {cityShelters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cityShelters.map((shelter, i) => (
                  <div key={shelter.id || i} className="rounded-2xl p-5 border border-gray-200 bg-gradient-to-br from-blue-50 to-green-50">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-bold text-gray-800">{shelter.name || shelter.title || 'Shelter'}</h4>
                      {shelter.status && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-white border border-gray-300 text-gray-700">{shelter.status}</span>
                      )}
                    </div>
                    {shelter.address && (
                      <div className="text-sm text-gray-600 mb-2">{shelter.address}</div>
                    )}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {shelter.city && <div className="bg-white rounded-lg px-3 py-2 border">City: <span className="font-semibold">{shelter.city}</span></div>}
                      {shelter.distanceKm != null && <div className="bg-white rounded-lg px-3 py-2 border">Distance: <span className="font-semibold">{Number(shelter.distanceKm).toFixed(1)} km</span></div>}
                      {shelter.capacity && shelter.capacity.max != null && (
                        <div className="bg-white rounded-lg px-3 py-2 border">Capacity: <span className="font-semibold">{shelter.capacity.current ?? '—'}/{shelter.capacity.max}</span></div>
                      )}
                      {shelter.phone && <div className="bg-white rounded-lg px-3 py-2 border">Phone: <span className="font-semibold">{shelter.phone}</span></div>}
                    </div>
                    {Array.isArray(shelter.facilities) && shelter.facilities.length > 0 && (
                      <div className="mt-3">
                        <div className="text-xs font-semibold text-gray-600 mb-1">Facilities</div>
                        <div className="flex flex-wrap gap-2">
                          {shelter.facilities.map((f, idx) => (
                            <span key={idx} className="text-xs bg-white border border-gray-200 px-2 py-1 rounded-lg text-gray-700">{String(f)}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              !citySheltersLoading && !citySheltersError && null
            )}
          </div>
        </motion.div>
      </section>

      {/* Enhanced Alert Banner System */}
      {(weather?.risk === 'High' || weather?.risk === 'Extreme' || alerts.length > 0) && (
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
        >
          <div className="space-y-4">
            {/* Weather-based Alert */}
            {weather?.risk === 'High' || weather?.risk === 'Extreme' ? (
              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-2xl shadow-xl border-l-4 border-red-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <AlertTriangle className="w-8 h-8 text-white" />
                    <div>
                      <h3 className="text-xl font-bold">⚠️ High Heatwave Risk Alert</h3>
                      <p className="text-red-100 mt-1">
                        High heatwave risk detected in {cityName}. Please use nearest shelter and take precautions.
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{weather?.tempC}°C</div>
                    <div className="text-red-100 text-sm">Current Temperature</div>
                  </div>
                </div>
              </div>
            ) : null}

            {/* City-specific Alerts */}
            {alerts.length > 0 && (
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 rounded-2xl shadow-xl border-l-4 ${
                      alert.level === 'High' || alert.level === 'Critical'
                        ? 'bg-gradient-to-r from-red-500 to-red-600 text-white border-red-700'
                        : alert.level === 'Moderate'
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-yellow-700'
                        : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <MessageSquare className="w-8 h-8 text-white" />
                        <div>
                          <h3 className="text-xl font-bold">
                            {alert.level === 'High' || alert.level === 'Critical' ? '🚨' : '⚠️'} 
                            {alert.level} Alert for {alert.city}
                          </h3>
                          <p className="text-white/90 mt-1">{alert.message}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-white/80">
                          {new Date(alert.createdAt).toLocaleString()}
                        </div>
                        <div className="text-xs text-white/60">
                          Alert #{alert.id.slice(-6)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* SMS Notification Status */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    smsSubscribed ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    <Bell className={`w-6 h-6 ${smsSubscribed ? 'text-green-600' : 'text-gray-400'}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      SMS Notifications {smsSubscribed ? 'Enabled' : 'Disabled'}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {smsSubscribed 
                        ? `You'll receive alerts at ${smsStatus.phone}` 
                        : 'Subscribe to receive emergency alerts via SMS'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {smsSubscribed ? (
                    <button
                      onClick={handleSmsUnsubscribe}
                      className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium"
                    >
                      <XCircle className="w-4 h-4 inline mr-2" />
                      Unsubscribe
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowSmsModal(true)}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      <Phone className="w-4 h-4 inline mr-2" />
                      Subscribe to SMS
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Protecting India's Most Vulnerable</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            { icon: TrendingUp, value: "80%", label: "Accuracy Rate", color: "from-green-500 to-green-600" },
            { icon: Globe, value: "10+", label: "Cities Covered", color: "from-purple-500 to-purple-600" },
            { icon: Zap, value: "24/7", label: "Real-time Monitoring", color: "from-orange-500 to-orange-600" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Weather Map Section */}
      <section id="map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Globe className="w-6 h-6 text-blue-500" />
            Live Weather & Heatwave Data
          </h3>
          <iframe
            title="windy"
            className="w-full h-[420px] rounded-xl border-0"
            src={`https://embed.windy.com/embed2.html?lat=${center.lat}&lon=${center.lng}&detailLat=${center.lat}&detailLon=${center.lng}&zoom=8&level=surface&overlay=wind&menu=&message=true&type=map&location=coordinates&detail=true&metricWind=default&metricTemp=default&radarRange=-1`}
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* Current Weather Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">🌡️ Current Weather Conditions</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-orange-500 to-red-500 text-white p-6 rounded-2xl shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Thermometer className="w-8 h-8" />
                <h4 className="text-lg font-semibold">Temperature</h4>
              </div>
              <p className="text-3xl font-bold">{weather?.tempC ?? '—'}°C</p>
              <p className="text-orange-100 text-sm mt-2">Current reading</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Droplets className="w-8 h-8" />
                <h4 className="text-lg font-semibold">Humidity</h4>
              </div>
              <p className="text-3xl font-bold">{weather?.humidity ?? '—'}%</p>
              <p className="text-blue-100 text-sm mt-2">Relative humidity</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Wind className="w-8 h-8" />
                <h4 className="text-lg font-semibold">Wind Speed</h4>
              </div>
              <p className="text-3xl font-bold">{weather?.windSpeed ?? '—'} km/h</p>
              <p className="text-green-100 text-sm mt-2">Current wind</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-2xl shadow-lg text-white ${
                weather?.risk === 'Extreme' || weather?.risk === 'High' 
                  ? 'bg-gradient-to-br from-red-500 to-red-600' 
                  : weather?.risk === 'Moderate' 
                  ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' 
                  : 'bg-gradient-to-br from-green-500 to-green-600'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-8 h-8" />
                <h4 className="text-lg font-semibold">Risk Level</h4>
              </div>
              <p className="text-3xl font-bold">{weather?.risk || '—'}</p>
              <p className="text-white/80 text-sm mt-2">Heatwave risk</p>
            </motion.div>
          </div>
        </motion.div>

      {/* 7-Day Forecast removed per requirements */}
      </section>

      {/* Shelter Recommendation Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">🏠 Nearby Cooling Shelters</h2>
          <p className="text-center text-gray-600 mb-8">
            Find the nearest cooling shelters in {cityName} to stay safe during extreme heat
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyShelters.map((shelter, index) => (
              <motion.div
                key={shelter.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all"
              >
                {/* Shelter Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{shelter.name}</h3>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{shelter.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-blue-600 mb-2">
                      <Navigation className="w-4 h-4" />
                      <span className="text-sm font-semibold">{shelter.distance}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    shelter.capacity.status === 'Available' 
                      ? 'bg-green-100 text-green-700'
                      : shelter.capacity.status === 'Almost Full'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {shelter.capacity.status}
                  </div>
                </div>

                {/* Capacity Status */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Capacity</span>
                    <span className="text-sm text-gray-600">
                      {shelter.capacity.current}/{shelter.capacity.max} people
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        shelter.capacity.current / shelter.capacity.max > 0.8
                          ? 'bg-red-500'
                          : shelter.capacity.current / shelter.capacity.max > 0.6
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                      style={{ 
                        width: `${(shelter.capacity.current / shelter.capacity.max) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>

                {/* Facilities */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Available Facilities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {shelter.facilities.map((facility, facilityIndex) => {
                      const iconMap = {
                        'Water': <Droplet className="w-4 h-4" />,
                        'Fan': <Fan className="w-4 h-4" />,
                        'AC': <Wind className="w-4 h-4" />,
                        'Beds': <Bed className="w-4 h-4" />,
                        'WiFi': <Wifi className="w-4 h-4" />,
                        'Parking': <Car className="w-4 h-4" />,
                        'Medical': <Shield className="w-4 h-4" />,
                        'Food': <Users2 className="w-4 h-4" />,
                        'Restrooms': <MapPin className="w-4 h-4" />,
                        'Books': <Globe className="w-4 h-4" />
                      }
                      return (
                        <span 
                          key={facilityIndex}
                          className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg text-xs text-gray-600 border border-gray-200"
                        >
                          {iconMap[facility] || <Shield className="w-4 h-4" />}
                          {facility}
                        </span>
                      )
                    })}
                  </div>
                </div>

                {/* Hours & Contact */}
                <div className="mb-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{shelter.hours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users2 className="w-4 h-4" />
                    <span>{shelter.phone}</span>
          </div>
          </div>

                {/* Get Directions Button */}
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://www.google.com/maps/dir/?api=1&destination=${shelter.coordinates.lat},${shelter.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                </motion.a>
              </motion.div>
            ))}
          </div>

          {/* Emergency Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 text-white text-center"
          >
            <AlertTriangle className="w-8 h-8 mx-auto mb-3" />
            <h3 className="text-xl font-bold mb-2">Emergency Hotline</h3>
            <p className="text-red-100 mb-4">
              In case of heat-related emergency, call immediately
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="tel:108" 
                className="bg-white text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all"
              >
                🚨 Emergency: 108
              </a>
              <a 
                href="tel:100" 
                className="bg-white text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all"
              >
                👮 Police: 100
              </a>
        </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Safety & Precaution Tips Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">🛡️ {t('safetyTips')}</h2>
          <p className="text-center text-gray-600 mb-8">
            {t('essentialGuidelines')}
          </p>

          {/* Language Selector */}
          <div className="flex justify-center mb-8">
            <LanguageSelector />
          </div>

          {/* Safety Tips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {getSafetyTips(t).map((tip, index) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all cursor-pointer"
              >
                {/* Tip Icon */}
                <div className="text-center mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${tip.color} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <tip.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl mb-2">{tip.emoji}</div>
                </div>

                {/* Tip Text */}
                <div className="text-center">
                  <h3 className="font-semibold text-gray-800 mb-2 text-sm leading-tight">
                    {tip.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Safety Information */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Heat Exhaustion Symptoms */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border border-red-200">
              <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Heat Exhaustion Symptoms
              </h3>
              <ul className="space-y-2 text-sm text-red-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Heavy sweating and weakness
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Dizziness and nausea
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Rapid pulse and breathing
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Headache and muscle cramps
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Confusion or fainting
                </li>
              </ul>
            </div>

            {/* Emergency Actions */}
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
              <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Emergency Actions
              </h3>
              <ul className="space-y-2 text-sm text-green-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Move to a cool, shaded area immediately
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Remove excess clothing
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Apply cool, wet cloths to skin
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Drink cool water slowly
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Call emergency services if severe
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-6 text-white text-center"
          >
            <Shield className="w-12 h-12 mx-auto mb-4 text-white/80" />
            <h3 className="text-2xl font-bold mb-2">Stay Safe, Stay Informed</h3>
            <p className="text-white/90 mb-4">
              Follow these safety guidelines and use our shelter locator to protect yourself and your loved ones during extreme heat.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('shelters')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Find Nearby Shelters
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* SMS Subscription Modal */}
      {showSmsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Subscribe to SMS Alerts</h3>
              <p className="text-gray-600">
                Get instant emergency alerts and heatwave warnings sent directly to your phone
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+91-9876543210"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  We'll send you alerts for your current location and selected cities
                </p>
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

              <div className="flex gap-3">
                <button
                  onClick={() => setShowSmsModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSmsSubscribe}
                  disabled={!phoneNumber}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold text-white transition-colors ${
                    phoneNumber
                      ? 'bg-blue-500 hover:bg-blue-600'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 inline mr-2" />
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Emergency Help Button */}
      <EmergencyHelp />
    </div>
  )
}


