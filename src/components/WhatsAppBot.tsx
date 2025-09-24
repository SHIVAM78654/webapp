import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Phone } from 'lucide-react'

export const WhatsAppBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in learning more about your funding solutions. Can you help me?")
    window.open(`https://wa.me/919998005065?text=${message}`, '_blank')
  }

  return (
    <>
      {/* Main WhatsApp Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:shadow-green-500/50 transition-all duration-300"
        >
          <MessageCircle size={28} />
        </motion.button>
      </motion.div>

      {/* Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80"
          >
            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between text-white">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Enigoal Support</h3>
                    <p className="text-xs opacity-90">Typically replies instantly</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Chat Content */}
              <div className="p-4 space-y-4">
                <div className="bg-gray-100 rounded-lg p-3 text-sm">
                  <p>👋 Hello! Welcome to Enigoal Advisory!</p>
                  <p className="mt-2">Need help with funding? I'm here to assist you 24/7.</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleWhatsAppClick}
                    className="w-full p-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <MessageCircle size={18} />
                    <span>Chat on WhatsApp</span>
                  </button>
                  
                  <button
                    onClick={() => window.open('tel:+919998005055')}
                    className="w-full p-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Phone size={18} />
                    <span>Call Now</span>
                  </button>
                </div>

                <div className="text-xs text-gray-500 text-center">
                  <p>🕒 Available 24/7 for urgent assistance</p>
                  <p>📞 +91 99980 05055</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}