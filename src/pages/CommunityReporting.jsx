import React from 'react'
import { motion } from 'framer-motion'
import { Users, Shield, AlertTriangle, Globe, Zap, MessageSquare, Phone, Mail } from 'lucide-react'
import CommunityReporting from '../components/CommunityReporting'
import { useTranslation } from 'react-i18next'

export default function CommunityReportingPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-blue-900/40 to-green-900/30" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid grid-cols-1 place-items-center text-center gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl w-full text-white"
            >
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-green-100 bg-clip-text text-transparent"
              >
                📝 {t('communityReporting')}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto"
              >
                {t('communityReportingDesc')}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Community Impact</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your reports help us maintain accurate shelter information and respond quickly to community needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: MessageSquare, value: "2.5K+", label: "Reports Submitted", color: "from-blue-500 to-blue-600" },
            { icon: Shield, value: "98%", label: "Response Rate", color: "from-green-500 to-green-600" },
            { icon: Users, value: "500+", label: "Active Reporters", color: "from-purple-500 to-purple-600" },
            { icon: Zap, value: "15min", label: "Average Response", color: "from-orange-500 to-orange-600" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <CommunityReporting />

      {/* Contact Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Need Immediate Help?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Emergency Hotline</h3>
              <p className="text-gray-600 mb-4">For immediate assistance</p>
              <a 
                href="tel:108" 
                className="text-2xl font-bold text-red-600 hover:text-red-700 transition-colors"
              >
                108
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Email Support</h3>
              <p className="text-gray-600 mb-4">For non-urgent reports</p>
              <a 
                href="mailto:reports@thesentinels.org" 
                className="text-lg text-blue-600 hover:text-blue-700 transition-colors"
              >
                reports@thesentinels.org
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Online Portal</h3>
              <p className="text-gray-600 mb-4">24/7 reporting system</p>
              <span className="text-lg text-green-600 font-semibold">
                Available Now
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
