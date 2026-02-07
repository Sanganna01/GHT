'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  color?: 'primary' | 'hydrogen'
  index?: number
}

export default function MetricCard({ 
  icon: Icon, 
  label, 
  value, 
  color = 'primary',
  index = 0 
}: MetricCardProps) {
  const gradientClass = color === 'primary' 
    ? 'bg-gradient-to-br from-primary-500 to-hydrogen-500'
    : 'bg-gradient-to-br from-hydrogen-500 to-primary-500'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="glass-effect rounded-2xl p-6 card-hover"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${gradientClass} rounded-xl flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-3xl font-display font-bold text-gradient">
          {value}
        </div>
      </div>
      <div className="text-slate-600 font-medium">{label}</div>
    </motion.div>
  )
}

