import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface ClayCardProps {
  children: React.ReactNode
  className?: string
  color?: 'blue' | 'teal' | 'orange' | 'pink'
  delay?: number
}

export const ClayCard: React.FC<ClayCardProps> = ({ 
  children, 
  className,
  color = 'blue',
  delay = 0
}) => {
  const colorClasses = {
    blue: "bg-gradient-to-br from-blue-400/80 to-indigo-500/80 shadow-blue-200/50",
    teal: "bg-gradient-to-br from-teal-400/80 to-cyan-500/80 shadow-teal-200/50",
    orange: "bg-gradient-to-br from-orange-400/80 to-pink-400/80 shadow-orange-200/50",
    pink: "bg-gradient-to-br from-pink-400/80 to-purple-400/80 shadow-pink-200/50"
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className={cn(
        "rounded-2xl shadow-2xl hover:shadow-3xl border-2 border-white/30 backdrop-blur-sm transition-all duration-300 transform-gpu",
        colorClasses[color],
        className
      )}
    >
      {children}
    </motion.div>
  )
}