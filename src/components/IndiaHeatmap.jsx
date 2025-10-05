import React, { useState, useEffect } from 'react'
import { MapContainer, TileLayer, GeoJSON, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { motion } from 'framer-motion'
import { Thermometer, AlertTriangle, Shield, MapPin, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// India GeoJSON data (simplified for demo)
const indiaGeoJSON = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "Delhi",
        "state": "Delhi",
        "risk_level": "High",
        "temperature": 42,
        "humidity": 35,
        "population": 32941000,
        "shelters": 15
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[76.8, 28.4], [77.4, 28.4], [77.4, 28.9], [76.8, 28.9], [76.8, 28.4]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Mumbai",
        "state": "Maharashtra",
        "risk_level": "Moderate",
        "temperature": 38,
        "humidity": 65,
        "population": 20411000,
        "shelters": 12
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[72.7, 18.8], [73.2, 18.8], [73.2, 19.2], [72.7, 19.2], [72.7, 18.8]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Bangalore",
        "state": "Karnataka",
        "risk_level": "Low",
        "temperature": 32,
        "humidity": 70,
        "population": 13193000,
        "shelters": 8
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[77.4, 12.8], [77.8, 12.8], [77.8, 13.2], [77.4, 13.2], [77.4, 12.8]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Chennai",
        "state": "Tamil Nadu",
        "risk_level": "High",
        "temperature": 40,
        "humidity": 80,
        "population": 11459000,
        "shelters": 10
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[80.1, 12.9], [80.4, 12.9], [80.4, 13.2], [80.1, 13.2], [80.1, 12.9]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Kolkata",
        "state": "West Bengal",
        "risk_level": "Moderate",
        "temperature": 36,
        "humidity": 75,
        "population": 14974000,
        "shelters": 9
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[88.2, 22.4], [88.5, 22.4], [88.5, 22.7], [88.2, 22.7], [88.2, 22.4]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Hyderabad",
        "state": "Telangana",
        "risk_level": "High",
        "temperature": 41,
        "humidity": 45,
        "population": 10494000,
        "shelters": 7
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[78.3, 17.2], [78.6, 17.2], [78.6, 17.5], [78.3, 17.5], [78.3, 17.2]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Pune",
        "state": "Maharashtra",
        "risk_level": "Low",
        "temperature": 34,
        "humidity": 60,
        "population": 7548000,
        "shelters": 5
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[73.7, 18.4], [74.0, 18.4], [74.0, 18.7], [73.7, 18.7], [73.7, 18.4]]]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "name": "Jaipur",
        "state": "Rajasthan",
        "risk_level": "Extreme",
        "temperature": 45,
        "humidity": 25,
        "population": 4074000,
        "shelters": 6
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[75.6, 26.8], [76.0, 26.8], [76.0, 27.1], [75.6, 27.1], [75.6, 26.8]]]
      }
    }
  ]
}

// Risk level colors
const getRiskColor = (riskLevel) => {
  switch (riskLevel) {
    case 'Extreme': return '#dc2626' // Red
    case 'High': return '#ea580c' // Orange
    case 'Moderate': return '#d97706' // Yellow
    case 'Low': return '#16a34a' // Green
    default: return '#6b7280' // Gray
  }
}

// Risk level descriptions
const getRiskDescription = (riskLevel) => {
  switch (riskLevel) {
    case 'Extreme': return 'Extreme heatwave risk - Seek immediate shelter'
    case 'High': return 'High heatwave risk - Take precautions'
    case 'Moderate': return 'Moderate heatwave risk - Stay hydrated'
    case 'Low': return 'Low heatwave risk - Normal conditions'
    default: return 'Risk level unknown'
  }
}

// Map controls component
function MapControls({ onZoomIn, onZoomOut, onReset }) {
  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onZoomIn}
        className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-all border border-gray-200"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5 text-gray-700" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onZoomOut}
        className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-all border border-gray-200"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5 text-gray-700" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
        className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-all border border-gray-200"
        title="Reset View"
      >
        <RotateCcw className="w-5 h-5 text-gray-700" />
      </motion.button>
    </div>
  )
}

// Legend component
function MapLegend() {
  const riskLevels = [
    { level: 'Extreme', color: '#dc2626', description: 'Extreme Risk' },
    { level: 'High', color: '#ea580c', description: 'High Risk' },
    { level: 'Moderate', color: '#d97706', description: 'Moderate Risk' },
    { level: 'Low', color: '#16a34a', description: 'Low Risk' }
  ]

  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-white p-4 rounded-lg shadow-lg border border-gray-200 max-w-xs">
      <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <Thermometer className="w-5 h-5 text-orange-500" />
        Heatwave Risk Levels
      </h3>
      <div className="space-y-2">
        {riskLevels.map((risk) => (
          <div key={risk.level} className="flex items-center gap-3">
            <div 
              className="w-4 h-4 rounded-full border border-gray-300"
              style={{ backgroundColor: risk.color }}
            />
            <span className="text-sm text-gray-700">{risk.description}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Click on regions for detailed information
        </p>
      </div>
    </div>
  )
}

// Main heatmap component
export default function IndiaHeatmap({ onRegionClick, selectedRegion }) {
  const [map, setMap] = useState(null)
  const [selectedFeature, setSelectedFeature] = useState(null)

  // Map event handlers
  const handleZoomIn = () => {
    if (map) {
      map.zoomIn()
    }
  }

  const handleZoomOut = () => {
    if (map) {
      map.zoomOut()
    }
  }

  const handleReset = () => {
    if (map) {
      map.setView([20.5937, 78.9629], 5) // Center on India
    }
  }

  // Style function for GeoJSON features
  const getStyle = (feature) => {
    const riskLevel = feature.properties.risk_level
    return {
      fillColor: getRiskColor(riskLevel),
      weight: 2,
      opacity: 1,
      color: selectedFeature === feature ? '#1f2937' : '#ffffff',
      dashArray: selectedFeature === feature ? '5, 5' : '0',
      fillOpacity: 0.7
    }
  }

  // Handle feature click
  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature)
    if (onRegionClick) {
      onRegionClick(feature.properties)
    }
  }

  // Handle feature hover
  const handleFeatureHover = (feature) => {
    // Add hover effects here if needed
  }

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={[20.5937, 78.9629]} // Center on India
        zoom={5}
        style={{ height: '100%', width: '100%' }}
        whenCreated={setMap}
        className="rounded-lg"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <GeoJSON
          data={indiaGeoJSON}
          style={getStyle}
          onEachFeature={(feature, layer) => {
            layer.on({
              click: () => handleFeatureClick(feature),
              mouseover: () => handleFeatureHover(feature)
            })
          }}
        >
          <Popup>
            {selectedFeature && (
              <div className="p-2 min-w-[250px]">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  <h3 className="font-bold text-lg text-gray-800">
                    {selectedFeature.properties.name}
                  </h3>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">State:</span>
                    <span className="text-sm font-medium">{selectedFeature.properties.state}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Temperature:</span>
                    <span className="text-sm font-bold text-orange-600">
                      {selectedFeature.properties.temperature}°C
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Humidity:</span>
                    <span className="text-sm font-bold text-blue-600">
                      {selectedFeature.properties.humidity}%
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Population:</span>
                    <span className="text-sm font-medium">
                      {(selectedFeature.properties.population / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Shelters:</span>
                    <span className="text-sm font-medium text-green-600">
                      {selectedFeature.properties.shelters}
                    </span>
                  </div>
                  
                  <div className="mt-3 p-2 rounded-lg" style={{ 
                    backgroundColor: getRiskColor(selectedFeature.properties.risk_level) + '20',
                    borderLeft: `4px solid ${getRiskColor(selectedFeature.properties.risk_level)}`
                  }}>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" style={{ 
                        color: getRiskColor(selectedFeature.properties.risk_level) 
                      }} />
                      <span className="text-sm font-semibold" style={{ 
                        color: getRiskColor(selectedFeature.properties.risk_level) 
                      }}>
                        {selectedFeature.properties.risk_level} Risk
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      {getRiskDescription(selectedFeature.properties.risk_level)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </Popup>
        </GeoJSON>
      </MapContainer>

      <MapControls 
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
      />
      
      <MapLegend />
    </div>
  )
}
