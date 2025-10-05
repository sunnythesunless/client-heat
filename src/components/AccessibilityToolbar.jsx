import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Accessibility, 
  Eye, 
  Type, 
  Volume2, 
  VolumeX, 
  Zap, 
  Settings, 
  ChevronUp, 
  ChevronDown,
  Monitor,
  Smartphone,
  Headphones,
  Mic,
  MicOff
} from 'lucide-react'
import { useAccessibility } from '../context/AccessibilityContext'

export default function AccessibilityToolbar() {
  const {
    settings,
    isSpeaking,
    toggleHighContrast,
    toggleLargeFonts,
    toggleVoiceReadout,
    toggleReducedMotion,
    stopSpeaking,
    announce
  } = useAccessibility()

  const [isExpanded, setIsExpanded] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleToggle = (toggleFunction, settingName) => {
    toggleFunction()
    announce(`${settingName} ${settings[settingName] ? 'disabled' : 'enabled'}`)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Main Accessibility Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsExpanded(!isExpanded)
          announce(isExpanded ? 'Accessibility toolbar collapsed' : 'Accessibility toolbar expanded')
        }}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all ${
          settings.highContrast 
            ? 'bg-yellow-500 text-black border-2 border-black' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
        aria-label="Accessibility settings"
      >
        <Accessibility className="w-6 h-6" />
      </motion.button>

      {/* Expanded Toolbar */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className={`absolute bottom-16 right-0 bg-white rounded-xl shadow-xl border-2 p-4 min-w-80 ${
              settings.highContrast ? 'border-black' : 'border-gray-200'
            }`}
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className={`font-semibold ${settings.largeFonts ? 'text-lg' : 'text-base'}`}>
                  Accessibility Settings
                </h3>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="p-1 hover:bg-gray-100 rounded"
                  aria-label="Toggle advanced settings"
                >
                  <Settings className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Access Toggles */}
              <div className="grid grid-cols-2 gap-3">
                {/* High Contrast */}
                <button
                  onClick={() => handleToggle(toggleHighContrast, 'highContrast')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    settings.highContrast
                      ? 'bg-yellow-100 border-yellow-500 text-yellow-800'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  aria-pressed={settings.highContrast}
                >
                  <Eye className="w-4 h-4" />
                  <span className={`text-sm font-medium ${settings.largeFonts ? 'text-base' : ''}`}>
                    High Contrast
                  </span>
                </button>

                {/* Large Fonts */}
                <button
                  onClick={() => handleToggle(toggleLargeFonts, 'largeFonts')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    settings.largeFonts
                      ? 'bg-blue-100 border-blue-500 text-blue-800'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  aria-pressed={settings.largeFonts}
                >
                  <Type className="w-4 h-4" />
                  <span className={`text-sm font-medium ${settings.largeFonts ? 'text-base' : ''}`}>
                    Large Fonts
                  </span>
                </button>

                {/* Voice Readout */}
                <button
                  onClick={() => handleToggle(toggleVoiceReadout, 'voiceReadout')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    settings.voiceReadout
                      ? 'bg-green-100 border-green-500 text-green-800'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  aria-pressed={settings.voiceReadout}
                >
                  {isSpeaking ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span className={`text-sm font-medium ${settings.largeFonts ? 'text-base' : ''}`}>
                    Voice Readout
                  </span>
                </button>

                {/* Reduced Motion */}
                <button
                  onClick={() => handleToggle(toggleReducedMotion, 'reducedMotion')}
                  className={`flex items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                    settings.reducedMotion
                      ? 'bg-purple-100 border-purple-500 text-purple-800'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                  aria-pressed={settings.reducedMotion}
                >
                  <Zap className="w-4 h-4" />
                  <span className={`text-sm font-medium ${settings.largeFonts ? 'text-base' : ''}`}>
                    Reduced Motion
                  </span>
                </button>
              </div>

              {/* Stop Speaking Button */}
              {isSpeaking && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => {
                    stopSpeaking()
                    announce('Speech stopped')
                  }}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-red-100 border-2 border-red-500 text-red-800 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <MicOff className="w-4 h-4" />
                  <span className={`font-medium ${settings.largeFonts ? 'text-base' : 'text-sm'}`}>
                    Stop Speaking
                  </span>
                </motion.button>
              )}

              {/* Advanced Settings */}
              <AnimatePresence>
                {showAdvanced && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t pt-4 space-y-3"
                  >
                    <h4 className={`font-medium text-gray-700 ${settings.largeFonts ? 'text-lg' : 'text-sm'}`}>
                      Advanced Options
                    </h4>
                    
                    {/* Screen Reader Support */}
                    <div className="flex items-center justify-between">
                      <span className={`text-gray-600 ${settings.largeFonts ? 'text-base' : 'text-sm'}`}>
                        Screen Reader Support
                      </span>
                      <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Enabled</span>
                      </div>
                    </div>

                    {/* Keyboard Navigation */}
                    <div className="flex items-center justify-between">
                      <span className={`text-gray-600 ${settings.largeFonts ? 'text-base' : 'text-sm'}`}>
                        Keyboard Navigation
                      </span>
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Enabled</span>
                      </div>
                    </div>

                    {/* Voice Commands */}
                    <div className="flex items-center justify-between">
                      <span className={`text-gray-600 ${settings.largeFonts ? 'text-base' : 'text-sm'}`}>
                        Voice Commands
                      </span>
                      <div className="flex items-center gap-2">
                        <Headphones className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-500">Available</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Help Text */}
              <div className={`text-xs text-gray-500 border-t pt-3 ${settings.largeFonts ? 'text-sm' : ''}`}>
                <p>Use these settings to customize your experience. All changes are saved automatically.</p>
                <p className="mt-1">
                  <strong>Tip:</strong> Press Tab to navigate, Enter to activate, and Escape to close.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapse Button */}
      {isExpanded && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => {
            setIsExpanded(false)
            announce('Accessibility toolbar collapsed')
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-gray-500 text-white rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
          aria-label="Collapse accessibility toolbar"
        >
          <ChevronDown className="w-3 h-3" />
        </motion.button>
      )}
    </div>
  )
}
