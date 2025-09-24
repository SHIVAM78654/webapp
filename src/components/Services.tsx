import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Users, TrendingUp, Shield, Gift, Phone } from 'lucide-react'
import { ClayCard } from './ui/ClayCard'
import { GlassCard } from './ui/GlassCard'
import { Button } from './ui/Button'

export const Services: React.FC = () => {
  const services = [
    {
      icon: FileText,
      title: 'Documentation Support',
      description: 'Complete assistance with loan applications, business plans, and compliance documents',
      features: ['Business Plan Preparation', 'Financial Projections', 'Legal Documentation', 'Compliance Support'],
      color: 'blue' as const
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description: 'One-on-one guidance from certified financial consultants and funding experts',
      features: ['Eligibility Assessment', 'Scheme Selection', 'Strategy Planning', '24/7 Support'],
      color: 'teal' as const
    },
    {
      icon: TrendingUp,
      title: 'Application Processing',
      description: 'End-to-end application management with regular updates and follow-ups',
      features: ['Application Submission', 'Status Tracking', 'Follow-up Management', 'Approval Assistance'],
      color: 'orange' as const
    },
    {
      icon: Shield,
      title: 'Compliance & Registration',
      description: 'MSME registration, GST compliance, and all necessary business registrations',
      features: ['MSME Registration', 'GST Registration', 'License Applications', 'Regulatory Compliance'],
      color: 'pink' as const
    }
  ]

  const specialServices = [
    {
      icon: Gift,
      title: 'Subsidy Maximization',
      description: 'Identify and secure maximum available subsidies and grants for your business',
      highlight: 'Save up to 35% on funding costs'
    },
    {
      icon: Phone,
      title: 'Priority Support',
      description: 'Dedicated relationship manager for high-value funding requirements',
      highlight: '24/7 emergency assistance'
    }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {" "}Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive funding solutions with end-to-end support. From consultation 
            to fund disbursement, we handle everything.
          </p>
        </motion.div>

        {/* Main Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ClayCard color={service.color} className="p-6 text-white h-full interactive">
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <div className="p-3 bg-white/20 rounded-xl">
                        <Icon size={28} />
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                      <p className="text-white/90 text-sm mb-4">{service.description}</p>
                    </div>

                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-xs">
                          <div className="w-1.5 h-1.5 bg-white/60 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ClayCard>
              </motion.div>
            )
          })}
        </div>

        {/* Special Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {specialServices.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <GlassCard className="p-8 interactive">
                  <div className="flex items-start space-x-4">
                    <div className="p-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl text-white">
                      <Icon size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                      <p className="text-gray-300 mb-3">{service.description}</p>
                      <div className="inline-block px-3 py-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full text-white text-sm font-semibold">
                        {service.highlight}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        {/* Service Process */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <GlassCard className="p-8">
            <h3 className="text-2xl font-bold text-white text-center mb-8">Our Service Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Consultation', desc: 'Free business assessment' },
                { step: '02', title: 'Documentation', desc: 'Prepare all required documents' },
                { step: '03', title: 'Application', desc: 'Submit to appropriate schemes' },
                { step: '04', title: 'Disbursement', desc: 'Receive approved funding' }
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {process.step}
                  </div>
                  <h4 className="text-white font-semibold mb-2">{process.title}</h4>
                  <p className="text-gray-300 text-sm">{process.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <GlassCard className="p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-300 mb-6">
              Let our experts guide you through the funding process. Get your free consultation today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                🚀 Get Free Consultation
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                className="interactive"
                onClick={() => window.open('tel:+919998005055')}
              >
                📞 Call: +91 99980 05055
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}