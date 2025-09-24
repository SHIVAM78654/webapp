import React, { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Users, Award, Clock, MapPin, Heart } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'

export const TrackRecord: React.FC = () => {
  const controls = useAnimation()
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  const stats = [
    { 
      icon: TrendingUp, 
      value: 53, 
      suffix: '+ Cr', 
      label: 'Total Funded', 
      color: 'text-green-400',
      description: 'Successfully disbursed across India'
    },
    { 
      icon: Users, 
      value: 500, 
      suffix: '+', 
      label: 'Businesses Empowered', 
      color: 'text-blue-400',
      description: 'From startups to enterprises'
    },
    { 
      icon: Award, 
      value: 95, 
      suffix: '%', 
      label: 'Success Rate', 
      color: 'text-purple-400',
      description: 'Industry-leading approval rate'
    },
    { 
      icon: Clock, 
      value: 15, 
      suffix: ' Days', 
      label: 'Avg Processing Time', 
      color: 'text-orange-400',
      description: 'From application to approval'
    },
    { 
      icon: MapPin, 
      value: 28, 
      suffix: ' States', 
      label: 'Pan-India Presence', 
      color: 'text-teal-400',
      description: 'Covering entire nation'
    },
    { 
      icon: Heart, 
      value: 150, 
      suffix: '+', 
      label: 'Women Entrepreneurs', 
      color: 'text-pink-400',
      description: 'Specially supported initiatives'
    }
  ]

  const [counters, setCounters] = useState(stats.map(() => 0))

  useEffect(() => {
    if (inView) {
      controls.start('visible')
      
      // Animate counters
      stats.forEach((stat, index) => {
        const duration = 2000 // 2 seconds
        const frames = 60
        const increment = stat.value / frames
        let current = 0
        
        const timer = setInterval(() => {
          current += increment
          if (current >= stat.value) {
            current = stat.value
            clearInterval(timer)
          }
          
          setCounters(prev => {
            const newCounters = [...prev]
            newCounters[index] = Math.floor(current)
            return newCounters
          })
        }, duration / frames)
      })
    }
  }, [inView, controls])

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            animate={{
              y: [-20, -100, -20],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
          }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Proven
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              {" "}Track Record
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Numbers that speak for themselves. Our commitment to excellence has helped 
            hundreds of businesses achieve their funding goals across India.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={controls}
                variants={{
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    transition: { 
                      duration: 0.6, 
                      delay: index * 0.1 
                    } 
                  }
                }}
              >
                <GlassCard className="p-8 text-center hover:scale-105 transition-transform duration-300 interactive">
                  <div className="space-y-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`inline-flex p-4 rounded-2xl bg-white/10 ${stat.color}`}
                    >
                      <Icon size={32} />
                    </motion.div>

                    {/* Counter */}
                    <div>
                      <motion.div
                        className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}
                      >
                        {stat.value >= 100 ? '₹' : ''}{counters[index]}{stat.suffix}
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {stat.label}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {stat.description}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={controls}
                        variants={{
                          visible: { 
                            width: `${(counters[index] / stat.value) * 100}%`,
                            transition: { duration: 2, delay: index * 0.1 }
                          }
                        }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          stat.color.includes('green') ? 'from-green-400 to-green-600' :
                          stat.color.includes('blue') ? 'from-blue-400 to-blue-600' :
                          stat.color.includes('purple') ? 'from-purple-400 to-purple-600' :
                          stat.color.includes('orange') ? 'from-orange-400 to-orange-600' :
                          stat.color.includes('teal') ? 'from-teal-400 to-teal-600' :
                          'from-pink-400 to-pink-600'
                        }`}
                      />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.8 } }
          }}
          className="mt-16"
        >
          <GlassCard className="p-8 max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1 }}
                >
                  <span className="text-yellow-400 text-2xl">⭐</span>
                </motion.div>
              ))}
            </div>
            <blockquote className="text-xl text-white mb-4 italic">
              "Enigoal Advisory transformed our startup journey. Their expertise in 
              government schemes helped us secure ₹50 lakhs funding in just 20 days!"
            </blockquote>
            <cite className="text-gray-300">
              — Kunal Lohia, Founder, TechInnovate Solutions
            </cite>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}