import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Thermometer, AlertTriangle, MapPin, Users, Shield, TrendingUp, Globe, Zap } from 'lucide-react'
import IndiaHeatmap from '../components/IndiaHeatmap'

export default function Heatmap() {
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [viewMode, setViewMode] = useState('heatmap') // 'heatmap' or 'shelters'

  const handleRegionClick = (regionData) => {
    setSelectedRegion(regionData)
  }

  const getRiskStats = () => {
    if (!selectedRegion) return null
    
    const stats = {
      'Extreme': { count: 1, color: 'text-red-600', bg: 'bg-red-50' },
      'High': { count: 3, color: 'text-orange-600', bg: 'bg-orange-50' },
      'Moderate': { count: 2, color: 'text-yellow-600', bg: 'bg-yellow-50' },
      'Low': { count: 2, color: 'text-green-600', bg: 'bg-green-50' }
    }
    
    return stats[selectedRegion.risk_level] || stats['Low']
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Header Section */}
      <section className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                <Thermometer className="w-8 h-8 text-orange-500" />
                India Heatwave Risk Map
              </h1>
              <p className="text-gray-600">
                Interactive heatmap showing real-time heatwave risk levels across Indian cities
              </p>
            </div>
            
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setViewMode('heatmap')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  viewMode === 'heatmap'
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Heatmap View
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setViewMode('shelters')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  viewMode === 'shelters'
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Shelter View
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Map */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 h-[600px]"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Globe className="w-6 h-6 text-blue-500" />
                Interactive Heatwave Risk Map
              </h2>
              <div className="h-[500px] rounded-lg overflow-hidden">
                <IndiaHeatmap 
                  onRegionClick={handleRegionClick}
                  selectedRegion={selectedRegion}
                />
              </div>
            </motion.div>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            {/* Selected Region Info */}
            {selectedRegion ? (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-blue-500" />
                  {selectedRegion.name}
                </h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="w-5 h-5 text-orange-500" />
                        <span className="text-sm font-medium text-gray-600">Temperature</span>
                      </div>
                      <p className="text-2xl font-bold text-orange-600">
                        {selectedRegion.temperature}°C
                      </p>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-blue-500" />
                        <span className="text-sm font-medium text-gray-600">Humidity</span>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">
                        {selectedRegion.humidity}%
                      </p>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg border-l-4 ${
                    selectedRegion.risk_level === 'Extreme' ? 'bg-red-50 border-red-500' :
                    selectedRegion.risk_level === 'High' ? 'bg-orange-50 border-orange-500' :
                    selectedRegion.risk_level === 'Moderate' ? 'bg-yellow-50 border-yellow-500' :
                    'bg-green-50 border-green-500'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className={`w-5 h-5 ${
                        selectedRegion.risk_level === 'Extreme' ? 'text-red-500' :
                        selectedRegion.risk_level === 'High' ? 'text-orange-500' :
                        selectedRegion.risk_level === 'Moderate' ? 'text-yellow-500' :
                        'text-green-500'
                      }`} />
                      <span className="font-semibold text-gray-800">Risk Level</span>
                    </div>
                    <p className={`text-lg font-bold ${
                      selectedRegion.risk_level === 'Extreme' ? 'text-red-600' :
                      selectedRegion.risk_level === 'High' ? 'text-orange-600' :
                      selectedRegion.risk_level === 'Moderate' ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {selectedRegion.risk_level}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-5 h-5 text-gray-500" />
                        <span className="text-sm font-medium text-gray-600">Population</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800">
                        {(selectedRegion.population / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium text-gray-600">Shelters</span>
                      </div>
                      <p className="text-lg font-bold text-green-600">
                        {selectedRegion.shelters}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-gray-400" />
                  Select a Region
                </h3>
                <p className="text-gray-600">
                  Click on any region on the map to view detailed heatwave information and risk levels.
                </p>
              </motion.div>
            )}

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-500" />
                Quick Stats
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Cities Monitored</span>
                  <span className="font-bold text-gray-800">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">High Risk Areas</span>
                  <span className="font-bold text-orange-600">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Shelters</span>
                  <span className="font-bold text-green-600">72</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Population Covered</span>
                  <span className="font-bold text-blue-600">120M+</span>
                </div>
              </div>
            </motion.div>

            {/* Emergency Actions */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 text-white"
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Emergency Actions
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm">Seek immediate shelter if in high-risk area</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm">Stay hydrated and avoid outdoor activities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm">Check on elderly and vulnerable neighbors</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm">Call emergency services if needed</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex gap-2">
                  <a 
                    href="tel:108" 
                    className="flex-1 bg-white text-red-600 px-4 py-2 rounded-lg font-bold text-center hover:bg-gray-100 transition-colors"
                  >
                    🚨 Emergency: 108
                  </a>
                  <a 
                    href="tel:100" 
                    className="flex-1 bg-white text-red-600 px-4 py-2 rounded-lg font-bold text-center hover:bg-gray-100 transition-colors"
                  >
                    👮 Police: 100
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
