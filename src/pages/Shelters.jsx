import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Clock, 
  Users, 
  Droplet, 
  Wind, 
  Thermometer, 
  Shield, 
  Navigation,
  Star,
  Heart,
  Share2,
  Filter,
  Search,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Wifi,
  Car,
  Bus,
  Train,
  Accessibility,
  Baby,
  Utensils,
  Bed,
  Coffee,
  Hospital,
  Camera,
  X
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { allShelters, cityToShelters } from '../data/shelters'
import { fetchSheltersByCity } from '../services/api'

// Helper to enhance any shelter list (API or local) with display fields
const enhanceShelterList = (list) => list.map(shelter => ({
  ...shelter,
  // Add more detailed information
  phone: '+91-11-1234-5678', // Mock phone numbers
  hours: '24/7 Open',
  rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
  reviews: Math.floor(Math.random() * 50) + 10, // 10-60 reviews
  distance: Math.floor(Math.random() * 10) + 1, // 1-10 km
  lastUpdated: '2 hours ago',
  // Enhanced facilities with icons and descriptions
  facilities: (shelter.facilities || []).map(facility => {
    const facilityMap = {
      'Water': { icon: Droplet, desc: 'Clean drinking water available', color: 'blue' },
      'Fan': { icon: Wind, desc: 'Electric fans for air circulation', color: 'green' },
      'AC': { icon: Thermometer, desc: 'Air conditioning system', color: 'purple' },
      'Beds': { icon: Bed, desc: 'Resting beds available', color: 'orange' }
    }
    return {
      name: typeof facility === 'string' ? facility : (facility?.name || 'Facility'),
      ...(facilityMap[facility] || { icon: Shield, desc: 'Basic facility', color: 'gray' })
    }
  }),
  // Additional amenities
  amenities: [
    { name: 'Parking', icon: Car, available: true },
    { name: 'Public Transport', icon: Bus, available: true },
    { name: 'Wheelchair Access', icon: Accessibility, available: true },
    { name: 'Child Friendly', icon: Baby, available: true },
    { name: 'Food Available', icon: Utensils, available: Math.random() > 0.5 },
    { name: 'Medical Aid', icon: Hospital, available: Math.random() > 0.3 },
    { name: 'WiFi', icon: Wifi, available: Math.random() > 0.4 },
    { name: 'Coffee/Tea', icon: Coffee, available: Math.random() > 0.6 }
  ],
  // Capacity details
  capacityDetails: {
    total: Math.floor(Math.random() * 200) + 50, // 50-250 capacity
    current: Math.floor(Math.random() * 150) + 20, // 20-170 current
    available: function() { return this.total - this.current }
  },
  // Photos (mock)
  photos: [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400'
  ]
}))

export default function Shelters() {
  const { t } = useTranslation()
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [cityQuery, setCityQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [fetchedShelters, setFetchedShelters] = useState([])
  const [selectedShelter, setSelectedShelter] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('distance')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    capacity: 'all',
    facilities: [],
    amenities: []
  })

  const cities = ['All Cities', ...Object.keys(cityToShelters)]

  // Fetch shelters when user searches a city
  useEffect(() => {
    let cancelled = false
    const q = cityQuery.trim()
    if (!q) {
      setFetchedShelters([])
      setApiError('')
      return
    }
    setIsLoading(true)
    setApiError('')
    const doFetch = async () => {
      try {
        const list = await fetchSheltersByCity(q)
        if (!cancelled) {
          setFetchedShelters(Array.isArray(list) ? list : [])
        }
      } catch (e) {
        if (!cancelled) setApiError('Failed to fetch shelters for the city')
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }
    // Debounce a bit for typing
    const h = setTimeout(doFetch, 350)
    return () => { cancelled = true; clearTimeout(h) }
  }, [cityQuery])
  
  // Source list: prefer API results if a city was searched; otherwise show local dataset
  const sourceShelters = cityQuery.trim()
    ? enhanceShelterList(fetchedShelters.map(s => ({
        // normalize keys that backend may return
        id: s.id || `${s.city || 'city'}-${s.name || 'shelter'}`,
        name: s.name || 'Shelter',
        address: s.address || s.location || 'Address not available',
        facilities: Array.isArray(s.facilities) ? s.facilities : [],
        capacity: s.capacity || 'Available',
        lat: s.lat || s.latitude || 0,
        lng: s.lng || s.longitude || 0,
        city: s.city || cityQuery.trim(),
      })))
    : enhanceShelterList(allShelters)

  const filteredShelters = sourceShelters.filter(shelter => {
    const matchesCity = selectedCity === 'All Cities' || shelter.city === selectedCity
    const matchesSearch = shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shelter.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCapacity = filters.capacity === 'all' || 
                           (filters.capacity === 'available' && shelter.capacity === 'Available') ||
                           (filters.capacity === 'limited' && shelter.capacity === 'Limited')
    
    return matchesCity && matchesSearch && matchesCapacity
  }).sort((a, b) => {
    switch(sortBy) {
      case 'distance': return a.distance - b.distance
      case 'rating': return b.rating - a.rating
      case 'capacity': return b.capacityDetails.available() - a.capacityDetails.available()
      default: return 0
    }
  })

  const getCapacityColor = (capacity) => {
    switch(capacity) {
      case 'Available': return 'bg-green-100 text-green-800 border-green-200'
      case 'Limited': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'Almost Full': return 'bg-orange-100 text-orange-800 border-orange-200'
      default: return 'bg-red-100 text-red-800 border-red-200'
    }
  }

  const getCapacityIcon = (capacity) => {
    switch(capacity) {
      case 'Available': return '✅'
      case 'Limited': return '⚠️'
      case 'Almost Full': return '🚨'
      default: return '❌'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              🏠 {t('nearbyShelters')}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('findShelters')}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-8"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters & Search
              </h3>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Shelters
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name or address..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* City Search (API-backed) */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search City (fetch from backend)
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="Type any city name..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                {isLoading && (
                  <p className="text-xs text-gray-500 mt-2">Fetching shelters…</p>
                )}
                {!!apiError && (
                  <p className="text-xs text-red-600 mt-2">{apiError}</p>
                )}
              </div>

              {/* City Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="distance">Distance</option>
                  <option value="rating">Rating</option>
                  <option value="capacity">Available Capacity</option>
                </select>
              </div>

              {/* Capacity Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacity Status
                </label>
                <select
                  value={filters.capacity}
                  onChange={(e) => setFilters(prev => ({ ...prev, capacity: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All</option>
                  <option value="available">Available</option>
                  <option value="limited">Limited</option>
                </select>
              </div>

              {/* Results Count */}
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>{filteredShelters.length}</strong> shelters found
                </p>
              </div>
            </motion.div>
          </div>

          {/* Shelters List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {filteredShelters.map((shelter, index) => (
                <motion.div
                  key={shelter.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                      {/* Shelter Image */}
                      <div className="lg:w-48 flex-shrink-0">
                        <img
                          src={shelter.photos[0]}
                          alt={shelter.name}
                          className="w-full h-32 lg:h-40 object-cover rounded-lg"
                        />
                      </div>

                      {/* Shelter Info */}
                      <div className="flex-1">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              {shelter.name}
                            </h3>
                            
                            <div className="flex items-center gap-2 text-gray-600 mb-2">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{shelter.address}, {shelter.city}</span>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span>{shelter.rating}</span>
                                <span>({shelter.reviews} reviews)</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Navigation className="w-4 h-4" />
                                <span>{shelter.distance} km away</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{shelter.hours}</span>
                              </div>
                            </div>

                            {/* Capacity Status */}
                            <div className="flex items-center gap-3 mb-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getCapacityColor(shelter.capacity)}`}>
                                {getCapacityIcon(shelter.capacity)} {shelter.capacity}
                              </span>
                              <div className="text-sm text-gray-600">
                                <Users className="w-4 h-4 inline mr-1" />
                                {shelter.capacityDetails.current}/{shelter.capacityDetails.total} people
                              </div>
                            </div>

                            {/* Facilities */}
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-gray-700 mb-2">Available Facilities:</h4>
                              <div className="flex flex-wrap gap-2">
                                {shelter.facilities.map((facility, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                                  >
                                    <facility.icon className="w-3 h-3" />
                                    {facility.name}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Amenities */}
                            <div className="mb-4">
                              <h4 className="text-sm font-medium text-gray-700 mb-2">Amenities:</h4>
                              <div className="flex flex-wrap gap-2">
                                {shelter.amenities.filter(a => a.available).slice(0, 6).map((amenity, idx) => (
                                  <span
                                    key={idx}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs"
                                  >
                                    <amenity.icon className="w-3 h-3" />
                                    {amenity.name}
                                  </span>
                                ))}
                                {shelter.amenities.filter(a => a.available).length > 6 && (
                                  <span className="text-xs text-gray-500">
                                    +{shelter.amenities.filter(a => a.available).length - 6} more
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-col gap-3 lg:w-48">
                            <button
                              onClick={() => setSelectedShelter(shelter)}
                              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                            >
                              <ExternalLink className="w-4 h-4" />
                              View Details
                            </button>
                            
                            <a
                              href={`https://www.google.com/maps?q=${shelter.lat},${shelter.lng}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                            >
                              <Navigation className="w-4 h-4" />
                              Get Directions
                            </a>

                            <div className="flex gap-2">
                              <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
                                <Heart className="w-4 h-4" />
                                Save
                              </button>
                              <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
                                <Share2 className="w-4 h-4" />
                                Share
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {filteredShelters.length === 0 && null}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Shelter Detail Modal */}
      <AnimatePresence>
        {selectedShelter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedShelter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedShelter.name}</h2>
                  <button
                    onClick={() => setSelectedShelter(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div>
                    {/* Photos */}
                    <div className="mb-6">
                      <div className="grid grid-cols-3 gap-2">
                        {selectedShelter.photos.map((photo, idx) => (
                          <img
                            key={idx}
                            src={photo}
                            alt={`${selectedShelter.name} ${idx + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Location */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                          <div>
                            <p className="font-medium text-gray-900">{selectedShelter.address}</p>
                            <p className="text-gray-600">{selectedShelter.city}</p>
                            <p className="text-sm text-gray-500 mt-1">{selectedShelter.distance} km from your location</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-900">{selectedShelter.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-gray-600" />
                          <span className="text-gray-900">{selectedShelter.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div>
                    {/* Capacity Details */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Capacity Status</h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">Current Occupancy</span>
                          <span className={`px-2 py-1 rounded-full text-sm font-medium ${getCapacityColor(selectedShelter.capacity)}`}>
                            {selectedShelter.capacity}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div
                            className={`h-2 rounded-full ${
                              selectedShelter.capacity === 'Available' ? 'bg-green-500' :
                              selectedShelter.capacity === 'Limited' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{
                              width: `${(selectedShelter.capacityDetails.current / selectedShelter.capacityDetails.total) * 100}%`
                            }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-600">
                          {selectedShelter.capacityDetails.current} of {selectedShelter.capacityDetails.total} spots occupied
                        </p>
                      </div>
                    </div>

                    {/* Facilities */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Facilities</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedShelter.facilities.map((facility, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                            <facility.icon className={`w-5 h-5 text-${facility.color}-600`} />
                            <div>
                              <p className="font-medium text-gray-900">{facility.name}</p>
                              <p className="text-xs text-gray-600">{facility.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Amenities */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedShelter.amenities.map((amenity, idx) => (
                          <div key={idx} className={`flex items-center gap-2 p-3 rounded-lg ${
                            amenity.available ? 'bg-green-50' : 'bg-gray-50'
                          }`}>
                            <amenity.icon className={`w-5 h-5 ${
                              amenity.available ? 'text-green-600' : 'text-gray-400'
                            }`} />
                            <span className={`text-sm font-medium ${
                              amenity.available ? 'text-green-900' : 'text-gray-500'
                            }`}>
                              {amenity.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <a
                        href={`https://www.google.com/maps?q=${selectedShelter.lat},${selectedShelter.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Navigation className="w-5 h-5" />
                        Get Directions
                      </a>
                      
                      <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        Call Shelter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


