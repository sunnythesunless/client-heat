import React from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertTriangle, Users, Globe, Zap, Clock, TrendingUp } from 'lucide-react'
import PrecautionAwareness from '../components/PrecautionAwareness'
import { useTranslation } from 'react-i18next'

export default function PrecautionAwarenessPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502303756789-c02e6bf1f4d7?q=80&w=1400&auto=format&fit=crop')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-orange-900/40 to-red-900/30" />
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
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-orange-100 to-red-100 bg-clip-text text-transparent"
              >
                🛡️ {t('precautionAwareness')}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto"
              >
                {t('precautionAwarenessDesc')}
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
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Knowledge in Action</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Heatwave awareness can reduce risks significantly
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: TrendingUp, value: "~15%", label: "Increased risk of mortality during heatwaves", color: "from-red-500 to-red-600", footnote: true },
            { icon: Shield, value: "24/7", label: "Emergency Monitoring & Alerts", color: "from-blue-500 to-blue-600" },
            { icon: Users, value: "100+", label: "People Reached via Heatwave Alerts", color: "from-green-500 to-green-600" },
            { icon: Clock, value: "< 5 min", label: "Average Response Time", color: "from-orange-500 to-orange-600" }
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
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                {stat.value}
                {stat.footnote && <span className="text-sm text-blue-600 ml-1">*</span>}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Footnote */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm text-gray-500 italic">
            * Based on multi‑city epidemiological studies in India showing ~14.7% increase in mortality under extreme heat conditions.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <PrecautionAwareness />

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-8 text-white text-center"
        >
          <Globe className="w-16 h-16 mx-auto mb-6 text-white/80" />
          <h2 className="text-3xl font-bold mb-4">Stay Informed, Stay Safe</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Knowledge is your best defense against heatwave dangers. Share this information with your family, friends, and community to help everyone stay safe during extreme heat events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Share Safety Tips
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 text-white px-8 py-3 rounded-xl font-semibold border border-white/30 hover:bg-white/30 transition-all"
            >
              Download Guide
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
