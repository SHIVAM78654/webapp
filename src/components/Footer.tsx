import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'

export const Footer: React.FC = () => {
  const quickLinks = [
    'Government Schemes',
    'Startup Funding',
    'MSME Loans',
    'Success Stories',
    'About Us',
    'Contact'
  ]

  const services = [
    'CGTMSE Loans',
    'Mudra Yojana',
    'PMEGP Scheme',
    'Startup India',
    'MSME Registration',
    'Export Financing'
  ]

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-6 h-full">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
                  SB
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Enigoal Advisory</h3>
                  <p className="text-xs text-gray-300">Pvt. Ltd.</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-4">
               Connecting ambitious businesses to government funding opportunities across India with unmatched expertise.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-green-400 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>₹53+ Crores Funded</span>
                </div>
                <div className="flex items-center space-x-2 text-blue-400 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>95% Success Rate</span>
                </div>
                <div className="flex items-center space-x-2 text-purple-400 text-sm">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>500+ Happy Clients</span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard className="p-6 h-full">
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-300 hover:text-blue-400 transition-colors text-sm interactive flex items-center space-x-2"
                    >
                      <ExternalLink size={12} />
                      <span>{link}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="p-6 h-full">
              <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-blue-400 transition-colors text-sm interactive flex items-center space-x-2"
                    >
                      <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                      <span>{service}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassCard className="p-6 h-full">
              <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Phone className="text-blue-400 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <a
                      href="tel:+919998005055"
                      className="text-gray-300 hover:text-blue-400 transition-colors text-sm interactive"
                    >
                      +91 99980 05055
                    </a>
                    <p className="text-xs text-gray-400">24/7 Support Available</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="text-blue-400 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <a
                      href="mailto:info@setubridgesolutions.co.in"
                      className="text-gray-300 hover:text-blue-400 transition-colors text-sm interactive"
                    >
                      info@enigoal.co.in
                    </a>
                    <p className="text-xs text-gray-400">Official Email</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="text-blue-400 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="text-gray-300 text-sm">
                      Pan-India Operations
                    </p>
                    <p className="text-xs text-gray-400">Serving 28+ States</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="text-blue-400 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="text-gray-300 text-sm">
                      Mon - Sun: 24/7
                    </p>
                    <p className="text-xs text-gray-400">Emergency Support</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <GlassCard className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-center md:text-left">
                <p className="text-gray-300 text-sm">
                  © 2020 Enigoal Advisory Pvt. Ltd. All rights reserved.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Licensed financial consultancy specializing in government funding schemes.
                </p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-xs text-gray-400">
                <a href="#" className="hover:text-blue-400 transition-colors interactive">Privacy Policy</a>
                <a href="#" className="hover:text-blue-400 transition-colors interactive">Terms of Service</a>
                <a href="#" className="hover:text-blue-400 transition-colors interactive">Disclaimer</a>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-gray-500 max-w-4xl mx-auto">
            <strong>Disclaimer:</strong> Enigoal Advisory Pvt. Ltd. is an authorized financial consultancy. 
            All funding approvals are subject to respective scheme guidelines and eligibility criteria. 
            Past performance does not guarantee future results. Interest rates and terms are subject to change 
            as per government policies and lender discretion.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}