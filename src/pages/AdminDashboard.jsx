import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { addCityAlert, getAllAlerts } from '../services/alerts'
import { sendSMSAlert } from '../services/sms'
import { 
  AlertTriangle, 
  MessageSquare, 
  Users, 
  Send, 
  FileText as Template, 
  Target, 
  Clock, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Globe,
  Shield,
  Thermometer,
  Droplet,
  Wind,
  MapPin,
  Calendar,
  Download,
  RefreshCw,
  Eye,
  Filter,
  Search,
  Bell,
  AlertCircle,
  CheckSquare,
  XSquare,
  Zap,
  Heart,
  Phone,
  Mail,
  Smartphone,
  Wifi,
  WifiOff
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts'

// Alert templates for different scenarios
const ALERT_TEMPLATES = [
  {
    id: 'heatwave-warning',
    name: 'Heatwave Warning',
    category: 'Weather',
    template: '⚠️ HEATWAVE ALERT for {city}: Temperature expected to reach {temp}°C. Avoid outdoor activities 11AM-4PM. Use nearest cooling shelter: {shelter}',
    variables: ['city', 'temp', 'shelter']
  },
  {
    id: 'shelter-available',
    name: 'Shelter Available',
    category: 'Shelter',
    template: '🏠 COOLING SHELTER OPEN in {city}: {shelter_name} at {address} has {capacity} capacity. Contact: {phone}',
    variables: ['city', 'shelter_name', 'address', 'capacity', 'phone']
  },
  {
    id: 'safety-tips',
    name: 'Safety Tips',
    category: 'Safety',
    template: '🛡️ STAY SAFE in {city}: Drink water every 15 mins, wear light clothes, avoid direct sun 11AM-4PM. Call 108 for emergencies.',
    variables: ['city']
  },
  {
    id: 'extreme-heat',
    name: 'Extreme Heat Alert',
    category: 'Emergency',
    template: '🚨 EXTREME HEAT ALERT for {city}: Temperature {temp}°C with {humidity}% humidity. IMMEDIATE action required. Seek shelter now!',
    variables: ['city', 'temp', 'humidity']
  },
  {
    id: 'shelter-full',
    name: 'Shelter Capacity Warning',
    category: 'Shelter',
    template: '⚠️ SHELTER UPDATE for {city}: {shelter_name} is {capacity_status}. Alternative: {alt_shelter} at {alt_address}',
    variables: ['city', 'shelter_name', 'capacity_status', 'alt_shelter', 'alt_address']
  }
]

// Target groups for sending alerts
const TARGET_GROUPS = [
  { id: 'all-users', name: 'All Registered Users', description: 'Send to all users in the system' },
  { id: 'city-specific', name: 'City Specific', description: 'Send to users in specific cities' },
  { id: 'high-risk-areas', name: 'High Risk Areas', description: 'Send to users in areas with extreme heat' },
  { id: 'elderly-vulnerable', name: 'Elderly & Vulnerable', description: 'Send to elderly and vulnerable users' }
]

// Mock analytics data
const ANALYTICS_DATA = {
  alertsSent: {
    daily: [
      { date: '2024-01-01', count: 45 },
      { date: '2024-01-02', count: 52 },
      { date: '2024-01-03', count: 38 },
      { date: '2024-01-04', count: 67 },
      { date: '2024-01-05', count: 73 },
      { date: '2024-01-06', count: 89 },
      { date: '2024-01-07', count: 95 }
    ],
    weekly: [
      { week: 'Week 1', alerts: 320, users: 1247 },
      { week: 'Week 2', alerts: 385, users: 1356 },
      { week: 'Week 3', alerts: 412, users: 1423 },
      { week: 'Week 4', alerts: 398, users: 1389 }
    ]
  },
  shelterStats: {
    totalShelters: 156,
    occupiedShelters: 89,
    availableCapacity: 2340,
    totalCapacity: 3200,
    utilizationRate: 73.1
  },
  userReach: {
    totalUsers: 1247,
    activeUsers: 892,
    smsSubscribers: 1156,
    appUsers: 91,
    reachRate: 71.5
  },
  heatwaveTrends: {
    currentTemp: 42.5,
    avgTemp: 38.2,
    maxTemp: 45.8,
    humidity: 65,
    riskLevel: 'High',
    affectedCities: 8,
    trend: 'increasing'
  },
  alertStats: {
    totalSent: 1515,
    successful: 1489,
    failed: 26,
    successRate: 98.3,
    avgResponseTime: 2.3
  },
  cityData: [
    { name: 'Delhi', alerts: 245, users: 312, risk: 'High', temp: 42 },
    { name: 'Mumbai', alerts: 198, users: 267, risk: 'Moderate', temp: 38 },
    { name: 'Chennai', alerts: 156, users: 189, risk: 'High', temp: 41 },
    { name: 'Bangalore', alerts: 134, users: 156, risk: 'Low', temp: 32 },
    { name: 'Hyderabad', alerts: 123, users: 145, risk: 'High', temp: 40 },
    { name: 'Kolkata', alerts: 98, users: 112, risk: 'Moderate', temp: 36 },
    { name: 'Pune', alerts: 87, users: 98, risk: 'Low', temp: 34 },
    { name: 'Jaipur', alerts: 76, users: 89, risk: 'Extreme', temp: 45 }
  ],
  alertTypes: [
    { name: 'Heatwave Warning', value: 45, color: '#ef4444' },
    { name: 'Shelter Available', value: 25, color: '#10b981' },
    { name: 'Safety Tips', value: 15, color: '#3b82f6' },
    { name: 'Extreme Heat', value: 10, color: '#f59e0b' },
    { name: 'Shelter Full', value: 5, color: '#8b5cf6' }
  ]
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [city, setCity] = useState('')
  const [message, setMessage] = useState('')
  const [level, setLevel] = useState('High')
  const [result, setResult] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [targetGroup, setTargetGroup] = useState('all-users')
  const [customMessage, setCustomMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [recentAlerts, setRecentAlerts] = useState([])
  const [showTemplates, setShowTemplates] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('7d')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Load recent alerts on component mount
  useEffect(() => {
    const alerts = getAllAlerts()
    setRecentAlerts(alerts.slice(0, 5)) // Show last 5 alerts
  }, [])

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template.id)
    setMessage(template.template)
    setShowTemplates(false)
  }

  const sendAlert = async (e) => {
    e.preventDefault()
    if (!city || !message) {
      setResult('Please fill in all required fields')
      return
    }

    setIsSending(true)
    setResult('')

    try {
      // Create alert in local storage
      const created = addCityAlert(city, message, level)
      
      if (created) {
        // Simulate SMS sending (in real app, this would call actual SMS service)
        const smsResult = await sendSMSAlert({
          city,
          message,
          level,
          targetGroup,
          templateId: selectedTemplate
        })

        setResult(smsResult.success 
          ? `✅ Alert sent successfully to ${smsResult.recipientCount} users in ${city}` 
          : `❌ Alert created but SMS sending failed: ${smsResult.error}`
        )

        // Update recent alerts
        const alerts = getAllAlerts()
        setRecentAlerts(alerts.slice(0, 5))
        
        // Reset form
        setCity('')
        setMessage('')
        setCustomMessage('')
        setSelectedTemplate('')
      } else {
        setResult('Failed to create alert')
      }
    } catch (error) {
      setResult(`Error: ${error.message}`)
    } finally {
      setIsSending(false)
    }
  }

  const refreshData = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Extreme': return 'text-red-600 bg-red-100'
      case 'High': return 'text-orange-600 bg-orange-100'
      case 'Moderate': return 'text-yellow-600 bg-yellow-100'
      case 'Low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Admin Analytics Dashboard</h1>
              <p className="text-gray-600">Comprehensive analytics and alert management system</p>
            </motion.div>
            
            <div className="flex items-center gap-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="24h">Last 24 Hours</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              
              <button
                onClick={refreshData}
                disabled={isRefreshing}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'alerts', label: 'Alerts', icon: Bell },
              { id: 'shelters', label: 'Shelters', icon: Shield },
              { id: 'users', label: 'Users', icon: Users },
              { id: 'weather', label: 'Weather', icon: Thermometer }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Alerts Sent</p>
                    <p className="text-3xl font-bold text-gray-900">{ANALYTICS_DATA.alertStats.totalSent}</p>
                    <p className="text-sm text-green-600 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      +12.5% from last week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Bell className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Users</p>
                    <p className="text-3xl font-bold text-gray-900">{ANALYTICS_DATA.userReach.totalUsers}</p>
                    <p className="text-sm text-green-600 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      +8.2% from last week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Shelter Utilization</p>
                    <p className="text-3xl font-bold text-gray-900">{ANALYTICS_DATA.shelterStats.utilizationRate}%</p>
                    <p className="text-sm text-orange-600 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      +5.3% from last week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Current Risk Level</p>
                    <p className="text-3xl font-bold text-gray-900">{ANALYTICS_DATA.heatwaveTrends.riskLevel}</p>
                    <p className="text-sm text-red-600 flex items-center gap-1">
                      <Thermometer className="w-4 h-4" />
                      {ANALYTICS_DATA.heatwaveTrends.currentTemp}°C
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Thermometer className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Alerts Trend Chart */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Alerts Sent Trend</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Daily Alerts</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={ANALYTICS_DATA.alertsSent.daily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="count" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Alert Types Distribution */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Alert Types Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={ANALYTICS_DATA.alertTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ANALYTICS_DATA.alertTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {ANALYTICS_DATA.alertTypes.map((type, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }}></div>
                      <span className="text-sm text-gray-600">{type.name}</span>
                      <span className="text-sm font-medium text-gray-900 ml-auto">{type.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* City Performance Table */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">City Performance</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Data
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">City</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Alerts Sent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Users</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Risk Level</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Temperature</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ANALYTICS_DATA.cityData.map((city, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">{city.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-gray-900">{city.alerts}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-600">{city.users}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(city.risk)}`}>
                            {city.risk}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <Thermometer className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-900">{city.temp}°C</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Alert Creation Form */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6 text-blue-500" />
                <h2 className="text-xl font-semibold text-gray-800">Send Alert</h2>
              </div>

              <form onSubmit={sendAlert} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Target Group Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Target className="w-4 h-4 inline mr-2" />
                      Target Group
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={targetGroup} 
                      onChange={(e) => setTargetGroup(e.target.value)}
                    >
                      {TARGET_GROUPS.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.name} - {group.description}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City/Area
                    </label>
                    <input 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      value={city} 
                      onChange={(e) => setCity(e.target.value)} 
                      placeholder="Enter city name (e.g., Mumbai, Delhi, Bangalore)" 
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Alert Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Alert Level
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      value={level} 
                      onChange={(e) => setLevel(e.target.value)}
                    >
                      <option value="Low">🟢 Low - Informational</option>
                      <option value="Moderate">🟡 Moderate - Caution</option>
                      <option value="High">🟠 High - Warning</option>
                      <option value="Critical">🔴 Critical - Emergency</option>
                    </select>
                  </div>

                  {/* Message Template Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Template className="w-4 h-4 inline mr-2" />
                      Message Template
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowTemplates(!showTemplates)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-left focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between"
                      >
                        <span>{selectedTemplate ? ALERT_TEMPLATES.find(t => t.id === selectedTemplate)?.name : 'Select a template or write custom message'}</span>
                        <Template className="w-4 h-4" />
                      </button>
                      
                      {showTemplates && (
                        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                          {ALERT_TEMPLATES.map((template) => (
                            <button
                              key={template.id}
                              type="button"
                              onClick={() => handleTemplateSelect(template)}
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                            >
                              <div className="font-medium text-gray-800">{template.name}</div>
                              <div className="text-sm text-gray-500">{template.category}</div>
                              <div className="text-xs text-gray-400 mt-1 truncate">{template.template}</div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alert Message
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32 resize-none" 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)} 
                    placeholder="Enter your alert message here..." 
                    required
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    Character count: {message.length}/160 (SMS limit)
                  </div>
                </div>

                {/* Send Button */}
                <button 
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${
                    isSending 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl'
                  }`}
                  type="submit"
                  disabled={isSending}
                >
                  {isSending ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending Alert...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Send className="w-4 h-4" />
                      Send SMS Alert
                    </div>
                  )}
                </button>

                {/* Result Message */}
                {result && (
                  <div className={`p-4 rounded-lg ${
                    result.includes('✅') 
                      ? 'bg-green-50 border border-green-200 text-green-700' 
                      : 'bg-red-50 border border-red-200 text-red-700'
                  }`}>
                    <div className="flex items-center gap-2">
                      {result.includes('✅') ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      {result}
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentAlerts.length > 0 ? (
                  recentAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{alert.city}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          alert.level === 'High' || alert.level === 'Critical'
                            ? 'bg-red-100 text-red-700'
                            : alert.level === 'Moderate'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {alert.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{new Date(alert.createdAt).toLocaleString()}</span>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Sent
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            1,247 users
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 text-center py-8">No recent alerts</p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Additional tabs would be implemented similarly with specific data and charts */}
      </div>
    </div>
  )
}


