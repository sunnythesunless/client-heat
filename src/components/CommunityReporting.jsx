import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Phone, 
  Mail, 
  Clock,
  Shield,
  Droplet,
  Bed,
  Wifi,
  Car,
  BriefcaseMedical,
  Utensils,
  Send,
  Camera,
  FileText,
  Star,
  MessageSquare
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

// Report types
const getReportTypes = (t) => [
  {
    id: 'shelter_full',
    title: t('shelterFull'),
    description: t('shelterFullDesc'),
    icon: Users,
    color: 'from-red-500 to-red-600',
    priority: 'high'
  },
  {
    id: 'shelter_closed',
    title: t('shelterClosed'),
    description: t('shelterClosedDesc'),
    icon: XCircle,
    color: 'from-orange-500 to-orange-600',
    priority: 'high'
  },
  {
    id: 'need_water',
    title: t('needWater'),
    description: t('needWaterDesc'),
    icon: Droplet,
    color: 'from-blue-500 to-blue-600',
    priority: 'medium'
  },
  {
    id: 'need_medical',
    title: t('needMedical'),
    description: t('needMedicalDesc'),
    icon: BriefcaseMedical,
    color: 'from-red-600 to-red-700',
    priority: 'urgent'
  },
  {
    id: 'need_food',
    title: t('needFood'),
    description: t('needFoodDesc'),
    icon: Utensils,
    color: 'from-green-500 to-green-600',
    priority: 'medium'
  },
  {
    id: 'shelter_damage',
    title: t('shelterDamage'),
    description: t('shelterDamageDesc'),
    icon: AlertTriangle,
    color: 'from-yellow-500 to-yellow-600',
    priority: 'medium'
  },
  {
    id: 'other',
    title: t('otherIssue'),
    description: t('otherIssueDesc'),
    icon: MessageSquare,
    color: 'from-gray-500 to-gray-600',
    priority: 'low'
  }
]

// Priority levels
const getPriorityInfo = (priority) => {
  switch (priority) {
    case 'urgent':
      return { color: 'text-red-600', bg: 'bg-red-100', label: 'Urgent' }
    case 'high':
      return { color: 'text-orange-600', bg: 'bg-orange-100', label: 'High' }
    case 'medium':
      return { color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Medium' }
    case 'low':
      return { color: 'text-gray-600', bg: 'bg-gray-100', label: 'Low' }
    default:
      return { color: 'text-gray-600', bg: 'bg-gray-100', label: 'Unknown' }
  }
}

export default function CommunityReporting() {
  const { t } = useTranslation()
  const [selectedReportType, setSelectedReportType] = useState(null)
  const [formData, setFormData] = useState({
    reporterName: '',
    reporterPhone: '',
    reporterEmail: '',
    reporterType: 'citizen', // 'citizen' or 'ngo'
    location: '',
    shelterName: '',
    description: '',
    urgency: 'medium',
    attachments: []
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const reportTypes = getReportTypes(t)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setSelectedReportType(null)
      setFormData({
        reporterName: '',
        reporterPhone: '',
        reporterEmail: '',
        reporterType: 'citizen',
        location: '',
        shelterName: '',
        description: '',
        urgency: 'medium',
        attachments: []
      })
    }, 3000)
  }

  const handleReportTypeSelect = (reportType) => {
    setSelectedReportType(reportType)
    setFormData(prev => ({
      ...prev,
      urgency: reportType.priority
    }))
  }

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-16"
      >
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-600" />
          </motion.div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            {t('reportSubmitted')}
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            {t('reportSubmittedDesc')}
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-medium">
              {t('reportId')}: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          📝 {t('communityReporting')}
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('communityReportingDesc')}
        </p>
      </motion.div>

      {/* Report Type Selection */}
      {!selectedReportType && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              {t('selectReportType')}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reportTypes.map((reportType, index) => (
                <motion.button
                  key={reportType.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleReportTypeSelect(reportType)}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${reportType.color} rounded-xl flex items-center justify-center`}>
                      <reportType.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-2">
                        {reportType.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        {reportType.description}
                      </p>
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getPriorityInfo(reportType.priority).bg} ${getPriorityInfo(reportType.priority).color}`}>
                        {getPriorityInfo(reportType.priority).label} Priority
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Report Form */}
      <AnimatePresence>
        {selectedReportType && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
              {/* Form Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${selectedReportType.color} rounded-xl flex items-center justify-center`}>
                    <selectedReportType.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      {selectedReportType.title}
                    </h3>
                    <p className="text-gray-600">
                      {selectedReportType.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedReportType(null)}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Reporter Information */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    {t('reporterInformation')}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('reporterType')}
                      </label>
                      <select
                        value={formData.reporterType}
                        onChange={(e) => handleInputChange('reporterType', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="citizen">{t('citizen')}</option>
                        <option value="ngo">{t('ngo')}</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('urgency')}
                      </label>
                      <select
                        value={formData.urgency}
                        onChange={(e) => handleInputChange('urgency', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="urgent">{t('urgent')}</option>
                        <option value="high">{t('high')}</option>
                        <option value="medium">{t('medium')}</option>
                        <option value="low">{t('low')}</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('name')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.reporterName}
                        onChange={(e) => handleInputChange('reporterName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('enterName')}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('phone')} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.reporterPhone}
                        onChange={(e) => handleInputChange('reporterPhone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="+91-9876543210"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('email')}
                      </label>
                      <input
                        type="email"
                        value={formData.reporterEmail}
                        onChange={(e) => handleInputChange('reporterEmail', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Location Information */}
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {t('locationInformation')}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('location')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('enterLocation')}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t('shelterName')}
                      </label>
                      <input
                        type="text"
                        value={formData.shelterName}
                        onChange={(e) => handleInputChange('shelterName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={t('enterShelterName')}
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('description')} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('describeIssue')}
                  />
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('attachments')}
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">
                      {t('uploadPhotos')}
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer"
                    >
                      {t('chooseFiles')}
                    </label>
                    {formData.attachments.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-600 mb-2">
                          {t('selectedFiles')}: {formData.attachments.length}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {formData.attachments.map((file, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                            >
                              {file.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-8 py-4 rounded-xl font-semibold text-white transition-all flex items-center gap-2 ${
                      isSubmitting
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        {t('submitting')}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t('submitReport')}
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
