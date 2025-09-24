import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Clock, DollarSign, Percent } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'
import { Button } from './ui/Button'

export const FundingOpportunities: React.FC = () => {
  const opportunities = [
    {
      name: 'CGTMSE Loan Scheme',
      amount: 'Up to ₹2 Crore',
      subsidy: '85% Credit Guarantee',
      interest: '8.5% - 11%',
      processing: '15-30 days',
      description: 'Collateral-free loans for MSMEs with credit guarantee coverage.',
      tags: ['No Collateral', 'Manufacturing', 'Service'],
    },
    {
      name: 'Startup India Fund',
      amount: 'Up to ₹10 Crore',
      subsidy: '20% Grant Component',
      interest: 'Equity Based',
      processing: '45-60 days',
      description: 'Seed funding and growth capital for innovative startups.',
      tags: ['Innovation', 'Technology', 'Scalable'],
    },
    {
      name: 'Mudra Yojana',
      amount: 'Up to ₹10 Lakh',
      subsidy: 'Interest Subsidy',
      interest: '7% - 12%',
      processing: '7-15 days',
      description: 'Micro-financing for small businesses and entrepreneurs.',
      tags: ['Quick Process', 'Small Business', 'Women'],
    },
    {
      name: 'PMEGP Scheme',
      amount: 'Up to ₹25 Lakh',
      subsidy: '15-35% Subsidy',
      interest: '8% - 10%',
      processing: '30-45 days',
      description: 'Employment generation through micro enterprises.',
      tags: ['Employment', 'Rural', 'Manufacturing'],
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Top Funding
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {" "}Opportunities
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our curated list of high-success funding schemes with detailed 
            information and instant eligibility checks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {opportunities.map((opportunity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <GlassCard className="p-8 h-full interactive">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {opportunity.name}
                      </h3>
                      <p className="text-gray-300">{opportunity.description}</p>
                    </div>
                    <ExternalLink className="text-blue-400 cursor-pointer hover:text-blue-300 transition-colors" size={20} />
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <DollarSign size={18} className="text-green-400" />
                        <span className="text-sm text-gray-300">Loan Amount</span>
                      </div>
                      <div className="text-lg font-bold text-white">{opportunity.amount}</div>
                    </div>

                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Percent size={18} className="text-blue-400" />
                        <span className="text-sm text-gray-300">Subsidy</span>
                      </div>
                      <div className="text-lg font-bold text-white">{opportunity.subsidy}</div>
                    </div>

                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Percent size={18} className="text-orange-400" />
                        <span className="text-sm text-gray-300">Interest Rate</span>
                      </div>
                      <div className="text-lg font-bold text-white">{opportunity.interest}</div>
                    </div>

                    <div className="bg-white/10 rounded-xl p-4 border border-white/20">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock size={18} className="text-purple-400" />
                        <span className="text-sm text-gray-300">Processing</span>
                      </div>
                      <div className="text-lg font-bold text-white">{opportunity.processing}</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {opportunity.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-500/30 text-blue-200 rounded-full text-sm border border-blue-400/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex space-x-4">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="flex-1 interactive"
                      onClick={() => {
                        const element = document.querySelector('#contact')
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                    >
                      Check Eligibility
                    </Button>
                    <Button 
                      variant="glass" 
                      size="sm" 
                      className="flex-1 interactive"
                      onClick={() => {
                        const element = document.querySelector('#contact')
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <GlassCard className="p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Not Sure Which Scheme is Right for You?
            </h3>
            <p className="text-gray-300 mb-6">
              Our experts will analyze your business requirements and recommend the best 
              funding options with highest approval chances.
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
                🎯 Get Personalized Recommendations
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                className="interactive"
                onClick={() => window.open('tel:+919998005055')}
              >
                📞 Speak to Expert: +91 99980 05055
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}