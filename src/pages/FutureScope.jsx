import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Cpu, 
  Zap, 
  Brain, 
  Wifi, 
  Smartphone, 
  Cloud, 
  Database, 
  Shield, 
  TrendingUp, 
  Globe, 
  Users, 
  AlertTriangle,
  Thermometer,
  Droplet,
  Wind,
  MapPin,
  Camera,
  Mic,
  Eye,
  Activity,
  BarChart3,
  Target,
  Rocket,
  Lightbulb,
  CheckCircle,
  Clock,
  Calendar,
  X
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

const FutureScope = () => {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('iot')
  const [selectedFeature, setSelectedFeature] = useState(null)

  const iotFeatures = [
    {
      id: 'smart-sensors',
      title: 'Smart Temperature Sensors',
      description: 'Deploy IoT sensors across cities to monitor real-time temperature, humidity, and heat index',
      icon: Thermometer,
      benefits: [
        'Real-time temperature monitoring',
        'Hyperlocal weather data',
        'Predictive heatwave detection',
        'Automated alert triggers'
      ],
      timeline: 'Q2 2024',
      status: 'In Development'
    },
    {
      id: 'air-quality',
      title: 'Air Quality Monitoring',
      description: 'Advanced sensors to monitor air quality, pollution levels, and their impact on heat stress',
      icon: Wind,
      benefits: [
        'Real-time air quality data',
        'Pollution-heat correlation analysis',
        'Health risk assessment',
        'Environmental impact tracking'
      ],
      timeline: 'Q3 2024',
      status: 'Planned'
    },
    {
      id: 'crowd-density',
      title: 'Crowd Density Sensors',
      description: 'Smart sensors to monitor shelter occupancy and crowd density in real-time',
      icon: Users,
      benefits: [
        'Real-time shelter capacity',
        'Crowd flow optimization',
        'Capacity management',
        'Social distancing compliance'
      ],
      timeline: 'Q4 2024',
      status: 'Research Phase'
    },
    {
      id: 'water-monitoring',
      title: 'Water Supply Monitoring',
      description: 'IoT sensors to monitor water availability and quality in shelters and public areas',
      icon: Droplet,
      benefits: [
        'Water availability tracking',
        'Quality monitoring',
        'Supply chain optimization',
        'Emergency water alerts'
      ],
      timeline: 'Q1 2025',
      status: 'Concept'
    }
  ]

  const aiFeatures = [
    {
      id: 'predictive-analytics',
      title: 'Predictive Heatwave Analytics',
      description: 'AI-powered models to predict heatwave patterns and intensity with high accuracy',
      icon: Brain,
      benefits: [
        '7-day heatwave predictions',
        'Risk level assessment',
        'Population impact modeling',
        'Resource allocation optimization'
      ],
      timeline: 'Q2 2024',
      status: 'In Development'
    },
    {
      id: 'personalized-alerts',
      title: 'Personalized Alert System',
      description: 'AI-driven personalized alerts based on user location, health conditions, and preferences',
      icon: Target,
      benefits: [
        'Personalized risk assessment',
        'Customized safety recommendations',
        'Adaptive alert timing',
        'Health-based prioritization'
      ],
      timeline: 'Q3 2024',
      status: 'Planned'
    },
    {
      id: 'image-recognition',
      title: 'Computer Vision for Safety',
      description: 'AI-powered image recognition to detect heat stress symptoms and emergency situations',
      icon: Eye,
      benefits: [
        'Heat stress detection',
        'Emergency situation recognition',
        'Automated response triggers',
        'Safety compliance monitoring'
      ],
      timeline: 'Q4 2024',
      status: 'Research Phase'
    },
    {
      id: 'natural-language',
      title: 'Natural Language Processing',
      description: 'Advanced NLP for multilingual support and voice-based interactions',
      icon: Mic,
      benefits: [
        'Multilingual voice commands',
        'Natural language queries',
        'Voice-based navigation',
        'Accessibility improvements'
      ],
      timeline: 'Q1 2025',
      status: 'Concept'
    }
  ]

  const advancedFeatures = [
    {
      id: 'blockchain',
      title: 'Blockchain Data Integrity',
      description: 'Blockchain technology to ensure data integrity and transparency in emergency responses',
      icon: Shield,
      benefits: [
        'Tamper-proof data records',
        'Transparent emergency logs',
        'Decentralized data storage',
        'Audit trail maintenance'
      ],
      timeline: 'Q2 2025',
      status: 'Concept'
    },
    {
      id: 'edge-computing',
      title: 'Edge Computing',
      description: 'Edge computing for real-time data processing and reduced latency in critical situations',
      icon: Cpu,
      benefits: [
        'Ultra-low latency processing',
        'Offline capability',
        'Reduced bandwidth usage',
        'Real-time decision making'
      ],
      timeline: 'Q3 2025',
      status: 'Research Phase'
    },
    {
      id: 'quantum-computing',
      title: 'Quantum Computing Integration',
      description: 'Quantum computing for complex weather modeling and optimization problems',
      icon: Zap,
      benefits: [
        'Complex weather simulations',
        'Optimization algorithms',
        'Large-scale data processing',
        'Advanced pattern recognition'
      ],
      timeline: 'Q4 2025',
      status: 'Future Vision'
    },
    {
      id: 'metaverse',
      title: 'Metaverse Integration',
      description: 'Virtual reality environments for emergency preparedness training and simulation',
      icon: Globe,
      benefits: [
        'Virtual emergency training',
        'Immersive safety education',
        'Remote shelter tours',
        'Virtual reality alerts'
      ],
      timeline: 'Q1 2026',
      status: 'Future Vision'
    }
  ]

  const getStatusColor = (status) => {
    switch(status) {
      case 'In Development': return 'bg-blue-100 text-blue-800'
      case 'Planned': return 'bg-green-100 text-green-800'
      case 'Research Phase': return 'bg-yellow-100 text-yellow-800'
      case 'Concept': return 'bg-purple-100 text-purple-800'
      case 'Future Vision': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const tabs = [
    { id: 'iot', label: 'IoT Sensors', icon: Wifi },
    { id: 'ai', label: 'AI/ML Integration', icon: Brain },
    { id: 'advanced', label: 'Advanced Technologies', icon: Rocket }
  ]

  const getFeaturesByTab = (tabId) => {
    switch(tabId) {
      case 'iot': return iotFeatures
      case 'ai': return aiFeatures
      case 'advanced': return advancedFeatures
      default: return []
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              🚀 Future Scope & Innovation
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Exploring cutting-edge technologies to revolutionize heatwave management and emergency response
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 bg-gray-100 p-2 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {getFeaturesByTab(activeTab).map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setSelectedFeature(feature)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(feature.status)}`}>
                      {feature.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>Timeline: {feature.timeline}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Innovation Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 bg-white rounded-xl p-8 shadow-lg border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🗺️ Innovation Roadmap
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { year: '2024', title: 'Foundation', description: 'IoT sensors deployment and basic AI integration' },
              { year: '2025', title: 'Enhancement', description: 'Advanced AI models and blockchain integration' },
              { year: '2026', title: 'Expansion', description: 'Quantum computing and metaverse integration' },
              { year: '2027+', title: 'Revolution', description: 'Next-generation technologies and global expansion' }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {phase.year}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{phase.title}</h3>
                <p className="text-sm text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technology Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <h3 className="text-xl font-semibold text-blue-900">Performance Impact</h3>
            </div>
            <ul className="space-y-2 text-blue-800">
              <li>• 95% faster emergency response</li>
              <li>• 80% reduction in false alerts</li>
              <li>• 90% improvement in prediction accuracy</li>
              <li>• 99.9% system uptime</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-green-600" />
              <h3 className="text-xl font-semibold text-green-900">User Experience</h3>
            </div>
            <ul className="space-y-2 text-green-800">
              <li>• Personalized safety recommendations</li>
              <li>• Voice-activated emergency alerts</li>
              <li>• Augmented reality navigation</li>
              <li>• Multilingual AI assistance</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-8 h-8 text-purple-600" />
              <h3 className="text-xl font-semibold text-purple-900">Global Impact</h3>
            </div>
            <ul className="space-y-2 text-purple-800">
              <li>• Scalable to 100+ countries</li>
              <li>• Support for 50+ languages</li>
              <li>• Integration with global weather APIs</li>
              <li>• Cross-platform compatibility</li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedFeature(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <selectedFeature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedFeature.title}</h2>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedFeature.status)}`}>
                        {selectedFeature.status}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-gray-600 mb-6">{selectedFeature.description}</p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Benefits</h3>
                    <ul className="space-y-2">
                      {selectedFeature.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">Timeline</h4>
                      <p className="text-gray-600">{selectedFeature.timeline}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">Status</h4>
                      <p className="text-gray-600">{selectedFeature.status}</p>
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

export default FutureScope
