import { motion } from 'framer-motion'
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Globe, 
  Cpu, 
  Shield, 
  Zap,
  Layers,
  Server,
  MessageSquare,
  Map
} from 'lucide-react'

const techCategories = [
  {
    title: 'Frontend & UI',
    icon: Code,
    color: 'from-blue-500 to-blue-600',
    technologies: [
      { name: 'React.js', description: 'Modern UI framework', logo: '⚛️' },
      { name: 'Tailwind CSS', description: 'Utility-first styling', logo: '🎨' },
      { name: 'Framer Motion', description: 'Smooth animations', logo: '✨' },
      { name: 'Vite', description: 'Fast build tool', logo: '⚡' }
    ]
  },
  {
    title: 'Backend & APIs',
    icon: Server,
    color: 'from-green-500 to-green-600',
    technologies: [
      { name: 'Node.js', description: 'JavaScript runtime', logo: '🟢' },
      { name: 'Express.js', description: 'Web framework', logo: '🚀' },
      { name: 'Python', description: 'AI/ML development', logo: '🐍' },
      { name: 'TensorFlow', description: 'Machine learning', logo: '🧠' }
    ]
  },
  {
    title: 'Database & Storage',
    icon: Database,
    color: 'from-purple-500 to-purple-600',
    technologies: [
      { name: 'MongoDB', description: 'NoSQL database', logo: '🍃' },
      { name: 'Firebase', description: 'Real-time database', logo: '🔥' },
      { name: 'Redis', description: 'Caching layer', logo: '🔴' },
      { name: 'AWS S3', description: 'File storage', logo: '☁️' }
    ]
  },
  {
    title: 'Mobile & Cross-Platform',
    icon: Smartphone,
    color: 'from-orange-500 to-orange-600',
    technologies: [
      { name: 'Flutter', description: 'Cross-platform mobile', logo: '📱' },
      { name: 'React Native', description: 'Mobile development', logo: '📲' },
      { name: 'PWA', description: 'Progressive web app', logo: '🌐' },
      { name: 'FCM', description: 'Push notifications', logo: '🔔' }
    ]
  },
  {
    title: 'Maps & Location',
    icon: Map,
    color: 'from-red-500 to-red-600',
    technologies: [
      { name: 'Google Maps API', description: 'Mapping services', logo: '🗺️' },
      { name: 'OpenStreetMap', description: 'Open source maps', logo: '🌍' },
      { name: 'GPS Tracking', description: 'Location services', logo: '📍' },
      { name: 'Geocoding', description: 'Address conversion', logo: '🏠' }
    ]
  },
  {
    title: 'Communication',
    icon: MessageSquare,
    color: 'from-teal-500 to-teal-600',
    technologies: [
      { name: 'Twilio', description: 'SMS & voice', logo: '📞' },
      { name: 'WebRTC', description: 'Real-time communication', logo: '💬' },
      { name: 'WebSocket', description: 'Live updates', logo: '🔌' },
      { name: 'Email APIs', description: 'Email notifications', logo: '📧' }
    ]
  }
]

const infrastructure = [
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'AWS, Google Cloud, Azure for scalable deployment',
    features: ['Auto-scaling', 'Load balancing', 'CDN', 'Monitoring']
  },
  {
    icon: Shield,
    title: 'Security & Privacy',
    description: 'End-to-end encryption and privacy protection',
    features: ['SSL/TLS', 'Data encryption', 'GDPR compliance', 'Secure APIs']
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimized for speed and reliability',
    features: ['Edge computing', 'Caching', 'CDN', 'Real-time processing']
  },
  {
    icon: Layers,
    title: 'Microservices',
    description: 'Modular architecture for scalability',
    features: ['API Gateway', 'Service mesh', 'Container orchestration', 'CI/CD']
  }
]

export default function TechStack() {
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
              Built with <span className="text-blue-600">Cutting-Edge</span> Technology
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
              Our tech stack combines the best of modern web technologies, AI/ML frameworks, 
              and cloud infrastructure to deliver a robust, scalable solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Technology Stack</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology ecosystem powering The Sentinels platform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{category.title}</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={techIndex}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{tech.logo}</span>
                      <h4 className="font-semibold text-gray-800">{tech.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{tech.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Infrastructure & Architecture</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade infrastructure ensuring reliability, security, and scalability
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {infrastructure.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl flex items-center justify-center mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <div className="space-y-2">
                {item.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Performance Metrics</h3>
            <p className="text-xl text-white/90">Our technology stack delivers exceptional performance</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { metric: '99.9%', label: 'Uptime' },
              { metric: '<100ms', label: 'Response Time' },
              { metric: '10M+', label: 'Daily Requests' },
              { metric: '24/7', label: 'Monitoring' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <h4 className="text-4xl font-bold mb-2">{stat.metric}</h4>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Cpu className="w-16 h-16 mx-auto mb-4 text-blue-500" />
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Ready to Experience the Technology?</h3>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            See how our advanced technology stack can transform your heatwave response capabilities.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Explore the Platform
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}


