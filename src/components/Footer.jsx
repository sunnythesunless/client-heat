import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  
  return (
    <footer className="mt-16 border-t border-slate-100 bg-white dark:bg-gray-900 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">The Sentinels</h3>
          <p className="text-sm text-slate-600 dark:text-gray-300 mt-2">Life-saving heatwave assistance for India.</p>
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-900 dark:text-white">Helplines</h4>
          <ul className="mt-2 text-sm text-slate-600 dark:text-gray-300 space-y-1">
            <li>National Emergency: 112</li>
            <li>Ambulance: 108</li>
            <li>Fire: 101</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-900 dark:text-white">Resources</h4>
          <ul className="mt-2 text-sm text-slate-600 dark:text-gray-300 space-y-1">
            <li><a className="hover:underline" href="https://mausam.imd.gov.in" target="_blank">IMD Weather</a></li>
            <li><a className="hover:underline" href="https://ndma.gov.in" target="_blank">NDMA</a></li>
            <li><a className="hover:underline" href="https://www.who.int/health-topics/heatwaves" target="_blank">WHO Heatwaves</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-900 dark:text-white">{t('contacts')}</h4>
          <ul className="mt-2 text-sm text-slate-600 dark:text-gray-300 space-y-1">
            <li>Ambulance: <a href="tel:108" className="hover:underline font-medium">108</a></li>
            <li>Disaster Helpline: <a href="tel:1070" className="hover:underline font-medium">1070</a></li>
            <li>Municipal Helpline: <a href="tel:155303" className="hover:underline font-medium">155303</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 dark:text-gray-400 py-6">© {new Date().getFullYear()} The Sentinels</div>
    </footer>
  )
}


