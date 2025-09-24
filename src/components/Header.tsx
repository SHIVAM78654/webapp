import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, Clock, Menu, X, ChevronDown } from 'lucide-react'
import { Button } from './ui/Button'

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { 
      name: 'Funding Solutions', 
      href: '#funding-solutions',
      dropdown: [
        {
          category: 'Government Schemes',
          items: [
            { name: 'PMEGP', href: '#pmegp' },
            { name: 'CGTMSE', href: '#cgtmse' },
            { name: 'Mudra Loans', href: '#mudra-loans' },
            { name: 'Stand Up India', href: '#stand-up-india' }
          ]
        },
        {
          category: 'Startup Funding',
          items: [
            { name: 'Startup India Seed Fund', href: '#startup-seed-fund' },
            { name: 'Angel Investment', href: '#angel-investment' },
            { name: 'Venture Capital', href: '#venture-capital' }
          ]
        },
        {
          category: 'MSME Loans',
          items: [
            { name: 'Working Capital', href: '#working-capital' },
            { name: 'Term Loans', href: '#term-loans' },
            { name: 'Invoice Financing', href: '#invoice-financing' }
          ]
        },
        {
          category: 'Special Categories',
          items: [
            { name: 'Women Entrepreneurs', href: '#women-entrepreneurs' },
            { name: 'Export Finance', href: '#export-finance' },
            { name: 'Green Business', href: '#green-business' },
            { name: 'Rural Industries', href: '#rural-industries' }
          ]
        }
      ]
    },
    { name: 'Success Stories', href: '#success-stories' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' }
  ]

  const handleDropdownClick = (itemName: string) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName)
  }

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setActiveDropdown(null)
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+91 99980 05055</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} />
              <span>info@enigoal.co.in</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={14} />
            <span>24/7 Support Available</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        // className={`sticky top-0 z-40 transition-all duration-300 ${
        //   isScrolled 
        //     ? 'bg-white/95 backdrop-blur-md shadow-xl' 
        //     : 'bg-white/10 backdrop-blur-md'
        // }`}
         // className={`sticky top-0 z-40 bg-indigo-800 transition-all duration-300 `}
         className="sticky top-0 z-40 bg-gradient-to-r from-blue-900 to-indigo-900 backdrop-blur-md shadow-xl transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                SB
              </div>
              <div>
                <h1 className={`text-xl font-bold text-white`}>
                  Enigoal.co
                </h1>
                <p className={`text-sm text-white`}>
                  Your Growth,Our Support
                </p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 relative">
              {navItems.map((item, index) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  // onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => item.dropdown ? handleDropdownClick(item.name) : handleNavClick(item.href)}
                    className={`font-medium text-white hover:text-blue-600 transition-colors interactive flex items-center space-x-1 " 
                      // ${isScrolled ? 'text-gray-700' : 'text-white'}
                      `}
                  >
                    <span>{item.name}</span>
                    {item.dropdown && <ChevronDown size={16} />}
                  </motion.button>

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full left-0 mt-2 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-6 z-50"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        {item.dropdown.map((category, categoryIndex) => (
                          <div key={categoryIndex}>
                            <h4 className="font-semibold text-gray-800 mb-3 text-sm">
                              {category.category}
                            </h4>
                            <ul className="space-y-2">
                              {category.items.map((subItem, subIndex) => (
                                <li key={subIndex}>
                                  <button
                                    onClick={() => handleNavClick(subItem.href)}
                                    className="text-gray-600 hover:text-blue-600 transition-colors text-sm interactive block w-full text-left"
                                  >
                                    {subItem.name}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex space-x-4">
              <Button variant="glass" size="sm">
                Check Eligibility
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
              >
                Call Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/20 backdrop-blur-md"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-md border-t border-white/20"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <div
                  key={item.name}
                >
                  <button
                    onClick={() => item.dropdown ? handleDropdownClick(item.name) : handleNavClick(item.href)}
                    className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-blue-600 transition-colors interactive"
                  >
                    <span>{item.name}</span>
                    {item.dropdown && <ChevronDown size={16} />}
                  </button>
                  
                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="ml-4 mt-2 space-y-3"
                    >
                      {item.dropdown.map((category, categoryIndex) => (
                        <div key={categoryIndex}>
                          <h5 className="font-medium text-gray-600 text-sm mb-2">
                            {category.category}
                          </h5>
                          <ul className="space-y-1 ml-2">
                            {category.items.map((subItem, subIndex) => (
                              <li key={subIndex}>
                                <button
                                  onClick={() => handleNavClick(subItem.href)}
                                  className="text-gray-500 hover:text-blue-600 transition-colors text-sm interactive block"
                                >
                                  {subItem.name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
              <div className="flex space-x-4 pt-4">
                <Button variant="glass" size="sm" className="flex-1">
                  Check Eligibility
                </Button>
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleNavClick('#contact')}
                >
                  Call Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.header>
    </>
  )
}