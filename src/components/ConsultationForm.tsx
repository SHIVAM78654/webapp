import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'
import { Button } from './ui/Button'

export const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    businessType: '',
    fundingAmount: '',
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const businessTypes = [
    'Startup / New Business',
    'Manufacturing',
    'Service Sector',
    'Retail / Trading',
    'Export Business',
    'Food & Beverage',
    'Technology',
    'Healthcare',
    'Education',
    'Other'
  ]

  const fundingRanges = [
    'Up to ₹1 Lakh',
    '₹1-5 Lakhs',
    '₹5-10 Lakhs',
    '₹10-25 Lakhs',
    '₹25-50 Lakhs',
    '₹50 Lakhs - ₹1 Crore',
    '₹1-5 Crores',
    'Above ₹5 Crores'
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        businessType: '',
        fundingAmount: '',
        name: '',
        phone: '',
        email: '',
        message: ''
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <section className="py-20 bg-gradient-to-br from-green-900 to-teal-900">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <GlassCard className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <CheckCircle className="mx-auto mb-6 text-green-400" size={64} />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Thank You for Your Interest!
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Our funding expert will contact you within 2 hours to discuss your requirements.
              </p>
              <div className="bg-white/10 rounded-xl p-6 border border-white/20">
                <p className="text-white mb-2">
                  <strong>What happens next?</strong>
                </p>
                <ul className="text-gray-300 space-y-2">
                  <li>✓ Initial consultation call within 2 hours</li>
                  <li>✓ Business requirement analysis</li>
                  <li>✓ Personalized funding strategy</li>
                  <li>✓ Application support & documentation</li>
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-blue-900 to-teal-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Bridge Your
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {" "}Funding Gap?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Get a free consultation from our funding experts. We'll analyze your business 
            and recommend the best funding options with highest success rates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Business Type *
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    >
                      <option value="" className="bg-gray-800">Select Business Type</option>
                      {businessTypes.map(type => (
                        <option key={type} value={type} className="bg-gray-800">{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Required Funding *
                    </label>
                    <select
                      name="fundingAmount"
                      value={formData.fundingAmount}
                      onChange={handleChange}
                      required
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    >
                      <option value="" className="bg-gray-800">Select Funding Range</option>
                      {fundingRanges.map(range => (
                        <option key={range} value={range} className="bg-gray-800">{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 99999 99999"
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Tell us about your business
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Brief description of your business and funding requirements..."
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className="w-full interactive"
                  glow
                >
                  <Send size={20} className="mr-2" />
                  Get Free Consultation
                </Button>

                <p className="text-xs text-gray-400 text-center">
                  By submitting this form, you agree to our privacy policy. 
                  Your information is 100% secure and confidential.
                </p>
              </form>
            </GlassCard>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <GlassCard className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">
                Why Choose Our Free Consultation?
              </h3>
              <ul className="space-y-3">
                {[
                  'Personalized funding strategy based on your business',
                  '95% success rate - highest in the industry',
                  'Access to 50+ government and private funding schemes',
                  'End-to-end documentation and application support',
                  'No upfront fees - pay only after successful funding',
                  'Expert guidance from certified financial consultants'
                ].map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-start space-x-3 text-gray-300"
                  >
                    <CheckCircle className="text-green-400 flex-shrink-0 mt-1" size={16} />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6 bg-gradient-to-r from-green-900/50 to-teal-900/50">
              <h3 className="text-xl font-bold text-white mb-4">
                🚀 Limited Time Offer
              </h3>
              <p className="text-gray-300 mb-4"> 
                Get your eligibility report worth ₹5,000 absolutely FREE! 
                Valid for applications submitted this month.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold text-green-400">FREE</div>
                <div className="text-sm text-gray-400 line-through">₹5,000</div>
              </div>
            </GlassCard>

            <div className="bg-white/10 rounded-xl p-6 border border-white/20">
              <h4 className="font-semibold text-white mb-3">📞 Need Immediate Assistance?</h4>
              <p className="text-gray-300 text-sm mb-3">
                Call our funding hotline for urgent queries
              </p>
              <a
                href="tel:+919998005055"
                className="text-blue-400 hover:text-blue-300 font-semibold text-lg interactive"
              >
                +91 99980 05055
              </a>
              <p className="text-xs text-gray-400 mt-2">Available 24/7 for emergency funding needs</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}