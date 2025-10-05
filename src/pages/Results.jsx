import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
// Google Maps removed; using Windy embed instead
import { fetchNearestShelters, fetchSheltersByCity } from '../services/api'
import { googleDirectionsLink } from '../utils/geo'

function useQuery() {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search), [search])
}

function useGeocode(city) {
  const [res, setRes] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  useEffect(() => {
    if (!city) return
    setLoading(true)
    setError(null)
    axios
      .get('https://geocoding-api.open-meteo.com/v1/search', { params: { name: city, count: 1, language: 'en', format: 'json' } })
      .then((r) => setRes(r.data?.results?.[0] || null))
      .catch((e) => setError(e?.message || 'Failed'))
      .finally(() => setLoading(false))
  }, [city])
  return { res, loading, error }
}

function useWeather(lat, lon) {
  const [data, setData] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  useEffect(() => {
    if (lat == null || lon == null) return
    setLoading(true)
    setError(null)
    const owmKey = import.meta.env.VITE_OPENWEATHER_API_KEY
    const fetchOpenMeteo = async () => {
      const r = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lon,
          current: ['temperature_2m', 'relative_humidity_2m', 'precipitation', 'wind_speed_10m'].join(','),
          hourly: 'temperature_2m',
          timezone: 'auto',
        },
      })
      const cur = r.data?.current || {}
      setData({
        temp: cur.temperature_2m,
        humidity: cur.relative_humidity_2m,
        precipitation: cur.precipitation,
        wind: cur.wind_speed_10m,
        source: 'Open‑Meteo',
      })
      const hours = r.data?.hourly || {}
      setForecast({ times: hours.time?.slice(0, 12) || [], temps: hours.temperature_2m?.slice(0, 12) || [] })
    }
    const fetchOWM = async () => {
      const [cur, onecall] = await Promise.all([
        axios.get('https://api.openweathermap.org/data/2.5/weather', { params: { lat, lon, appid: owmKey, units: 'metric' } }),
        axios.get('https://api.openweathermap.org/data/2.5/forecast', { params: { lat, lon, appid: owmKey, units: 'metric' } }),
      ])
      setData({
        temp: cur.data?.main?.temp,
        humidity: cur.data?.main?.humidity,
        precipitation: cur.data?.rain?.['1h'] ?? 0,
        wind: cur.data?.wind?.speed,
        source: 'OpenWeatherMap',
      })
      const temps = (onecall.data?.list || []).slice(0, 12).map((x) => x.main?.temp)
      const times = (onecall.data?.list || []).slice(0, 12).map((x) => x.dt_txt)
      setForecast({ times, temps })
    }
    ;(async () => {
      try {
        if (owmKey) await fetchOWM()
        else await fetchOpenMeteo()
      } catch {
        await fetchOpenMeteo()
      } finally {
        setLoading(false)
      }
    })()
  }, [lat, lon])
  return { data, forecast, loading, error }
}

export default function Results() {
  const q = useQuery()
  const navigate = useNavigate()
  const city = q.get('city') || ''
  const qLat = q.get('lat')
  const qLon = q.get('lon')
  const hasCoords = qLat != null && qLon != null
  const { res: geo } = useGeocode(hasCoords ? '' : city)
  const lat = hasCoords ? Number(qLat) : geo?.latitude
  const lon = hasCoords ? Number(qLon) : geo?.longitude
  const { data: weather, forecast } = useWeather(lat, lon)
  const [displayCity, setDisplayCity] = useState(city)
  // Google script no longer needed

  const [mapCenter, setMapCenter] = useState(null)
  const [overlay, setOverlay] = useState('wind') // wind | temp | rain
  const [shelters, setShelters] = useState([])

  useEffect(() => {
    if (lat != null && lon != null) setMapCenter({ lat, lng: lon })
  }, [lat, lon])

  // Reverse geocode to show human-friendly city name when coords are provided
  useEffect(() => {
    if (!hasCoords || lat == null || lon == null) { setDisplayCity(city); return }
    axios
      .get('https://geocoding-api.open-meteo.com/v1/reverse', { params: { latitude: lat, longitude: lon, language: 'en' } })
      .then((r) => {
        const name = r.data?.results?.[0]?.name
        if (name) setDisplayCity(name)
      })
      .catch(() => setDisplayCity(city || 'Location'))
  }, [hasCoords, lat, lon, city])

  useEffect(() => {
    if (lat == null || lon == null) return
    ;(async () => {
      const preferCity = city || displayCity || ''
      const list = preferCity ? await fetchSheltersByCity(preferCity) : []
      if (list.length) {
        const sorted = list
          .map((s) => ({ ...s, distanceKm: Math.hypot((s.lat - lat), (s.lng - lon)) * 111 }))
          .sort((a,b)=>a.distanceKm - b.distanceKm)
        setShelters(sorted)
        // setNearest(sorted[0] || null)
      } else {
        const list2 = await fetchNearestShelters(lat, lon, 3)
        setShelters(list2)
        // setNearest(list2[0] || null)
      }
    })()
  }, [lat, lon, city, displayCity])

  // Nearby search via Google removed; could be added via civic datasets if available

  const [cityImg, setCityImg] = useState('')
  const placeholderImg = 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1600&auto=format&fit=crop'
  useEffect(() => {
    const key = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
    const fallback = (displayCity || city)
      ? `https://source.unsplash.com/1600x900/?${encodeURIComponent(displayCity || city)},india,city`
      : placeholderImg
    if (!(displayCity || city)) { setCityImg(fallback); return }
    if (!key) { setCityImg(fallback); return }
    axios.get('https://api.unsplash.com/search/photos', {
      params: { query: `${displayCity || city} india city`, per_page: 1, orientation: 'landscape', client_id: key },
    }).then(r => {
      const url = r.data?.results?.[0]?.urls?.regular
      setCityImg(url || fallback)
    }).catch(() => setCityImg(fallback))
  }, [city, displayCity])

  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{displayCity || city || 'Location'}</h1>
        <div className="mt-4 rounded-2xl shadow-soft overflow-hidden">
          <div className="relative h-56 sm:h-80 w-full">
            <img
              src={cityImg}
              alt={displayCity || city}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = placeholderImg }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/10" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="card-soft p-6">
            <h2 className="font-semibold text-slate-900 dark:text-white">Current Weather</h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-4 shadow-soft">
                <p className="text-xs text-slate-500 dark:text-slate-400">Temperature</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{weather?.temp ?? '—'}°C</p>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-4 shadow-soft">
                <p className="text-xs text-slate-500 dark:text-slate-400">Precipitation</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{weather?.precipitation ?? '—'} mm</p>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-4 shadow-soft">
                <p className="text-xs text-slate-500 dark:text-slate-400">Humidity</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{weather?.humidity ?? '—'}%</p>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-4 shadow-soft">
                <p className="text-xs text-slate-500 dark:text-slate-400">Wind</p>
                <p className="text-xl font-semibold text-slate-900 dark:text-white">{weather?.wind ?? '—'} m/s</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Source: {weather?.source || '—'}</p>
          </div>

          <div className="card-soft p-6">
            <h2 className="font-semibold text-slate-900 dark:text-white">Nearby Shelters</h2>
            <div className="mt-4 space-y-3">
              {shelters.map((s) => (
                <div key={s.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 p-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-slate-500">{s.address}</div>
                    <div className="text-xs text-slate-500">{s.distanceKm?.toFixed(2)} km away</div>
                  </div>
                  {mapCenter && (
                    <a
                      className="btn-primary"
                      href={googleDirectionsLink({ lat, lng: lon }, { lat: s.lat, lng: s.lng }, 'walking')}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get Directions
                    </a>
                  )}
                </div>
              ))}
              {!shelters.length && <div className="text-sm text-slate-600">No shelters found nearby.</div>}
            </div>
          </div>

          <div className="card-soft p-6">
            <h2 className="font-semibold text-slate-900">Upcoming Temperatures</h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-center">
              {(forecast?.times || []).map((t, i) => (
                <div key={t + i} className="p-3 rounded-xl bg-white/70 border border-slate-100">
                  <p className="text-xs text-slate-500 truncate">{String(t).slice(11, 16)}</p>
                  <p className="text-lg font-semibold">{forecast?.temps?.[i] ?? '—'}°</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-soft p-6">
            <h2 className="font-semibold text-slate-900">Precautions</h2>
            <ul className="mt-3 grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
              <li className="card-soft p-3">Drink water frequently; avoid alcohol/caffeine</li>
              <li className="card-soft p-3">Stay in shade; use hats/umbrellas</li>
              <li className="card-soft p-3">Check on elderly, kids, outdoor workers</li>
              <li className="card-soft p-3">Call 108/112 for heat emergencies</li>
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-soft p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-semibold text-slate-900 dark:text-white">Weather Layers</h3>
              <div className="flex items-center gap-2">
                <button className={`px-3 py-1.5 rounded-lg text-sm border ${overlay==='wind' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-white border-slate-200 dark:border-slate-700'}`} onClick={() => setOverlay('wind')}>Wind</button>
                <button className={`px-3 py-1.5 rounded-lg text-sm border ${overlay==='temp' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-white border-slate-200 dark:border-slate-700'}`} onClick={() => setOverlay('temp')}>Temperature</button>
                <button className={`px-3 py-1.5 rounded-lg text-sm border ${overlay==='rain' ? 'bg-brand-600 text-white border-brand-600' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-white border-slate-200 dark:border-slate-700'}`} onClick={() => setOverlay('rain')}>Rain</button>
              </div>
            </div>
            {mapCenter ? (
              <iframe
                title="windy"
                className="w-full h-[360px] rounded-xl border-0"
                src={`https://embed.windy.com/embed2.html?lat=${mapCenter.lat}&lon=${mapCenter.lng}&detailLat=${mapCenter.lat}&detailLon=${mapCenter.lng}&zoom=8&level=surface&overlay=${overlay}&menu=&message=true&type=map&location=coordinates&detail=true&metricWind=default&metricTemp=default&radarRange=-1`}
                loading="lazy"
              />
            ) : (
              <div className="h-[360px] flex items-center justify-center text-slate-600">Loading map…</div>
            )}
          </div>
          <button className="btn-primary w-full" onClick={() => navigate(-1)}>Back</button>
        </div>
      </section>
    </div>
  )
}


