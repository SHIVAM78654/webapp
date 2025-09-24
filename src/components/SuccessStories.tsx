import React from 'react'
import { motion } from 'framer-motion'
import { Star, TrendingUp, Users, Award } from 'lucide-react'
import { GlassCard } from './ui/GlassCard'

export const SuccessStories: React.FC = () => {
  const stories = [
    {
      name: 'Priya Sharma',
      company: 'TechInnovate Solutions',
      amount: '₹50 Lakhs',
      scheme: 'Startup India Fund',
      story: 'Enigoal helped us secure funding in just 20 days. Their expertise in government schemes is unmatched!',
      rating: 5,
      category: 'Technology'
    },
    {
      name: 'Rajesh Kumar',
      company: 'Kumar Manufacturing',
      amount: '₹1.2 Crores',
      scheme: 'CGTMSE Loan',
      story: 'Without collateral, we thought funding was impossible. SetuBridge made it happen with 85% success rate!',
      rating: 5,
      category: 'Manufacturing'
    },
    {
      name: 'Anita Patel',
      company: 'Green Foods Pvt Ltd',
      amount: '₹75 Lakhs',
      scheme: 'PMEGP Scheme',
      story: 'As a woman entrepreneur, I got special benefits. The team guided me through every step professionally.',
      rating: 5,
      category: 'Food & Beverage'
    },
    {
      name: 'Vikram Singh',
      company: 'Export Excellence',
      amount: '₹2.5 Crores',
      scheme: 'Export Credit',
      story: 'International expansion became possible with their export financing solutions. Highly recommended!',
      rating: 5,
      category: 'Export Business'
    },
    {
      name: 'Meera Reddy',
      company: 'Textile Trends',
      amount: '₹90 Lakhs',
      scheme: 'Mudra Yojana',
      story: 'Quick processing and transparent communication. Got funding approved in record time!',
      rating: 5,
      category: 'Textiles'
    },
    {
      name: 'Arjun Gupta',
      company: 'Digital Solutions Hub',
      amount: '₹3 Crores',
      scheme: 'SIDBI Fund',
      story: 'Their deep knowledge of funding schemes helped us choose the perfect option for our growth.',
      rating: 5,
      category: 'Technology'
    }
  ]

  return (
    <section id="success-stories" className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Success
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {" "}Stories
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real businesses, real results. See how we've helped entrepreneurs across India 
            secure funding and achieve their dreams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className="p-6 h-full interactive">
                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>

                  {/* Story */}
                  <blockquote className="text-gray-300 italic">
                    "{story.story}"
                  </blockquote>

                  {/* Amount & Scheme */}
                  <div className="flex justify-between items-center">
                    <div className="bg-green-500/20 px-3 py-1 rounded-full border border-green-400/30">
                      <span className="text-green-400 font-semibold text-sm">{story.amount}</span>
                    </div>
                    <div className="bg-blue-500/20 px-3 py-1 rounded-full border border-blue-400/30">
                      <span className="text-blue-400 text-xs">{story.scheme}</span>
                    </div>
                  </div>

                  {/* Author */}
                  <div className="border-t border-white/20 pt-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {story.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{story.name}</h4>
                        <p className="text-gray-400 text-sm">{story.company}</p>
                        <p className="text-gray-500 text-xs">{story.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <GlassCard className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <TrendingUp className="text-green-400 mx-auto" size={32} />
                <div className="text-3xl font-bold text-white">₹53+ Cr</div>
                <div className="text-gray-300">Total Funded</div>
              </div>
              <div className="space-y-2">
                <Users className="text-blue-400 mx-auto" size={32} />
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-gray-300">Happy Clients</div>
              </div>
              <div className="space-y-2">
                <Award className="text-purple-400 mx-auto" size={32} />
                <div className="text-3xl font-bold text-white">95%</div>
                <div className="text-gray-300">Success Rate</div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}