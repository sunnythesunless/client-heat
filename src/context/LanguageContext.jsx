import React, { createContext, useContext, useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation()
  const [currentLanguage, setCurrentLanguage] = useState('en')

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳', nativeName: 'हिंदी' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳', nativeName: 'தமிழ்' }
  ]

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en'
    setCurrentLanguage(savedLanguage)
    i18n.changeLanguage(savedLanguage)
  }, [i18n])

  const changeLanguage = (languageCode) => {
    setCurrentLanguage(languageCode)
    i18n.changeLanguage(languageCode)
    localStorage.setItem('selectedLanguage', languageCode)
  }

  const value = {
    currentLanguage,
    changeLanguage,
    languages,
    t: i18n.t // Direct access to translation function
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
