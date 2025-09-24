import React from 'react'
import razorpayLogo from '../assets/razorpay.png';
import hdfcLogo from '../assets/hdfc.jpeg';
import indiamartLogo from '../assets/indiamart.png';
import awsLogo from '../assets/aws.png';
import googleLogo from '../assets/google.png';
import metaLogo from '../assets/meta.png';
import shophify from '../assets/shophify.png';
import { motion } from 'framer-motion'
import { GlassCard } from './ui/GlassCard'

export const Partners: React.FC = () => {
  const partners = [
    {
      name: 'Razorpay',
      logo: razorpayLogo,
      description: 'Payment Gateway Partner'
    },
    {
      name: 'HDFC Bank',
      logo: hdfcLogo,
      description: 'Banking Partner'
    },
    {
      name: 'IndiaMART',
      logo: indiamartLogo,
      description: 'B2B Marketplace Partner'
    },
    {
      name: 'AWS',
      logo: awsLogo,
      description: 'Cloud Partner'
    },
    {
      name: 'Shopify',
      logo: shophify,
      description: 'B2B Parthner'
    },
    {
      name: 'Google Ads',
      logo: googleLogo,
      description: 'Marketing Partner'
    },
    {
      name: 'Meta Ads',
      logo: metaLogo,
      description: 'Social Media Partner'
    }
  ]

  // Duplicate partners for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section className="py-20 bg-gradient-to-br from-slate-100 to-blue-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Trusted
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Partners
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We collaborate with industry leaders to provide you with the best funding solutions 
            and comprehensive business support services.
          </p>
        </motion.div>

        {/* Infinite Scrolling Partners */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-slate-100 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-blue-100 to-transparent z-10"></div>
          
          <div className="overflow-hidden">
            <motion.div
              animate={{
                x: [0, -100 * partners.length]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
              className="flex space-x-8"
              style={{ width: `${200 * duplicatedPartners.length}px` }}
            >
              {duplicatedPartners.map((partner, index) => (
                <motion.div
                  key={`${partner.name}-${index}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="flex-shrink-0"
                >
                  <GlassCard className="w-48 h-32 p-6 bg-white/80 interactive">
                    <div className="flex flex-col items-center justify-center h-full space-y-3">
                      <img
                        src={partner.logo}
                        alt={partner.name + ' logo'}
                        className="w-16 h-16 object-contain rounded-xl shadow"
                      />
                      <div className="text-center">
                        <h3 className="font-semibold text-gray-800 text-sm">
                          {partner.name}
                        </h3>
                        <p className="text-xs text-gray-600">
                          {partner.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Partnership Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="p-6 bg-white/80 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Verified Partners
              </h3>
              <p className="text-gray-600 text-sm">
                All our partners are thoroughly vetted and trusted by thousands of businesses
              </p>
            </GlassCard>

            <GlassCard className="p-6 bg-white/80 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">⚡</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Seamless Integration
              </h3>
              <p className="text-gray-600 text-sm">
                Our partnerships ensure smooth and efficient funding processes
              </p>
            </GlassCard>

            <GlassCard className="p-6 bg-white/80 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Better Rates
              </h3>
              <p className="text-gray-600 text-sm">
                Strategic partnerships help us secure better rates and terms for our clients
              </p>
            </GlassCard>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <GlassCard className="p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Ready to Leverage Our Network?
            </h3>
            <p className="text-gray-600 mb-6">
              Get access to our extensive partner network and unlock better funding opportunities
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 interactive"
            >
              Connect With Our Partners
            </motion.button>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}