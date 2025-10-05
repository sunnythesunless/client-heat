import { allShelters, cityToShelters } from '../data/shelters'
import { haversineKm } from '../utils/geo'
import axios from 'axios'

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

// Create axios instance with default config (for future backend integration)
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// })

// Authentication API functions
export const authAPI = {
  // Login with phone number
  async login(phone) {
    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, this would be:
      // const response = await api.post('/auth/login', { phone })
      // return response.data
      
      // Mock response for demo
      return {
        success: true,
        user: {
          id: crypto.randomUUID(),
          fullName: 'User',
          phone,
          city: 'Mumbai',
          role: 'user',
          subscribedToSms: true,
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        }
      }
    } catch {
      throw new Error('Login failed. Please try again.')
    }
  },

  // Signup new user
  async signup(userData) {
    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, this would be:
      // const response = await api.post('/auth/signup', userData)
      // return response.data
      
      // Mock response for demo
      return {
        success: true,
        user: {
          id: crypto.randomUUID(),
          ...userData,
          subscribedToSms: true,
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        }
      }
    } catch {
      throw new Error('Signup failed. Please try again.')
    }
  },

  // Forgot password
  async forgotPassword() {
    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, this would be:
      // const response = await api.post('/auth/forgot-password', { phone })
      // return response.data
      
      return {
        success: true,
        message: 'Password reset instructions sent to your phone'
      }
    } catch {
      throw new Error('Password reset failed. Please try again.')
    }
  },

  // Update user profile
  async updateProfile(userId, updates) {
    try {
      // For demo purposes, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, this would be:
      // const response = await api.put(`/auth/profile/${userId}`, updates)
      // return response.data
      
      return {
        success: true,
        user: {
          ...updates,
          updatedAt: new Date().toISOString(),
        }
      }
    } catch {
      throw new Error('Profile update failed. Please try again.')
    }
  }
}

// Weather API functions
export async function fetchWeatherByCity(city) {
  // Placeholder: integrate OpenWeatherMap later
  // For now, return mock
  return {
    city,
    current: { tempC: 39, humidity: 35, windKph: 10 },
    forecast: Array.from({ length: 7 }).map((_, i) => ({ day: i + 1, tempC: 36 + Math.max(0, 3 - i) })),
  }
}

// Shelter API functions
export async function fetchSheltersByCity(city) {
  if (!city) return []
  try {
    // Prefer the documented path using colon
    let response
    try {
      response = await axios.get(`/api/shelters/city:${encodeURIComponent(city)}`)
    } catch {
      // Fallback to slash variant if the backend/router expects it
      response = await axios.get(`/api/shelters/city/${encodeURIComponent(city)}`)
    }
    const data = response?.data
    const list = Array.isArray(data) ? data : (Array.isArray(data?.shelters) ? data.shelters : [])
    if (list && list.length) return list
  } catch {
    // ignore and fallback to local dataset
  }
  // Local fallback with fuzzy city matching (e.g., "Delhi" -> "New Delhi")
  const target = city.trim().toLowerCase()
  let matchedKey = Object.keys(cityToShelters).find(k => k.toLowerCase() === target) ||
                   Object.keys(cityToShelters).find(k => k.toLowerCase().includes(target) || target.includes(k.toLowerCase()))

  // If still nothing, try any allShelters entries whose city matches partially
  if (!matchedKey) {
    const fuzzyFromAll = allShelters.filter(s =>
      (s.city || '').toLowerCase() === target ||
      (s.city || '').toLowerCase().includes(target) ||
      target.includes((s.city || '').toLowerCase())
    )
    if (fuzzyFromAll.length) {
      return fuzzyFromAll.map(s => ({ ...s, city: s.city }))
    }
  }

  const local = matchedKey ? (cityToShelters[matchedKey] || []) : (cityToShelters[city] || [])
  return local.map((s) => ({ ...s, city: matchedKey || city }))
}

export async function fetchNearestShelters(lat, lng, limit = 3) {
  const withDist = allShelters.map((s) => ({
    ...s,
    distanceKm: haversineKm(lat, lng, s.lat, s.lng),
  }))
  return withDist.sort((a,b)=>a.distanceKm - b.distanceKm).slice(0, limit)
}


