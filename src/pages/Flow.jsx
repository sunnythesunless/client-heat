import { motion } from 'framer-motion'
import { Database, Cpu, TrendingUp, AlertTriangle, MapPin, BarChart3, MessageSquare, ArrowRight, Cloud, Users, Shield } from 'lucide-react'

const flowSteps = [
  {
    id: 1,
    title: 'Data Fusion',
    description: 'Weather APIs, IoT sensors, satellite data, and crowdsourced information',
    icon: Database,
    color: 'from-blue-500 to-blue-600',
    details: ['Real-time weather data', 'Satellite imagery', 'IoT sensor networks', 'Crowdsourced reports']
  },
  {
    id: 2,
    title: 'AI Prediction',
    description: 'Machine learning models analyze patterns and predict heatwave events',
    icon: Cpu,
    color: 'from-purple-500 to-purple-600',
    details: ['5-7 day advance warning', '95% accuracy rate', 'Pattern recognition', 'Risk assessment']
  },
  {
    id: 3,
    title: 'Risk Index',
    description: 'Personalized risk scoring based on location, demographics, and health',
    icon: TrendingUp,
    color: 'from-orange-500 to-orange-600',
    details: ['Individual risk profiles', 'Vulnerability assessment', 'Heat stress indicators', 'Priority ranking']
  },
  {
    id: 4,
    title: 'Real-time Alerts',
    description: 'Multi-channel notifications via SMS, app, and emergency broadcasts',
    icon: AlertTriangle,
    color: 'from-red-500 to-red-600',
    details: ['SMS notifications', 'Push alerts', 'Emergency broadcasts', 'Community warnings']
  },
  {
    id: 5,
    title: 'Shelter Guidance',
    description: 'GPS-enabled shelter locator with real-time availability and capacity',
    icon: MapPin,
    color: 'from-green-500 to-green-600',
    details: ['Nearest shelter finder', 'Real-time capacity', 'Route optimization', 'Accessibility info']
  },
  {
    id: 6,
    title: 'Dashboard',
    description: 'Comprehensive monitoring and analytics for authorities and users',
    icon: BarChart3,
    color: 'from-indigo-500 to-indigo-600',
    details: ['Real-time monitoring', 'Analytics dashboard', 'Resource management', 'Performance metrics']
  },
  {
    id: 7,
    title: 'Feedback Loop',
    description: 'Continuous learning from user interactions and outcomes',
    icon: MessageSquare,
    color: 'from-teal-500 to-teal-600',
    details: ['User feedback', 'Outcome tracking', 'Model improvement', 'System optimization']
  }
]

export default function Flow() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/30 to-indigo-900/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              How <span className="text-blue-600">The Sentinels</span> Works
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
              Our end-to-end solution transforms raw data into life-saving actions through a sophisticated 
              AI-powered pipeline that protects India's most vulnerable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Flow Diagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8">
          {flowSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8`}
            >
              {/* Step Content */}
              <div className="flex-1">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">Step {step.id}</h3>
                      <h4 className="text-xl font-semibold text-gray-700">{step.title}</h4>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 text-lg">{step.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Arrow */}
              {index < flowSteps.length - 1 && (
                <div className="hidden lg:flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="w-12 h-12 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center"
                  >
                    <ArrowRight className="w-6 h-6 text-white" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Features Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Key System Features</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our integrated platform combines cutting-edge technology with human-centered design
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Cloud,
              title: 'Cloud-Native Architecture',
              description: 'Scalable, reliable, and always available infrastructure'
            },
            {
              icon: Users,
              title: 'Community-Driven',
              description: 'Crowdsourced data and community participation for better coverage'
            },
            {
              icon: Shield,
              title: 'Privacy-First',
              description: 'Secure data handling with user privacy protection'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Heatwave Response?</h3>
          <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto">
            Join us in building a safer, more resilient India where no one is left behind during extreme heat events.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}


