import React from 'react'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = ({ className = '', showText = false }) => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg border 
        border-slate-200 dark:border-slate-700 
        text-slate-700 dark:text-slate-200 
        hover:bg-slate-100 dark:hover:bg-slate-800 
        transition-colors duration-200 
        ${className}
      `}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <span className="text-lg">{isDark ? '🌙' : '☀️'}</span>
      {showText && (
        <span className="text-sm font-medium">
          {isDark ? 'Dark' : 'Light'} Mode
        </span>
      )}
    </button>
  )
}

export default ThemeToggle