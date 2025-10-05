import React, { createContext, useContext, useState, useEffect } from 'react'

const AccessibilityContext = createContext()

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider')
  }
  return context
}

export const AccessibilityProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    // Load from localStorage or use defaults
    const saved = localStorage.getItem('accessibility_settings')
    return saved ? JSON.parse(saved) : {
      highContrast: false,
      largeFonts: false,
      voiceReadout: false,
      reducedMotion: false,
      screenReader: false
    }
  })

  const [isSpeaking, setIsSpeaking] = useState(false)
  const [speechSynthesis, setSpeechSynthesis] = useState(null)

  useEffect(() => {
    // Save to localStorage whenever settings change
    localStorage.setItem('accessibility_settings', JSON.stringify(settings))
    
    // Apply CSS classes to document
    const body = document.body
    if (settings.highContrast) {
      body.classList.add('high-contrast')
    } else {
      body.classList.remove('high-contrast')
    }
    
    if (settings.largeFonts) {
      body.classList.add('large-fonts')
    } else {
      body.classList.remove('large-fonts')
    }
    
    if (settings.reducedMotion) {
      body.classList.add('reduced-motion')
    } else {
      body.classList.remove('reduced-motion')
    }
  }, [settings])

  useEffect(() => {
    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis)
    }
  }, [])

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const speak = (text, options = {}) => {
    if (!speechSynthesis || !settings.voiceReadout) return

    // Cancel any ongoing speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    
    // Configure speech options
    utterance.rate = options.rate || 0.8
    utterance.pitch = options.pitch || 1
    utterance.volume = options.volume || 0.8
    
    // Try to use a more natural voice
    const voices = speechSynthesis.getVoices()
    const preferredVoice = voices.find(voice => 
      voice.lang.startsWith('en') && voice.name.includes('Google')
    ) || voices.find(voice => voice.lang.startsWith('en'))
    
    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)

    speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    if (speechSynthesis) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const announce = (message, priority = 'polite') => {
    // Create or update aria-live region for screen readers
    let liveRegion = document.getElementById('aria-live-region')
    if (!liveRegion) {
      liveRegion = document.createElement('div')
      liveRegion.id = 'aria-live-region'
      liveRegion.setAttribute('aria-live', priority)
      liveRegion.setAttribute('aria-atomic', 'true')
      liveRegion.className = 'sr-only'
      document.body.appendChild(liveRegion)
    }
    
    liveRegion.textContent = message
    
    // Also speak if voice readout is enabled
    if (settings.voiceReadout) {
      speak(message)
    }
  }

  const toggleHighContrast = () => {
    updateSetting('highContrast', !settings.highContrast)
    announce(`High contrast mode ${!settings.highContrast ? 'enabled' : 'disabled'}`)
  }

  const toggleLargeFonts = () => {
    updateSetting('largeFonts', !settings.largeFonts)
    announce(`Large fonts ${!settings.largeFonts ? 'enabled' : 'disabled'}`)
  }

  const toggleVoiceReadout = () => {
    updateSetting('voiceReadout', !settings.voiceReadout)
    announce(`Voice readout ${!settings.voiceReadout ? 'enabled' : 'disabled'}`)
  }

  const toggleReducedMotion = () => {
    updateSetting('reducedMotion', !settings.reducedMotion)
    announce(`Reduced motion ${!settings.reducedMotion ? 'enabled' : 'disabled'}`)
  }

  const value = {
    settings,
    isSpeaking,
    updateSetting,
    speak,
    stopSpeaking,
    announce,
    toggleHighContrast,
    toggleLargeFonts,
    toggleVoiceReadout,
    toggleReducedMotion
  }

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  )
}
