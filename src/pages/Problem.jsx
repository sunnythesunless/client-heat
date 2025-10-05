import { motion } from 'framer-motion'
import { AlertTriangle, Users, Thermometer, Droplets, MapPin, Shield, TrendingUp, Clock, Heart } from 'lucide-react'

export default function Problem() {
  const problemStats = [
    { 
      icon: Thermometer, 
      title: 'Rising Temperatures', 
      description: 'India experiences 50+ heatwave days annually, with temperatures exceeding 45°C',
      stat: '45°C+',
      color: 'from-red-500 to-red-600'
    },
    { 
      icon: Users, 
      title: 'Vulnerable Populations', 
      description: 'Elderly, outdoor workers, and children face highest mortality risk',
      stat: '2.5M',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      icon: MapPin, 
      title: 'Urban Heat Islands', 
      description: 'Dense urban areas amplify heat by 3-5°C compared to rural areas',
      stat: '3-5°C',
      color: 'from-yellow-500 to-yellow-600'
    },
    { 
      icon: AlertTriangle, 
      title: 'Limited Early Warning', 
      description: 'Current systems provide only 24-48 hours notice, insufficient for vulnerable groups',
      stat: '24-48h',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  const solutionFeatures = [
    {
      icon: TrendingUp,
      title: 'AI-Powered Prediction',
      description: 'Advanced machine learning models predict heatwaves 5-7 days in advance with 95% accuracy',
      benefit: '5-7 days advance warning'
    },
    {
      icon: MapPin,
      title: 'Real-time Shelter Mapping',
      description: 'GPS-enabled shelter locator with real-time availability and capacity tracking',
      benefit: 'Instant shelter access'
    },
    {
      icon: Shield,
      title: 'Personalized Risk Assessment',
      description: 'Individual risk scoring based on age, health, location, and activity patterns',
      benefit: 'Personalized protection'
    },
    {
      icon: Clock,
      title: '24/7 Monitoring',
      description: 'Continuous monitoring of weather patterns, health indicators, and emergency services',
      benefit: 'Round-the-clock protection'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-orange-900/30 to-yellow-900/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              From <span className="text-red-600">Climate Threat</span>
              <br />
              to <span className="text-green-600">Climate Safety</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
              India faces an unprecedented heatwave crisis. Our AI-powered solution transforms prediction into protection, 
              ensuring no vulnerable person is left behind.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">The Heatwave Crisis</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Heatwaves in India are becoming more frequent, intense, and deadly, with devastating impacts on vulnerable communities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problemStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{stat.stat}</h3>
              <h4 className="text-lg font-semibold text-gray-700 mb-2">{stat.title}</h4>
              <p className="text-gray-600 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Impact Visualization */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-white mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">2,500+</h3>
              <p className="text-red-100">Annual heat-related deaths in India</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">50+</h3>
              <p className="text-red-100">Heatwave days per year</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">95%</h3>
              <p className="text-red-100">Deaths are preventable with early warning</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Solution Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Solution</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The Sentinels combines cutting-edge AI prediction with real-time shelter guidance to protect India's most vulnerable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {solutionFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 mb-3">{feature.description}</p>
                  <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                    <p className="text-green-700 font-semibold text-sm">{feature.benefit}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white text-center"
        >
          <Heart className="w-16 h-16 mx-auto mb-4 text-white/80" />
          <h3 className="text-3xl font-bold mb-4">Join the Mission</h3>
          <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto">
            Together, we can transform India's heatwave response from reactive to proactive, 
            saving thousands of lives every year.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-green-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Get Started Today
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}


