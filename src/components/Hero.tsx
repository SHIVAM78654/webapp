import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, Award, Clock } from 'lucide-react'
import { Button } from './ui/Button'
import { GlassCard } from './ui/GlassCard'

export const Hero: React.FC = () => {
  const stats = [
    { icon: TrendingUp, value: '₹53+', label: 'Crores Funded', color: 'text-green-400' },
    { icon: Award, value: '95%', label: 'Success Rate', color: 'text-blue-400' },
    { icon: Users, value: '500+', label: 'Businesses Empowered', color: 'text-purple-400' },
    { icon: Clock, value: '28', label: 'States Covered', color: 'text-orange-400' }
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-20 w-32 h-32 border-2 border-white/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 right-20 w-24 h-24 border-2 border-blue-400/20 rounded-lg"
      />

      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
        <div className="text-center space-y-8">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Bridge Your
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {" "}Funding Gap
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We connect ambitious businesses with government funding opportunities. 
              <span className="text-blue-400"> ₹53+ Crores funded</span> across 28 states with 
              <span className="text-green-400"> 95% success rate</span>.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button 
              variant="primary" 
              size="lg" 
              glow 
              className="interactive"
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              🚀 Check Your Eligibility
            </Button>
            <Button 
              variant="glass" 
              size="lg" 
              className="interactive"
              onClick={() => window.open('tel:+919998005055')}
            >
              📞 Call Now: +91 99980 05055
            </Button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <GlassCard key={index} delay={index * 0.1} className="p-6 text-center interactive">
                  <div className="flex flex-col items-center space-y-3">
                    <div className={`p-3 rounded-full bg-white/10 ${stat.color}`}>
                      <Icon size={28} />
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1, delay: 1 + index * 0.1 }}
                    >
                      <div className={`text-3xl font-bold ${stat.color}`}>
                        {stat.value}
                      </div>
                      <div className="text-gray-300 font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  </div>
                </GlassCard>
              )
            })}
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16"
          >
            <GlassCard className="p-8 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-4">
                "We Bridge the Gap Between Your Business & Government Funding"
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                From startups to established enterprises, we've successfully secured government funding 
                for businesses across India. Our proven track record of ₹53+ Crores in funding 
                speaks to our expertise in navigating complex application processes.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}