import { getAllAlerts, seedIfEmpty } from '../services/alerts'
import { useEffect, useState } from 'react'

export default function Alerts() {
  const [items, setItems] = useState([])
  useEffect(() => {
    seedIfEmpty()
    setItems(getAllAlerts())
  }, [])
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Alerts</h1>
      <div className="space-y-3">
        {items.map((a) => (
          <div key={a.id} className="card-soft p-4 flex items-center justify-between">
            <div>
              <div className="font-medium">{a.city}</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">{a.message}</div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs ${a.level === 'High' ? 'bg-red-100 text-red-700' : a.level === 'Moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{a.level}</span>
          </div>
        ))}
      </div>
    </div>
  )
}


