import React from 'react'
import { motion } from 'framer-motion'
import { Target, Users, Award, Clock, Shield, Heart } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'
import { ClayCard } from './ui/ClayCard'

export const AboutUs: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission Driven',
      description: 'Empowering ambitious businesses with the capital to grow, scale, and thrive.',
      color: 'blue' as const
    },
    {
      icon: Shield,
      title: 'Trusted Partner',
      description: '95% success rate with transparent and ethical practices',
      color: 'teal' as const
    },
    {
      icon: Heart,
      title: 'Client First',
      description: 'Your success is our success. We go the extra mile for you',
      color: 'pink' as const
    }
  ]

  const achievements = [
    { number: '2020', label: 'Founded', icon: Clock },
    { number: '₹53+ Cr', label: 'Funded', icon: Target },
    { number: '500+', label: 'Clients', icon: Users },
    { number: '28', label: 'States', icon: Award }
  ]

  return (
    <section id="about-us" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            About
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Enigoal Advisory
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Since 2020, we've been the trusted bridge between ambitious businesses 
            and government funding opportunities across India.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <GlassCard className="p-8 bg-white/80">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2020, Enigoal Advisory emerged from a simple yet powerful vision: 
                  to make government funding accessible to every deserving business in India.
                </p>
                <p>
                  Our founders, experienced financial consultants, witnessed countless businesses 
                  struggle with complex funding processes. They decided to create a bridge - 
                  a "Obstacle" - between businesses and funding opportunities.
                </p>
                <p>
                  Today, with ₹53+ Crores successfully funded and an industry-leading 95% 
                  success rate, we've helped over 500 businesses across 28 states achieve 
                  their growth dreams.
                </p>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <GlassCard key={index} className="p-6 bg-white/80">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white">
                      <Icon size={24} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-800">{achievement.number}</div>
                      <div className="text-gray-600">{achievement.label}</div>
                    </div>
                  </div>
                </GlassCard>
              )
            })}
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <ClayCard key={index} color={value.color} className="p-8 text-white text-center">
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <div className="p-4 bg-white/20 rounded-2xl">
                        <Icon size={32} />
                      </div>
                    </div>
                    <h4 className="text-xl font-bold">{value.title}</h4>
                    <p className="text-white/90">{value.description}</p>
                  </div>
                </ClayCard>
              )
            })}
          </div>
        </motion.div>

        {/* Team Message */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <GlassCard className="p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              "We don't just process applications, we build dreams"
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              Every business has a story, and we're here to help you write the next chapter 
              with the right funding support.
            </p>
            <div className="text-sm text-gray-500">
              — The Enigoal Advisory Team
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}