import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle, 
  XCircle, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Sun,
  Droplet,
  Shield,
  AlertTriangle,
  Heart,
  Users,
  Home,
  Car,
  Clock,
  Thermometer,
  Wind,
  Eye,
  Zap
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// DOs and DONTs data
const getDosAndDonts = (t) => ({
  dos: [
    {
      id: 1,
      icon: Droplet,
      title: t('doDrinkWater'),
      description: t('doDrinkWaterDesc'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      icon: Home,
      title: t('doStayIndoors'),
      description: t('doStayIndoorsDesc'),
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      icon: Sun,
      title: t('doWearHat'),
      description: t('doWearHatDesc'),
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 4,
      icon: Wind,
      title: t('doUseFans'),
      description: t('doUseFansDesc'),
      color: 'from-cyan-500 to-blue-500'
    },
    {
      id: 5,
      icon: Clock,
      title: t('doAvoidPeakHours'),
      description: t('doAvoidPeakHoursDesc'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 6,
      icon: Heart,
      title: t('doCheckElderly'),
      description: t('doCheckElderlyDesc'),
      color: 'from-red-500 to-pink-500'
    }
  ],
  donts: [
    {
      id: 1,
      icon: Car,
      title: t('dontLeaveKidsInCar'),
      description: t('dontLeaveKidsInCarDesc'),
      color: 'from-red-500 to-red-600'
    },
    {
      id: 2,
      icon: Zap,
      title: t('dontDrinkAlcohol'),
      description: t('dontDrinkAlcoholDesc'),
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 3,
      icon: Sun,
      title: t('dontWearDarkClothes'),
      description: t('dontWearDarkClothesDesc'),
      color: 'from-gray-500 to-gray-600'
    },
    {
      id: 4,
      icon: Clock,
      title: t('dontExerciseOutdoors'),
      description: t('dontExerciseOutdoorsDesc'),
      color: 'from-red-600 to-red-700'
    },
    {
      id: 5,
      icon: Eye,
      title: t('dontIgnoreSymptoms'),
      description: t('dontIgnoreSymptomsDesc'),
      color: 'from-red-700 to-red-800'
    },
    {
      id: 6,
      icon: Users,
      title: t('dontLeaveVulnerableAlone'),
      description: t('dontLeaveVulnerableAloneDesc'),
      color: 'from-red-800 to-red-900'
    }
  ]
})

// Awareness videos data
const getAwarenessVideos = (t) => [
  {
    id: 1,
    title: t('videoHeatExhaustion'),
    description: t('videoHeatExhaustionDesc'),
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', // Placeholder
    duration: '3:45',
    category: 'safety'
  },
  {
    id: 2,
    title: t('videoHydrationTips'),
    description: t('videoHydrationTipsDesc'),
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', // Placeholder
    duration: '2:30',
    category: 'health'
  },
  {
    id: 3,
    title: t('videoEmergencyResponse'),
    description: t('videoEmergencyResponseDesc'),
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', // Placeholder
    duration: '4:15',
    category: 'emergency'
  },
  {
    id: 4,
    title: t('videoShelterGuidance'),
    description: t('videoShelterGuidanceDesc'),
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg', // Placeholder
    duration: '3:20',
    category: 'shelter'
  }
]

// Infographic data
const getInfographics = (t) => [
  {
    id: 1,
    title: t('infographicHeatIndex'),
    description: t('infographicHeatIndexDesc'),
    icon: Thermometer,
    color: 'from-orange-500 to-red-500',
    data: [
      { label: t('safe'), value: '26-32°C', color: 'text-green-600' },
      { label: t('caution'), value: '32-41°C', color: 'text-yellow-600' },
      { label: t('extremeCaution'), value: '41-54°C', color: 'text-orange-600' },
      { label: t('danger'), value: '54°C+', color: 'text-red-600' }
    ]
  },
  {
    id: 2,
    title: t('infographicSymptoms'),
    description: t('infographicSymptomsDesc'),
    icon: AlertTriangle,
    color: 'from-red-500 to-pink-500',
    data: [
      { label: t('mild'), value: t('thirst'), color: 'text-yellow-600' },
      { label: t('moderate'), value: t('dizziness'), color: 'text-orange-600' },
      { label: t('severe'), value: t('confusion'), color: 'text-red-600' },
      { label: t('critical'), value: t('unconsciousness'), color: 'text-red-800' }
    ]
  },
  {
    id: 3,
    title: t('infographicPrevention'),
    description: t('infographicPreventionDesc'),
    icon: Shield,
    color: 'from-green-500 to-blue-500',
    data: [
      { label: t('hydration'), value: '2-3L/day', color: 'text-blue-600' },
      { label: t('shade'), value: t('seekShade'), color: 'text-green-600' },
      { label: t('clothing'), value: t('lightColors'), color: 'text-yellow-600' },
      { label: t('timing'), value: '6-10 AM', color: 'text-purple-600' }
    ]
  }
]

export default function PrecautionAwareness() {
  const { t } = useTranslation()
  const [activeVideo, setActiveVideo] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [activeTab, setActiveTab] = useState('dos')

  const dosAndDonts = getDosAndDonts(t)
  const awarenessVideos = getAwarenessVideos(t)
  const infographics = getInfographics(t)

  const handleVideoPlay = (videoId) => {
    setActiveVideo(videoId)
    setIsPlaying(true)
  }

  const handleVideoPause = () => {
    setIsPlaying(false)
  }

  const handleVideoStop = () => {
    setActiveVideo(null)
    setIsPlaying(false)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          🛡️ {t('precautionAwareness')}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('precautionAwarenessDesc')}
        </p>
      </motion.div>

      {/* DOs and DONTs Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {t('dosAndDonts')}
          </h3>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('dos')}
                className={`px-6 py-3 rounded-md font-semibold transition-all ${
                  activeTab === 'dos'
                    ? 'bg-green-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <CheckCircle className="w-5 h-5 inline mr-2" />
                {t('dos')}
              </button>
              <button
                onClick={() => setActiveTab('donts')}
                className={`px-6 py-3 rounded-md font-semibold transition-all ${
                  activeTab === 'donts'
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <XCircle className="w-5 h-5 inline mr-2" />
                {t('donts')}
              </button>
            </div>
          </div>

          {/* DOs/DONTs Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {(activeTab === 'dos' ? dosAndDonts.dos : dosAndDonts.donts).map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`bg-gradient-to-br ${item.color} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all`}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-white/90 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Infographics Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            📊 {t('infographics')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {infographics.map((infographic, index) => (
              <motion.div
                key={infographic.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${infographic.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <infographic.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    {infographic.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {infographic.description}
                  </p>
                </div>
                
                <div className="space-y-3">
                  {infographic.data.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-center py-2 px-3 bg-white rounded-lg border border-gray-100">
                      <span className="text-sm font-medium text-gray-700">
                        {item.label}
                      </span>
                      <span className={`text-sm font-bold ${item.color}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Awareness Videos Section */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            🎥 {t('awarenessVideos')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awarenessVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-4 border border-gray-200 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => handleVideoPlay(video.id)}
              >
                <div className="relative mb-4">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/90 text-gray-800 p-3 rounded-full"
                    >
                      {activeVideo === video.id && isPlaying ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6" />
                      )}
                    </motion.button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-800 mb-2 text-sm leading-tight">
                    {video.title}
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={handleVideoStop}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  {awarenessVideos.find(v => v.id === activeVideo)?.title}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={handleVideoStop}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
              
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8" />
                  </div>
                  <p className="text-lg font-semibold mb-2">
                    {isPlaying ? t('videoPlaying') : t('videoPaused')}
                  </p>
                  <p className="text-sm text-gray-300">
                    {t('videoPlaceholder')}
                  </p>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? t('pause') : t('play')}
                  </button>
                  <button
                    onClick={handleVideoStop}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    {t('stop')}
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  {awarenessVideos.find(v => v.id === activeVideo)?.duration}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
