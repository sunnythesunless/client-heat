import { getItem, setItem } from './storage'

const ALERTS_KEY = 'sentinels_alerts_v1'

function readAll() {
  return getItem(ALERTS_KEY) || []
}

function writeAll(alerts) {
  setItem(ALERTS_KEY, alerts)
}

export function seedIfEmpty() {
  const cur = readAll()
  if (cur.length) return
  writeAll([
    { id: crypto.randomUUID(), city: 'New Delhi', level: 'High', message: '⚠️ Heatwave warning. Please use nearest cooling center.', createdAt: Date.now() },
    { id: crypto.randomUUID(), city: 'Jaipur', level: 'Moderate', message: 'Hydrate and avoid outdoor work 11AM–4PM.', createdAt: Date.now() },
  ])
}

export function getCityAlerts(city) {
  if (!city) return []
  const all = readAll()
  return all.filter((a) => a.city?.toLowerCase() === city.toLowerCase()).sort((a,b)=>b.createdAt-a.createdAt)
}

export function getAllAlerts() {
  return readAll().sort((a,b)=>b.createdAt-a.createdAt)
}

export function addCityAlert(city, message, level='High') {
  if (!city || !message) return null
  const all = readAll()
  const item = { id: crypto.randomUUID(), city, level, message, createdAt: Date.now() }
  all.push(item)
  writeAll(all)
  return item
}


