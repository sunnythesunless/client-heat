import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { StandaloneSearchBox, useLoadScript } from '@react-google-maps/api'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../context/ThemeContext'
import { CompactLanguageSelector } from './LanguageSelector'
import { useTranslation } from 'react-i18next'

const navItems = [
  { to: '/home', labelKey: 'home' },
  { to: '/problem', labelKey: 'problem' },
]

export default function Navbar() {
  const [query, setQuery] = useState('')
  const [searchBox, setSearchBox] = useState(null)
  const navigate = useNavigate()
  const { isLoaded } = useLoadScript({ googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '', libraries: ['places'] })
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-soft flex items-center justify-center">
              <span className="text-white text-sm">🛡️</span>
            </div>
            <span className="font-semibold text-lg text-slate-900 dark:text-white">The Sentinels</span>
          </Link>
          <nav className="hidden md:flex items-center gap-5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
            <NavLink to="/alerts" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('alerts')}</NavLink>
            <NavLink to="/shelters" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('shelters')}</NavLink>
            <NavLink to="/tips" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('tips')}</NavLink>
            <NavLink to="/heatmap" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('heatmap')}</NavLink>
            <NavLink to="/precaution" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('precaution')}</NavLink>
            <NavLink to="/reporting" className={({ isActive }) => `text-sm px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>{t('reporting')}</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            {/* Search box - hidden on smaller screens to make room for essential components */}
            <div className="hidden lg:flex items-center gap-0 rounded-full bg-transparent dark:bg-transparent shadow-none border-0 overflow-hidden max-w-sm">
              {isLoaded ? (
                <StandaloneSearchBox onLoad={setSearchBox} onPlacesChanged={() => {
                  const place = searchBox?.getPlaces?.()?.[0]
                  const name = place?.name || place?.formatted_address
                  if (name) navigate(`/results?city=${encodeURIComponent(name)}`)
                }}>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('searchCity')}
                    className="w-48 bg-white dark:bg-slate-800 px-4 py-2 text-sm outline-none text-slate-700 dark:text-white rounded-l-full border border-slate-100 dark:border-slate-700"
                  />
                </StandaloneSearchBox>
              ) : (
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('searchCity')}
                  className="w-48 bg-white dark:bg-slate-800 px-4 py-2 text-sm outline-none text-slate-700 dark:text-white rounded-l-full border border-slate-100 dark:border-slate-700"
                />
              )}
              <button
                className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm rounded-r-full border border-brand-600"
                onClick={() => {
                  const name = searchBox?.getPlaces?.()?.[0]?.name || query
                  if (name) navigate(`/results?city=${encodeURIComponent(name)}`)
                }}
              >
                {t('search')}
              </button>
            </div>
            
            {/* Dark mode toggle - Always visible */}
            <button
              className="text-slate-700 dark:text-slate-200 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 flex-shrink-0 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? '🌙' : '☀️'}
            </button>
            
            {/* Language selector - Always visible */}
            <div className="flex-shrink-0">
              <CompactLanguageSelector />
            </div>
            
            {/* User authentication menu - Always visible */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {!user ? (
                <>
                  <Link to="/login" className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap">{t('login')}</Link>
                  <Link to="/signup" className="btn-primary px-3 py-2 text-sm whitespace-nowrap">{t('signup')}</Link>
                </>
              ) : (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="hidden sm:block px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap">{t('admin')}</Link>
                  )}
                  <Link to="/profile" className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap">{t('profile')}</Link>
                  <button onClick={logout} className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap">{t('logout')}</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}


