import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Rocket, Factory, Users2, FileText, Gift } from 'lucide-react'
import { ClayCard } from './ui/ClayCard'

export const FundingSolutions: React.FC = () => {
  const solutions = [
    {
      icon: Building2,
      title: 'Government Schemes',
      description: 'Access to CGTMSE, Mudra, PMEGP and 50+ government funding schemes',
      features: ['Collateral-free loans', 'Subsidized interest rates', 'Quick processing'],
      color: 'blue' as const,
    },
    {
      icon: Rocket,
      title: 'Startup Funding',
      description: 'Startup India, SIDBI funds, and angel investor connections',
      features: ['Seed funding', 'Growth capital', 'Equity funding'],
      color: 'teal' as const,
    },
    {
      icon: Factory,
      title: 'MSME Loans',
      description: 'Manufacturing, service sector loans with government backing',
      features: ['Working capital', 'Equipment financing', 'Export credit'],
      color: 'orange' as const,
    },
    {
      icon: Users2,
      title: 'Special Categories',
      description: 'Women entrepreneurs, SC/ST, minority-focused schemes',
      features: ['Lower interest rates', 'Higher subsidy', 'Priority processing'],
      color: 'pink' as const,
    }
  ]

  return (
    <section id="funding-solutions" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Funding Solutions
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}For Every Business
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From government schemes to private funding, we offer comprehensive solutions 
            tailored to your business needs and growth stage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <ClayCard
                key={index}
                color={solution.color}
                delay={index * 0.1}
                className="p-8 text-white interactive"
              >
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-4 bg-white/20 rounded-2xl">
                      <Icon size={32} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                    <p className="text-white/90 mb-4">{solution.description}</p>
                  </div>

                  <ul className="space-y-2">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-white/60 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      const element = document.querySelector('#contact')
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="w-full py-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300 font-semibold interactive"
                  >
                    Learn More
                  </motion.button>
                </div>
              </ClayCard>
            )
          })}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ClayCard color="teal" className="p-8 text-white interactive">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <FileText size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Registration & Compliance</h3>
                  <p className="text-white/90 mb-4">
                    Complete documentation support for licenses, registrations, and compliance requirements.
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>• MSME Registration</li>
                    <li>• GST & Tax Compliance</li>
                    <li>• License Applications</li>
                  </ul>
                </div>
              </div>
            </ClayCard>

            <ClayCard color="orange" className="p-8 text-white interactive">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Gift size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Subsidies & Grants</h3>
                  <p className="text-white/90 mb-4">
                    Maximize your savings with government subsidies and grants across various sectors.
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>• Interest Subsidies</li>
                    <li>• Capital Grants</li>
                    <li>• Export Incentives</li>
                  </ul>
                </div>
              </div>
            </ClayCard>
          </div>
        </motion.div>
      </div>
    </section>
  )
}